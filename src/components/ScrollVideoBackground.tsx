import React, { useRef, useEffect, useState, useCallback } from "react";

interface ScrollVideoBackgroundProps {
  src: string;
  fallbackPoster?: string;
  containerRef?: React.RefObject<HTMLElement | null>;
  className?: string;
  overlayClassName?: string;
  smoothing?: number; // 0.1 to 1.0, lower is smoother lerp
  onProgressChange?: (progress: number, currentTime: number, duration: number) => void;
}

export const ScrollVideoBackground: React.FC<ScrollVideoBackgroundProps> = ({
  src,
  fallbackPoster,
  containerRef,
  className = "",
  overlayClassName = "",
  smoothing = 0.15,
  onProgressChange,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [duration, setDuration] = useState<number>(0);
  const [isVideoReady, setIsVideoReady] = useState<boolean>(false);
  const [currentProgress, setCurrentProgress] = useState<number>(0);

  // Target time calculated from scroll, and current interpolated time
  const targetTimeRef = useRef<number>(0);
  const currentTimeRef = useRef<number>(0);
  const animationFrameId = useRef<number | null>(null);

  // Initialize and handle video metadata
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    video.currentTime = 0;

    const handleLoadedMetadata = () => {
      if (video.duration && !isNaN(video.duration)) {
        setDuration(video.duration);
        setIsVideoReady(true);
      }
    };

    const handleCanPlay = () => {
      if (video.duration && !isNaN(video.duration)) {
        setDuration(video.duration);
        setIsVideoReady(true);
      }
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("canplay", handleCanPlay);

    if (video.readyState >= 1 && video.duration) {
      handleLoadedMetadata();
    }

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("canplay", handleCanPlay);
    };
  }, [src]);

  // Calculate scroll progress relative to target container or window
  const updateScrollProgress = useCallback(() => {
    let progress = 0;

    if (containerRef?.current) {
      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const totalScrollable = container.scrollHeight - window.innerHeight;
      
      if (totalScrollable > 0) {
        const scrolled = -rect.top;
        progress = Math.min(Math.max(scrolled / totalScrollable, 0), 1);
      }
    } else {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const totalScrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalScrollable > 0) {
        progress = Math.min(Math.max(scrollY / totalScrollable, 0), 1);
      }
    }

    setCurrentProgress(progress);

    if (duration > 0) {
      targetTimeRef.current = progress * duration;
    }
  }, [containerRef, duration]);

  // Scroll listener
  useEffect(() => {
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });
    updateScrollProgress();

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, [updateScrollProgress]);

  // Smooth lerp loop for video currentTime scrubbing
  useEffect(() => {
    let isRunning = true;

    const renderLoop = () => {
      if (!isRunning) return;

      const video = videoRef.current;
      if (video && isVideoReady && duration > 0) {
        const target = targetTimeRef.current;
        const current = currentTimeRef.current;
        const diff = target - current;

        // Apply linear interpolation for smooth scrubbing
        if (Math.abs(diff) > 0.001) {
          const nextTime = current + diff * smoothing;
          currentTimeRef.current = nextTime;

          // Only seek if difference is noticeable to avoid browser seek stutter
          if (Math.abs(video.currentTime - nextTime) > 0.03) {
            try {
              video.currentTime = nextTime;
            } catch {
              // Ignore DOMException on rapid seeks
            }
          }

          if (onProgressChange) {
            onProgressChange(nextTime / duration, nextTime, duration);
          }
        }
      }

      animationFrameId.current = requestAnimationFrame(renderLoop);
    };

    animationFrameId.current = requestAnimationFrame(renderLoop);

    return () => {
      isRunning = false;
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [duration, isVideoReady, smoothing, onProgressChange]);

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={fallbackPoster}
        preload="auto"
        muted
        playsInline
        className="w-full h-full object-cover scale-[1.02]"
      />
      {/* Dark luxury scrim overlay */}
      <div
        className={`absolute inset-0 bg-black/60 via-black/40 to-black/80 backdrop-brightness-95 pointer-events-none ${overlayClassName}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/75 pointer-events-none" />
    </div>
  );
};

export default ScrollVideoBackground;
