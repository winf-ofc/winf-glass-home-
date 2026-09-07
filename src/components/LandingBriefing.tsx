import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Shield, Globe, ShieldCheck } from 'lucide-react';

interface LandingBriefingProps {
  onEnter: () => void;
  onNavigateUniversoDark?: () => void;
  onNavigatePublicPortal?: () => void;
  onNavigateSynthwave?: () => void;
}

const LandingBriefing: React.FC<LandingBriefingProps> = ({ onEnter, onNavigateUniversoDark, onNavigatePublicPortal, onNavigateSynthwave }) => {
  return (
    <div className="min-h-screen text-white font-sans selection:bg-white/10 flex flex-col relative overflow-hidden bg-[#09090b]">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          src="/landing_bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
      </div>

      {/* Header */}
      <header className="p-6 md:p-10 w-full relative z-10">
        <h1 className="text-xl md:text-2xl font-black italic tracking-tighter text-white">
          WINF™ PARTNERS
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-center px-6 md:px-10 max-w-6xl mx-auto w-full pb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="text-xs md:text-[10px] md:text-xs font-black uppercase tracking-[0.6em] text-white mb-10">
            A C E S S O   E X C L U S I V O   P A R A   L Í D E R E S
          </div>
          
          <h2 className="text-5xl md:text-[7rem] font-heading font-black tracking-tighter uppercase leading-[0.9] mb-12">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="text-white block"
            >
              CONSTRUÍMOS
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-white italic block mt-2"
            >
              O PADRÃO.
            </motion.span>
          </h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-lg md:text-2xl font-light text-white mb-16 max-w-2xl leading-relaxed"
          >
            O acesso ao ecossistema WINF™ não é uma questão de escolha, mas de qualificação. Você não nos encontra, você é selecionado.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-col gap-6 max-w-lg"
          >
            {/* CTA Option 1 - Dark Button */}
            <button 
              onClick={onEnter}
              className="w-full text-white flex items-center justify-between px-8 py-6 rounded-[4px] transition-all duration-300 ease-out backdrop-blur-md group hover:-translate-y-[1px] relative overflow-hidden border border-white/10"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
              }}
            >
              <div className="flex items-center gap-4 relative z-10">
                <Globe size={24} className="opacity-60 text-white" />
                <span className="font-bold text-xs md:text-sm uppercase tracking-[0.2em] text-left">
                  Ativar Território
                  <span className="block text-[9px] text-white/50 tracking-widest mt-1 font-mono">Acesso WINF OS™</span>
                </span>
              </div>
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform shrink-0 text-white relative z-10" />
            </button>
            
            {/* CTA Option 2 - Universo Dark */}
            {onNavigateUniversoDark && (
              <button 
                onClick={onNavigateUniversoDark}
                className="w-full text-white flex items-center justify-between px-8 py-6 rounded-[4px] transition-all duration-300 ease-out backdrop-blur-md group hover:-translate-y-[1px] relative overflow-hidden border border-white/10"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                }}
              >
                <div className="flex items-center gap-4 relative z-10">
                  <Shield size={24} className="opacity-60 text-white" />
                  <span className="font-bold text-xs md:text-sm uppercase tracking-[0.2em] text-left">
                    Universo Dark
                    <span className="block text-[9px] text-white/50 tracking-widest mt-1 font-mono">Terminal de Private Equity</span>
                  </span>
                </div>
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform shrink-0 text-white relative z-10" />
              </button>
            )}

            {/* CTA Option 3 - Public Portal */}
            {onNavigatePublicPortal && (
              <button 
                onClick={onNavigatePublicPortal}
                className="w-full text-white flex items-center justify-between px-8 py-6 rounded-[4px] transition-all duration-300 ease-out backdrop-blur-md group hover:-translate-y-[1px] relative overflow-hidden border border-white/10"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                }}
              >
                <div className="flex items-center gap-4 relative z-10">
                  <ShieldCheck size={24} className="opacity-60 text-white" />
                  <span className="font-bold text-xs md:text-sm uppercase tracking-[0.2em] text-left">
                    Portal do Cliente & Arquitetos
                    <span className="block text-[9px] text-white/50 tracking-widest mt-1 font-mono">Blockchain & Validação</span>
                  </span>
                </div>
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform shrink-0 text-white relative z-10" />
              </button>
            )}

            {/* CTA Option 4 - Synthwave.fm */}
            {onNavigateSynthwave && (
              <div 
                className="w-full mt-6 flex items-stretch h-[68px] cursor-pointer relative group transition-all duration-350 ease-out hover:-translate-y-[1px]"
                onClick={onNavigateSynthwave}
              >
                <div 
                  className="w-[100px] relative transition-all duration-300 ease-out flex items-center justify-center shrink-0"
                  style={{
                    background: 'rgba(23, 23, 26, 0.95)',
                    clipPath: 'polygon(0% 0%, 100% 0%, calc(100% - 14px) 100%, 0% 100%)',
                    borderRadius: '4px 0 0 4px',
                  }}
                >
                  <div className="flex items-end gap-[3px] h-6 overflow-hidden z-10 mr-1.5 pt-1">
                    <motion.div
                      className="w-[2px] bg-white rounded-[0.5px]"
                      animate={{ height: ["40%", "95%", "40%"] }}
                      transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
                    />
                    <motion.div
                      className="w-[2px] bg-white rounded-[0.5px]"
                      animate={{ height: ["80%", "30%", "80%"] }}
                      transition={{ duration: 0.85, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                    />
                    <motion.div
                      className="w-[2px] bg-white rounded-[0.5px]"
                      animate={{ height: ["30%", "85%", "30%"] }}
                      transition={{ duration: 1.25, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    />
                    <motion.div
                      className="w-[2px] bg-white rounded-[0.5px]"
                      animate={{ height: ["65%", "20%", "65%"] }}
                      transition={{ duration: 0.95, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                    />
                  </div>
                </div>

                <div 
                  className="flex-1 ml-[-14px] px-8 py-5 flex items-center justify-between transition-all duration-300 ease-out backdrop-blur-md border border-white/10"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    clipPath: 'polygon(15.5px 0%, 100% 0%, 100% 100%, 1.5px 100%)',
                    borderRadius: '0 4px 4px 0',
                  }}
                >
                  <div className="flex flex-col text-left pl-3.5 z-10">
                    <span className="font-extrabold text-lg md:text-xl text-white italic tracking-tighter uppercase leading-none">
                      Synthwave.fm™
                    </span>
                    <span className="text-[8px] text-white/50 font-bold uppercase tracking-[0.2em] mt-1.5 font-mono leading-none">
                      Rádio de Alta Performance WINF
                    </span>
                  </div>
                  <ArrowRight size={20} className="text-white group-hover:translate-x-1.5 transition-transform duration-300" />
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default LandingBriefing;
