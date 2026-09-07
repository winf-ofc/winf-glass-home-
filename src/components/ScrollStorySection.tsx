import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Film,
  ChevronDown,
} from "lucide-react";
import { ScrollVideoBackground } from "./ScrollVideoBackground";

export interface StoryMetric {
  value: string;
  label: string;
  sub?: string;
}

export interface StoryComparison {
  without: string;
  withWinf: string;
}

export interface StoryStage {
  id: string;
  range: [number, number];
  act: string;
  badge?: string;
  title: string;
  titleAccent?: string;
  copy?: string;
  highlightNumber?: string;
  highlightLabel?: string;
  highlights?: StoryMetric[];
  specs?: { label: string; value: string }[];
  bulletPoints?: string[];
  comparison?: StoryComparison;
  tagPills?: string[];
  applicationContext?: string;
  icon?: React.ElementType;
}

export interface BrandLogoConfig {
  prefix: string;
  highlight: string;
  suffix?: string;
  subtitle: string;
}

interface ScrollStorySectionProps {
  id: string;
  videoSrc: string;
  brandLogo: BrandLogoConfig;
  stages: StoryStage[];
  themeColor?: "emerald" | "blue" | "amber" | "cyan" | "purple" | "zinc";
  containerHeight?: string;
  onEnter?: () => void;
  onBack?: () => void;
  onNavigateNextSection?: () => void;
  nextSectionLabel?: string;
}

export const ScrollStorySection: React.FC<ScrollStorySectionProps> = ({
  id,
  videoSrc,
  brandLogo,
  stages,
  themeColor = "emerald",
  containerHeight,
  onEnter,
  onBack,
  onNavigateNextSection,
  nextSectionLabel,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [totalDuration, setTotalDuration] = useState<number>(0);

  const handleProgressChange = (progress: number, time: number, duration: number) => {
    setScrollProgress(progress);
    setCurrentTime(time);
    setTotalDuration(duration);
  };

  const scrollToStage = (progressTarget: number) => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const currentScroll = window.scrollY || document.documentElement.scrollTop;
    const containerTop = currentScroll + rect.top;
    const totalScrollable = container.scrollHeight - window.innerHeight;

    window.scrollTo({
      top: containerTop + totalScrollable * progressTarget,
      behavior: "smooth",
    });
  };

  const currentStageIndex = stages.findIndex(
    (stage) => scrollProgress >= stage.range[0] && scrollProgress <= stage.range[1]
  );
  const activeStage = stages[currentStageIndex !== -1 ? currentStageIndex : 0];

  const colorClasses = {
    badge:
      themeColor === "blue"
        ? "bg-blue-500/10 border-blue-500/30 text-blue-300"
        : themeColor === "emerald"
        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
        : themeColor === "amber"
        ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
        : themeColor === "cyan"
        ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-300"
        : themeColor === "purple"
        ? "bg-purple-500/10 border-purple-500/30 text-purple-300"
        : "bg-white/10 border-white/20 text-zinc-300",
    gradient:
      themeColor === "blue"
        ? "from-blue-200 via-white to-zinc-400"
        : themeColor === "emerald"
        ? "from-emerald-200 via-white to-zinc-400"
        : themeColor === "amber"
        ? "from-amber-200 via-white to-zinc-400"
        : themeColor === "cyan"
        ? "from-cyan-200 via-white to-zinc-400"
        : themeColor === "purple"
        ? "from-purple-200 via-white to-zinc-400"
        : "from-white via-zinc-200 to-zinc-400",
    progress:
      themeColor === "blue"
        ? "from-zinc-300 via-white to-blue-500"
        : themeColor === "emerald"
        ? "from-zinc-300 via-white to-emerald-400"
        : themeColor === "amber"
        ? "from-zinc-300 via-white to-amber-500"
        : themeColor === "cyan"
        ? "from-zinc-300 via-white to-cyan-400"
        : themeColor === "purple"
        ? "from-zinc-300 via-white to-purple-500"
        : "from-zinc-300 via-white to-zinc-100",
    dot:
      themeColor === "blue"
        ? "bg-blue-400"
        : themeColor === "emerald"
        ? "bg-emerald-400"
        : themeColor === "amber"
        ? "bg-amber-400"
        : themeColor === "cyan"
        ? "bg-cyan-400"
        : themeColor === "purple"
        ? "bg-purple-400"
        : "bg-white",
    cardBorder:
      themeColor === "blue"
        ? "border-blue-500/30"
        : themeColor === "emerald"
        ? "border-emerald-500/30"
        : themeColor === "amber"
        ? "border-amber-500/30"
        : themeColor === "cyan"
        ? "border-cyan-500/30"
        : themeColor === "purple"
        ? "border-purple-500/30"
        : "border-white/20",
  };

  const calculatedHeight = containerHeight || (stages.length >= 7 ? "750vh" : "450vh");

  return (
    <div
      ref={containerRef}
      id={id}
      className="relative w-full bg-black text-white font-sans selection:bg-white/20 border-b border-white/10"
      style={{ height: calculatedHeight }}
    >
      {/* Sticky Fullscreen Viewport */}
      <div className="sticky top-0 left-0 w-full h-screen min-h-[650px] overflow-hidden flex flex-col justify-between">
        {/* Background Scroll Scrubbing Video */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <ScrollVideoBackground
            src={videoSrc}
            containerRef={containerRef}
            smoothing={0.16}
            onProgressChange={handleProgressChange}
          />
        </div>

        {/* Top Header */}
        <header className="relative z-20 flex items-center justify-between px-4 sm:px-10 py-4 sm:py-6 backdrop-blur-[4px] border-b border-white/5">
          <div className="flex items-center gap-3 sm:gap-4">
            {onBack && (
              <button
                id={`${id}-back-btn`}
                onClick={onBack}
                className="p-2 sm:p-2.5 rounded-none border border-white/10 bg-black/60 backdrop-blur-md text-white/70 hover:text-white hover:border-white/30 transition-all cursor-pointer"
                title="Voltar"
              >
                <ArrowLeft size={16} />
              </button>
            )}
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-light tracking-[0.25em] uppercase text-white">
                {brandLogo.prefix}
                {brandLogo.highlight ? ` ${brandLogo.highlight}` : ""}
                <span className="font-semibold text-white/50">{brandLogo.suffix || "™"}</span>
              </span>
            </div>
          </div>

          {/* Quick Act Markers on Top */}
          <div className="hidden md:flex items-center gap-1 p-1 border border-white/10 bg-black/70 backdrop-blur-md overflow-x-auto max-w-[60vw]">
            {stages.map((st, idx) => {
              const isActive = currentStageIndex === idx;
              return (
                <button
                  key={st.id}
                  onClick={() => scrollToStage(st.range[0] + 0.02)}
                  className={`px-2.5 sm:px-3 py-1 text-[9px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-white text-black font-bold shadow-sm"
                      : "text-zinc-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {idx === 0 ? "INTRO" : `ATO ${idx}`}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-none border border-white/10 bg-black/60 backdrop-blur-md text-[10px] font-mono tracking-widest text-zinc-400">
              <Film size={12} className="text-white/60" />
              <span>{Math.round(scrollProgress * 100)}%</span>
            </div>

            {onEnter && (
              <button
                onClick={onEnter}
                className="px-4 sm:px-5 py-2 sm:py-2.5 bg-white text-black hover:bg-zinc-200 text-xs uppercase tracking-widest font-bold rounded-none transition-all duration-300 shadow-xl cursor-pointer"
              >
                Acessar
              </button>
            )}
          </div>
        </header>

        {/* Central Storytelling Narrative Stage */}
        <main className="relative z-10 w-full flex-1 flex flex-col justify-center items-center px-4 sm:px-8 md:px-12 text-center max-w-5xl mx-auto pointer-events-none py-4 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeStage.id.endsWith("logo") || activeStage.id === "act-1" ? (
              /* FIRST PART: PURE LOGO PRESENTATION */
              <motion.div
                key={`${id}-logo-only`}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="flex flex-col items-center justify-center space-y-4 pointer-events-auto"
              >
                {activeStage.badge && (
                  <span className={`px-3.5 py-1 border text-[10px] font-mono uppercase tracking-[0.25em] backdrop-blur-md ${colorClasses.badge}`}>
                    {activeStage.badge}
                  </span>
                )}

                <div className="flex items-baseline justify-center gap-1 sm:gap-3 select-none">
                  <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extralight tracking-[0.2em] sm:tracking-[0.25em] uppercase text-white font-sans leading-none">
                    {brandLogo.prefix}
                    {brandLogo.highlight && (
                      <>
                        {" "}
                        <span className={`font-semibold text-transparent bg-clip-text bg-gradient-to-r ${colorClasses.gradient}`}>
                          {brandLogo.highlight}
                        </span>
                      </>
                    )}
                  </h1>
                  <span className="text-xl sm:text-3xl md:text-4xl text-zinc-400 font-light -translate-y-4 sm:-translate-y-8">
                    {brandLogo.suffix || "™"}
                  </span>
                </div>

                {brandLogo.subtitle && (
                  <div className="text-[10px] sm:text-xs font-mono tracking-[0.4em] uppercase text-zinc-400 pt-2 max-w-xl text-center">
                    {brandLogo.subtitle}
                  </div>
                )}

                <div className="pt-6 flex items-center gap-2 text-zinc-500 font-mono text-[10px] uppercase tracking-widest animate-pulse">
                  <ChevronDown size={14} />
                  <span>Role para baixo para iniciar a experiência</span>
                </div>
              </motion.div>
            ) : (
              /* SUBSEQUENT STORYTELLING ACTS WITH RICH ACCOMPANYING DATA */
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="space-y-4 sm:space-y-5 flex flex-col items-center pointer-events-auto max-h-[78vh] justify-center"
              >
                {/* Act & Badge */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <span className="px-3 py-1 bg-white/10 border border-white/20 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-300 backdrop-blur-md">
                    {activeStage.act}
                  </span>
                  {activeStage.badge && (
                    <span className={`px-3 py-1 border text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.2em] backdrop-blur-md ${colorClasses.badge}`}>
                      {activeStage.badge}
                    </span>
                  )}
                </div>

                {/* Title & Accent */}
                <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light uppercase tracking-tight text-white leading-[1.1] max-w-3xl">
                  {activeStage.title}{" "}
                  {activeStage.titleAccent && (
                    <span className={`font-semibold text-transparent bg-clip-text bg-gradient-to-r ${colorClasses.gradient}`}>
                      {activeStage.titleAccent}
                    </span>
                  )}
                </h2>

                {/* Story Copy Body */}
                {activeStage.copy && (
                  <p className="max-w-2xl text-xs sm:text-sm md:text-base text-zinc-300 font-light leading-relaxed tracking-wide">
                    {activeStage.copy}
                  </p>
                )}

                {/* Accompanying Tech Tag Pills */}
                {activeStage.tagPills && activeStage.tagPills.length > 0 && (
                  <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-2xl">
                    {activeStage.tagPills.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 text-[9px] font-mono tracking-wider text-zinc-400 bg-white/5 border border-white/10 uppercase"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Multi-Highlight Metrics Grid */}
                {activeStage.highlights && activeStage.highlights.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-2xl pt-1">
                    {activeStage.highlights.map((h, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col items-center justify-center px-4 py-2.5 bg-black/70 border border-white/15 backdrop-blur-md text-center"
                      >
                        <span className="text-2xl sm:text-3xl font-light text-white font-mono leading-tight">
                          {h.value}
                        </span>
                        <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-zinc-300 font-medium mt-0.5">
                          {h.label}
                        </span>
                        {h.sub && (
                          <span className="text-[8px] sm:text-[9px] font-sans text-zinc-400 mt-0.5 leading-snug">
                            {h.sub}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : activeStage.highlightNumber ? (
                  /* Single Highlight Fallback */
                  <div className="flex items-center gap-3 px-5 py-2.5 bg-black/70 border border-white/15 backdrop-blur-md">
                    <span className="text-2xl sm:text-3xl font-light text-white font-mono">
                      {activeStage.highlightNumber}
                    </span>
                    <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-zinc-400 text-left">
                      {activeStage.highlightLabel}
                    </span>
                  </div>
                ) : null}

                {/* Accompanying Comparative Callout (Without vs With Winf) */}
                {activeStage.comparison && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-2xl text-left pt-1">
                    <div className="p-3 bg-red-950/20 border border-red-500/20 backdrop-blur-md text-[11px] font-sans text-zinc-300">
                      <div className="text-[9px] font-mono uppercase tracking-widest text-red-400 font-bold mb-1 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                        Sem Tratamento / Comum
                      </div>
                      <p className="leading-relaxed text-zinc-400">{activeStage.comparison.without}</p>
                    </div>
                    <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 backdrop-blur-md text-[11px] font-sans text-zinc-200">
                      <div className="text-[9px] font-mono uppercase tracking-widest text-emerald-400 font-bold mb-1 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                        Com WINF Select™
                      </div>
                      <p className="leading-relaxed text-zinc-200">{activeStage.comparison.withWinf}</p>
                    </div>
                  </div>
                )}

                {/* Accompanying Bullet Points */}
                {activeStage.bulletPoints && activeStage.bulletPoints.length > 0 && (
                  <div className="w-full max-w-2xl bg-black/60 border border-white/10 p-3 sm:p-3.5 backdrop-blur-md text-left">
                    <div className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 mb-1.5">
                      Diferenciais Técnicos & Aplicação
                    </div>
                    <ul className="space-y-1 sm:space-y-1.5">
                      {activeStage.bulletPoints.map((bp, bpIdx) => (
                        <li key={bpIdx} className="flex items-start gap-2 text-[11px] sm:text-xs text-zinc-300 font-light leading-snug">
                          <span className={`font-mono text-[10px] mt-0.5 shrink-0 ${themeColor === "emerald" ? "text-emerald-400" : "text-blue-400"}`}>
                            ▸
                          </span>
                          <span>{bp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Accompanying Specs Chips */}
                {activeStage.specs && activeStage.specs.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center max-w-3xl">
                    {activeStage.specs.map((spec, i) => (
                      <div
                        key={i}
                        className="px-2.5 sm:px-3 py-1.5 bg-white/5 border border-white/10 backdrop-blur-md text-[9px] sm:text-[10px] font-mono tracking-wider text-zinc-300"
                      >
                        <span className="text-zinc-400 uppercase mr-1">{spec.label}:</span>
                        <strong className="text-white font-medium">{spec.value}</strong>
                      </div>
                    ))}
                  </div>
                )}

                {/* Accompanying Application Context */}
                {activeStage.applicationContext && (
                  <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-zinc-400 flex items-center justify-center gap-1.5 pt-1">
                    <span className="text-zinc-500">APLICAÇÃO ALVO:</span>
                    <span className="text-zinc-200">{activeStage.applicationContext}</span>
                  </div>
                )}

                {/* Action Buttons on Final Stage */}
                {activeStage.id === stages[stages.length - 1].id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="pt-2 flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
                  >
                    {onEnter && (
                      <button
                        onClick={onEnter}
                        className="group flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 bg-white text-black font-bold text-xs sm:text-sm uppercase tracking-[0.2em] rounded-none hover:bg-zinc-200 transition-all duration-300 shadow-2xl shadow-white/20 cursor-pointer"
                      >
                        <span>Especificar no Projeto</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
                      </button>
                    )}
                    {onNavigateNextSection && nextSectionLabel && (
                      <button
                        onClick={onNavigateNextSection}
                        className="px-5 py-3.5 border border-white/20 bg-black/60 hover:bg-white/10 text-white font-mono text-xs uppercase tracking-widest rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>{nextSectionLabel}</span>
                        <ChevronDown size={14} />
                      </button>
                    )}
                    <button
                      onClick={() => scrollToStage(0.0)}
                      className="px-5 py-3.5 border border-white/20 bg-black/50 hover:bg-white/10 text-white font-mono text-xs uppercase tracking-widest rounded-none transition-all cursor-pointer"
                    >
                      Rever Início ↑
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Bottom Navigation & Scrubber Bar */}
        <footer className="relative z-20 px-4 sm:px-10 py-3 sm:py-4 flex flex-col gap-2 border-t border-white/10 bg-gradient-to-t from-black/95 via-black/80 to-transparent">
          {/* Scroll Navigation Progress Track with Click-to-Seek */}
          <div className="w-full flex items-center gap-3 sm:gap-4">
            <div className="text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase tracking-widest whitespace-nowrap">
              {brandLogo.prefix} {brandLogo.highlight}
            </div>

            <div
              className="relative flex-1 h-2.5 bg-white/10 rounded-none overflow-hidden cursor-pointer group"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickPos = (e.clientX - rect.left) / rect.width;
                scrollToStage(clickPos);
              }}
            >
              {/* Dynamic Segment Divider Ticks for all stages */}
              <div className="absolute inset-0 flex pointer-events-none z-10 opacity-30">
                {stages.map((st, sIdx) => {
                  if (sIdx === 0) return null;
                  return (
                    <div
                      key={st.id}
                      className="absolute top-0 bottom-0 w-px bg-white"
                      style={{ left: `${st.range[0] * 100}%` }}
                    />
                  );
                })}
              </div>

              <div
                className={`h-full bg-gradient-to-r ${colorClasses.progress} transition-all duration-100 ease-out group-hover:brightness-125`}
                style={{ width: `${Math.max(scrollProgress * 100, 2)}%` }}
              />
            </div>

            <div className="text-[9px] sm:text-[10px] font-mono text-zinc-300 whitespace-nowrap font-semibold">
              {Math.round(scrollProgress * 100)}%
            </div>
          </div>

          {/* Bottom Footnote & Scroll Hint */}
          <div className="flex justify-between items-center text-[9px] sm:text-[10px] font-mono text-zinc-400 tracking-widest uppercase">
            <div className="flex items-center gap-2">
              <ChevronDown size={12} className={`animate-bounce ${themeColor === "blue" ? "text-blue-400" : "text-emerald-400"}`} />
              <span className="text-zinc-300">
                Role para navegar pelos {stages.length > 1 ? `${stages.length - 1} Atos` : "atos"} ({brandLogo.prefix} {brandLogo.highlight})
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-zinc-400">
              <span className={`w-1.5 h-1.5 rounded-full ${colorClasses.dot} animate-pulse`} />
              <span>{brandLogo.subtitle}</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ScrollStorySection;
