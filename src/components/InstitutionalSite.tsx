import React, { useEffect, useRef, useState, Suspense } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import Lenis from 'lenis';
import { CITIES_LIST } from '../data/universo-dark-data';
import { Leaf, Users, Globe, Building2, CheckCircle, ArrowLeft, ArrowRight, Shield, ShieldCheck, Cpu, X, Music, Send } from 'lucide-react';
import { WinfLogo } from './WinfLogo';
import { CentralBrasilDashboard } from './CentralBrasilDashboard';

// ==========================================
// KOENIGSEGG INSPIRED INTRO
// ==========================================
const IntroExperience = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000); 
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] bg-[#131314] flex items-center justify-center pointer-events-none overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.5, delay: 1.5, ease: 'easeInOut' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="flex flex-col items-center relative z-10"
      >
        <span className="text-xs md:text-[10px] md:text-[12px] uppercase tracking-[0.4em] font-medium text-white/50 mb-6 block">Design Acima De Tudo</span>
        <h1 className="text-4xl md:text-6xl font-heading font-light tracking-[0.3em] uppercase text-white">
          WINF<span className="font-bold">™</span>
        </h1>
        <motion.div 
          className="w-px h-12 bg-white/30 mt-8"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 48, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        />
      </motion.div>
    </motion.div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================
interface InstitutionalSiteProps {
  territory?: string;
  onBack?: () => void;
  onNavigateToAccess?: (view?: string) => void;
  onNavigateToCatalog?: () => void;
  onNavigateShowroom?: () => void;
  onSelectProduct?: (id: string) => void;
  onNavigateToClientView?: () => void;
}

const InstitutionalSite: React.FC<InstitutionalSiteProps> = ({ 
  territory,
  onBack, 
  onNavigateToAccess,
  onNavigateToCatalog,
  onNavigateShowroom,
  onNavigateToClientView,
}) => {
  const [introDone, setIntroDone] = useState(false);
  const [activeTab, setActiveTab] = useState<'BRAND' | 'PARTNER'>(territory === 'Brasil' ? 'PARTNER' : 'BRAND');
  const [showTerritories, setShowTerritories] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  // Parallax effects
  const yHero = useTransform(scrollYProgress, [0, 0.2], ['0%', '30%']);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Init Lenis Soft Scroll
  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    } as any);

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#131314] text-white selection:bg-white selection:text-black font-sans overflow-x-hidden">
      {territory && (
        <div className="fixed top-0 left-0 w-full z-[60] bg-white text-black p-2 flex justify-center items-center shadow-lg transform translate-y-0 transition-transform">
           <div className="flex items-center gap-2 text-xs md:text-sm font-mono opacity-80">
              <Globe size={14} />
              <span>https://www.winf.com.br/{territory?.toLowerCase().replace(/ /g, '-')}</span>
           </div>
           <div className="absolute right-4 text-[10px] font-black uppercase tracking-widest bg-[#131314] text-white px-2 py-1 rounded-none">Visão do Cliente</div>
        </div>
      )}

      {/* Clean Navigation */}
      <motion.nav 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className={`fixed top-0 w-full z-50 p-6 md:p-8 flex items-center justify-between mix-blend-difference text-white ${territory ? 'mt-8' : ''}`}
      >
        <div className="flex items-center gap-6">
          {onBack && (
            <button 
              onClick={onBack}
              className="group flex items-center gap-3 text-xs md:text-[10px] font-medium uppercase tracking-[0.2em] transition-all bg-transparent hover:bg-white/10 px-6 py-3 rounded-none border border-transparent hover:border-[#444746]"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> BACK
            </button>
          )}

          {territory === 'Brasil' && (
            <div className="hidden sm:flex items-center gap-1 bg-white/5 border border-white/10 p-1 rounded-none scale-90">
              <button 
                onClick={() => setActiveTab('BRAND')}
                className={`px-4 py-2 text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === 'BRAND' ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
              >
                A Marca
              </button>
              <button 
                onClick={() => setActiveTab('PARTNER')}
                className={`px-4 py-2 text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === 'PARTNER' ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
              >
                <div className="flex items-center gap-2">
                   <Building2 size={12} />
                   <span>Central Brasil</span>
                </div>
              </button>
            </div>
          )}
        </div>
        <div className="font-light tracking-[0.4em] text-[12px] uppercase">
          WINF<span className="font-bold">™</span>
        </div>
      </motion.nav>

      <div className="relative z-10 w-full">
        {activeTab === 'PARTNER' && territory === 'Brasil' ? (
          <CentralBrasilDashboard />
        ) : (
          <>
             {/* ================= HERO SECTION ================= */}
        <section className="relative h-screen flex flex-col justify-center px-6 md:px-12 py-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto w-full"
          >
            <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter uppercase leading-[0.9] mb-8">
              A CIÊNCIA <br /> DO CONFORTO
            </h1>
            <p className="text-xl md:text-3xl font-light text-white/60 max-w-2xl mb-12">
              Especialistas em películas arquitetônicas de alta performance: controle solar, bloqueio infravermelho e segurança reforçada para vidros, portas e janelas.
            </p>
          </motion.div>
        </section>

        {/* ================= LOCAL SEO SECTION ================= */}
        <section className="py-20 px-6 md:px-12 bg-white text-black">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight mb-8">Atendimento WINF™ Brasil</h2>
                <p className="text-lg text-zinc-600 max-w-3xl mx-auto mb-12">
                    Nossa engenharia de películas está disponível em todo o território nacional. 
                    Conte com especialistas locais, como em Santos e grandes metrópoles, para soluções 
                    personalizadas de controle térmico, segurança e design inteligente para vidros residenciais e corporativos.
                </p>
                <button 
                  onClick={() => setShowTerritories(true)}
                  className="bg-black text-white px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-zinc-800 transition-all"
                >
                  Quer ver se seu território ainda está disponível?
                </button>
            </div>
        </section>

        {/* ================= SERVICES ================= */}
        <section className="py-32 px-6 md:px-12 bg-[#050505]">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
            {[
              { title: "Conforto Térmico Invisível", desc: "Nanolâminas cerâmicas patenteadas que bloqueiam 98% do calor infravermelho, preservando a transparência total e a vista panorâmica." },
              { title: "Blindagem Arquitetônica", desc: "Filmes de alta performance com multi-camadas que garantem resistência contra impactos e vandalismo, certificados globalmente." },
              { title: "Privacidade Inteligente (PDLC)", desc: "Tecnologia de cristal líquido que transforma vidros transparentes em opacos instantaneamente, ideal para privacidade corporativa e luxo residencial." },
              { title: "Patentes de Alta Performance", desc: "Materiais exclusivos WINF™ de linha internacional, disponíveis no Brasil, que eliminam 99,9% dos raios UV preservando o mobiliário de luxo." }
            ].map((item, i) => (
              <div key={i} className="p-10 border border-white/5 hover:border-white/20 transition-all bg-white/5">
                <h3 className="text-xl font-bold uppercase tracking-widest mb-6">{item.title}</h3>
                <p className="text-white/50 leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= PROJECTS GALLERY ================= */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-20">Projetos e Aplicações</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              { title: "Fachadas em Structural Glazing", cat: "Corporativo", desc: "Tecnologia de colagem de alto desempenho com películas de controle térmico extremo." },
              { title: "Controle Solar Residencial", cat: "Controle Solar", desc: "Redução de até 40% na carga térmica com nanolâminas de alta transparência." },
              { title: "Blindagem de Segurança", cat: "Segurança", desc: "Filmes de alta performance para proteção contra impactos e vandalismo em janelas." },
              { title: "Privacidade e Design", cat: "Privacidade", desc: "Películas decorativas e inteligentes para divisórias de alto padrão." },
              { title: "WINF SELECT | Controle Solar", cat: "Controle Solar", desc: "Redução térmica de alta performance em fachadas envidraçadas, mantendo clareza ótica total." },
              { title: "WINF SELECT | Película Inteligente", cat: "Privacidade", desc: "Vidros que alternam entre transparente e opaco por comando, ideais para salas de reuniões." },
              { title: "WINF SELECT | Blindagem de Segurança", cat: "Segurança", desc: "Filmes de alta resistência contra vandalismo e impacto, certificados para proteção de ativos críticos." },
              { title: "WINF SELECT | Película Decorativa", cat: "Privacidade", desc: "Aplicação geométrica exclusiva que garante privacidade com design de alto luxo." }
            ].map((proj, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-video bg-white/5 mb-6 group-hover:bg-white/10 transition-all" />
                <span className="text-[10px] uppercase font-bold text-amber-500 tracking-widest">{proj.cat}</span>
                <h3 className="text-xl font-bold uppercase tracking-tight my-2">{proj.title}</h3>
                <p className="text-white/50 text-sm font-light">{proj.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Territories Modal */}
        <AnimatePresence>
          {showTerritories && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
            >
              <div className="bg-[#0a0a0a] border border-white/10 p-12 w-full max-w-4xl max-h-[80vh] overflow-y-auto relative">
                <button onClick={() => setShowTerritories(false)} className="absolute top-8 right-8"><X /></button>
                <h2 className="text-4xl font-bold uppercase mb-10 tracking-tighter">Territórios para Ativação</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {CITIES_LIST.filter(city => city.status === 'Livre').map((city, i) => (
                    <div key={i} className="p-6 bg-white/5 border border-white/5 flex justify-between items-center">
                      <span className="text-sm uppercase tracking-widest">{city.city} - {city.state}</span>
                      <span className="text-[10px] uppercase font-bold text-green-500">
                        {city.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= FINAL CTA ================= */}
        <section className="relative py-48 px-6 bg-[#131314] flex flex-col items-center justify-center text-center overflow-hidden">
          <motion.div 
            className="absolute inset-0 z-0 opacity-20 pointer-events-none"
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 3 }}
            style={{
              backgroundImage: `radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, rgba(0,0,0,1) 70%)`,
            }}
          />

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="relative z-10 flex flex-col items-center"
          >
            <h2 className="text-5xl md:text-8xl font-heading font-black uppercase tracking-tighter mb-4 leading-[0.9] text-white">
              VIVA A EXPERIÊNCIA WINF™.
            </h2>
            <p className="text-sm md:text-xs font-mono uppercase tracking-[0.3em] text-zinc-400 mb-12 max-w-2xl mx-auto">
              Ecossistema de ativos AeroCore™ | Governança de Dados Aplicada à Superfície.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <button 
                onClick={onNavigateToCatalog}
                className="group relative overflow-hidden flex items-center justify-center gap-4 bg-white text-black px-12 py-5 font-bold uppercase tracking-[0.2em] text-xs md:text-[10px] hover:bg-zinc-200 transition-all duration-500"
              >
                Catálogo de Soluções <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {onNavigateToClientView && (
                <button 
                  onClick={onNavigateToClientView}
                  className="group flex items-center justify-center gap-4 bg-transparent text-amber-500 border border-amber-500/30 px-12 py-5 font-bold uppercase tracking-[0.2em] text-xs md:text-[10px] hover:bg-amber-500 hover:text-black transition-all duration-500"
                >
                  Viva a Experiência
                </button>
              )}
              
              {onNavigateShowroom && (
                <button 
                  onClick={onNavigateShowroom}
                  className="group flex items-center justify-center gap-4 bg-transparent text-white border border-white/30 px-12 py-5 font-bold uppercase tracking-[0.2em] text-xs md:text-[10px] hover:bg-white hover:text-black transition-all duration-500"
                >
                  Projetos de Elite
                </button>
              )}
            </div>
          </motion.div>
        </section>
        </>
        )}
        
          <footer className="py-12 px-6 md:px-12 flex flex-col items-center gap-12 border-t border-[#444746] bg-[#131314] text-center">
            <div className="flex items-center gap-6 text-zinc-500 text-[10px] uppercase tracking-[0.2em] font-bold">
                <a href="#" aria-label="LinkedIn" className="hover:text-white transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                </a>
                <a href="#" aria-label="X / Twitter" className="hover:text-white transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="#" aria-label="Facebook" className="hover:text-white transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.89h-2.33v6.99C18.34 21.12 22 16.99 22 12z"/></svg>
                </a>
                <a href="https://www.instagram.com/winfpartners/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white transition-colors">
                  <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="#" aria-label="Send" className="hover:text-white transition-colors">
                  <Send size={16} />
                </a>
                <a href="#" aria-label="Music" className="hover:text-white transition-colors">
                  <Music size={16} />
                </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">
              {['AeroCore', 'NeoSkin', 'WINF Partners', 'Synthwave.fm', 'Universo Dark'].map(brand => (
                  <a key={brand} href="#" className="hover:text-white transition-colors">{brand}</a>
              ))}
              <span className="cursor-pointer hover:text-white transition-colors">LEGAL SECURITIES (INPI_DEED)</span>
            </div>
          </footer>

      </div>
    </div>
  );
};

export default InstitutionalSite;

