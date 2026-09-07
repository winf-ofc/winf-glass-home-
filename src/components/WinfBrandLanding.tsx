import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
  ShoppingBag,
  Zap,
  Box,
  BarChart,
  MapPin,
  X,
  Cpu,
  Layers,
  Fingerprint,
  Users
} from "lucide-react";
import { INITIAL_TERRITORIES } from "./AdminTerritories";

const WinfBrandLanding: React.FC<{
  onEnter: () => void;
  onBack?: () => void;
  onNavigateToSynthwave?: () => void;
  onNavigateToPublicPortal?: () => void;
}> = ({ onEnter, onBack, onNavigateToSynthwave, onNavigateToPublicPortal }) => {
  const [showTerritories, setShowTerritories] = useState(false);

  const benefits = [
    { title: "Tecnologia", icon: Cpu, desc: "Materiais de última geração com patentes exclusivas." },
    { title: "Performance", icon: Zap, desc: "Ferramentas que elevam a produtividade da sua equipe." },
    { title: "Segurança", icon: ShieldCheck, desc: "Certificações ABNT para projetos críticos." },
    { title: "Parceria", icon: Users, desc: "Suporte técnico especializado para cada instalação." },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-white/10 overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 z-0 bg-black">
        <video
          src="/intro1.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/60 to-black" />
      </div>

      <nav className="fixed top-0 w-full p-6 md:p-8 flex justify-between items-center z-50 bg-black/50 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          {onBack && (
            <button onClick={onBack} className="p-2 hover:bg-white/10 transition-colors mr-2">
              <ArrowLeft size={20} />
            </button>
          )}
          <div className="text-xl font-black tracking-tighter uppercase">WINF™</div>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setShowTerritories(true)} className="text-[10px] uppercase tracking-[0.2em] font-semibold hover:text-white/70 transition-colors">Territórios</button>
          <button onClick={onEnter} className="text-[10px] uppercase tracking-[0.2em] font-semibold hover:text-white/70 transition-colors">Acessar Loja</button>
        </div>
      </nav>

      <main className="relative z-10 pt-40 pb-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          {/* Hero */}
          <div className="mb-32">
            <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter uppercase leading-[0.9] mb-8">
              A Engenharia <br /> do Seu Sucesso.
            </h1>
            <p className="text-xl md:text-3xl font-light text-white/60 max-w-2xl mb-12">
              Transformamos vidros em soluções de alta performance para o aplicador exigente.
            </p>
            <button
               onClick={onEnter}
               className="group flex items-center gap-4 bg-white text-black px-12 py-6 font-bold uppercase text-sm tracking-[0.2em] hover:bg-zinc-200 transition-all"
            >
              Iniciar Simulação
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-4 gap-4 mb-32">
            {benefits.map((b, i) => (
              <div key={i} className="p-8 bg-white/5 border border-white/5 hover:border-white/20 transition-all group">
                <b.icon className="mb-6 opacity-50 group-hover:opacity-100 transition-opacity" />
                <h3 className="font-bold uppercase tracking-widest mb-2">{b.title}</h3>
                <p className="text-white/50 text-sm font-light">{b.desc}</p>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="border border-white/10 p-12 md:p-20 flex flex-col md:flex-row justify-between items-center gap-8">
            <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter">Quer dominar seu território?</h2>
            <button onClick={() => setShowTerritories(true)} className="px-10 py-5 border border-white uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-black transition-all">Ver Disponibilidade</button>
          </div>
        </motion.div>
      </main>

      {/* Territories Modal */}
      <AnimatePresence>
        {showTerritories && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
          >
            <div className="bg-[#0a0a0a] border border-white/10 p-12 w-full max-w-4xl relative">
              <button onClick={() => setShowTerritories(false)} className="absolute top-8 right-8"><X /></button>
              <h2 className="text-4xl font-bold uppercase mb-10 tracking-tighter">Territórios Disponíveis</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {INITIAL_TERRITORIES.filter(t => t.status === 'available').map(t => (
                  <div key={t.id} className="p-6 bg-white/5 border border-white/5 text-sm uppercase tracking-widest text-center">
                    {t.city} - {t.state}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WinfBrandLanding;
