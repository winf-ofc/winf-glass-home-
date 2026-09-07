import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2,
  TrendingUp,
  Cpu,
  ArrowRight,
  Shield,
  Zap,
  Building2,
  Gem,
  Award,
  Users,
  Briefcase
} from 'lucide-react';

import { ViewState } from '../types';

interface LicensingPlansProps {
  onNavigate?: (view: ViewState) => void;
}

const LicensingPlans: React.FC<LicensingPlansProps> = ({ onNavigate }) => {
  return (
    <div className="w-full text-white bg-[#131314] font-sans selection:bg-white/20 selection:text-white pb-32">
      
      <div className="max-w-[1400px] mx-auto px-6 py-32">
        <div className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-5 py-1.5 border border-white/10 bg-white/5 backdrop-blur-md text-[10px] font-black uppercase tracking-[0.5em] text-white/50 mb-8"
          >
            Nossas Operações
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-8xl font-black tracking-tighter uppercase mb-8 text-white leading-[0.9]"
          >
            Arquitetura de <br /><span className="text-white/20">Expansão.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto text-white/40 text-lg md:text-xl font-light leading-relaxed"
          >
            Não somos uma empresa de películas. Somos um ecossistema de tecnologia projetado para entregar domínio absoluto. Três formatos exclusivos para dominar o nicho premium.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-12 relative z-10 w-full max-w-5xl mx-auto">
          
          {/* Asset Light - Premium Dark Card */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 p-8 md:p-16 flex flex-col relative group hover:border-white/20 transition-all shadow-2xl backdrop-blur-sm"
          >
            <div className="mb-12 flex flex-col md:flex-row md:items-start justify-between gap-8">
              <div className="flex-1">
                <Shield size={32} className="text-white/20 mb-8" />
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-4">PROTOCOLO NÍVEL 01</div>
                <h3 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-6 uppercase">ASSET LIGHT SELECT</h3>
                <p className="text-lg text-white/50 max-w-xl leading-relaxed">Focado em agilidade e baixo custo operacional. Foque na estratégia, nós entregamos a inteligência e o suporte necessário para o seu crescimento.</p>
              </div>
              
              <div className="w-full md:w-auto p-8 bg-white text-black shadow-2xl">
                <div className="text-[10px] font-black text-black/40 uppercase tracking-widest mb-4">Investimento Inicial</div>
                <div className="flex items-end gap-2 mb-2">
                  <div className="text-4xl md:text-6xl font-black tracking-tighter leading-none">R$ 15k</div>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-black/40">ou 12x de R$ 1.500</div>
                <div className="mt-6 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-green-600">Disponibilidade Imediata</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 border-y border-white/5 py-12">
              <div className="space-y-6">
                {[
                  "Geração de Leads Qualificados",
                  "Mapeamento Satelital Global",
                  "Acesso Total ao WINF OS™"
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <CheckCircle2 size={18} className="text-white/40 shrink-0" />
                    <span className="text-sm font-medium text-white/70 uppercase tracking-widest">{item}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-6">
                {[
                  "Diagnóstico Digital Winf Precision™",
                  "Kit de Identidade Visual Elite",
                  "Suporte de Engenharia WNO"
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <CheckCircle2 size={18} className="text-white/40 shrink-0" />
                    <span className="text-sm font-medium text-white/70 uppercase tracking-widest">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.01, backgroundColor: 'rgba(255,255,255,1)', color: '#000' }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onNavigate && onNavigate(ViewState.LANDING_ASSET_LIGHT)}
              className="w-full py-6 bg-transparent border border-white/20 text-white text-[12px] font-black uppercase tracking-[0.4em] transition-all flex items-center justify-center gap-4"
            >
              Iniciar Protocolo Asset Light <ArrowRight size={18} />
            </motion.button>
          </motion.div>

        </div>

        {/* Access Restriction - Dark Corporate Box */}
        <div className="mt-24 max-w-5xl mx-auto p-12 md:p-24 bg-white/5 border border-white/10 flex flex-col items-center text-center gap-12 relative z-10 shadow-3xl group overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
            <Building2 size={300} />
          </div>
          
          <div className="relative z-10">
            <h4 className="text-[10px] font-black uppercase tracking-[0.6em] text-white/30 mb-8">Níveis Corporativos</h4>
            <h3 className="text-3xl md:text-5xl font-black tracking-tighter text-white mb-8 uppercase">Acesso Restrito a Investidores</h3>
            <p className="text-white/50 font-light text-lg leading-relaxed max-w-2xl mx-auto mb-16">
              Para capitais acima de R$ 120.000. Operações estruturadas de alto impacto em shoppings classe A (Kiosk) e studios exclusivos de dominação regional (Studio).
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <button 
                onClick={() => onNavigate && onNavigate(ViewState.LANDING_KIOSK)}
                className="w-full sm:w-auto px-12 py-5 border border-white/20 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all"
              >
                Detalhes KIOSK
              </button>
              <button 
                onClick={() => onNavigate && onNavigate(ViewState.LANDING_STUDIO)}
                className="w-full sm:w-auto px-12 py-5 bg-white text-black text-[10px] font-black uppercase tracking-[0.4em] hover:bg-zinc-200 transition-all"
              >
                Detalhes STUDIO
              </button>
            </div>
          </div>
        </div>

        {/* Architect Section - Subtle Inset */}
        <div className="mt-12 max-w-5xl mx-auto p-12 bg-black/40 border border-white/5 flex flex-col md:flex-row items-start md:items-center gap-12 relative z-10">
          <div className="w-20 h-20 shrink-0 bg-white/5 flex items-center justify-center text-white/40">
            <Briefcase size={32} />
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 mb-4">Aos Arquitetos e Especificadores</h4>
            <p className="text-white/60 font-light text-base leading-relaxed mb-8">
              Você pode formalizar a homologação com membros licenciados de qualquer nível. O arquiteto homologado possui acesso à infraestrutura exclusiva e suporte técnico prioritário da rede WINF PARTNERS.
            </p>
            <div className="grid md:grid-cols-2 gap-12 pt-8 border-t border-white/5">
              <div>
                <strong className="text-[10px] uppercase font-black tracking-[0.3em] text-white mb-4 block">Proteção de Projetos</strong>
                <p className="text-xs text-white/40 leading-relaxed uppercase tracking-wider">Garantia total de reserva técnica e suporte na especificação de alta performance para vidros e superfícies.</p>
              </div>
              <div>
                <strong className="text-[10px] uppercase font-black tracking-[0.3em] text-white mb-4 block">Expansão de Carreira</strong>
                <p className="text-xs text-white/40 leading-relaxed uppercase tracking-wider">Arquitetos também podem se tornar licenciados Asset Light, internalizando a operação e dominando a execução técnica.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LicensingPlans;

