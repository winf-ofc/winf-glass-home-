import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Users, 
  MapPin, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Compass,
  ArrowRight
} from 'lucide-react';

export const CentralBrasilDashboard = () => {
  const stats = [
    { label: 'Território', value: 'Brasil / Matriz', sub: 'Hub Operacional', icon: MapPin },
    { label: 'Faturamento de Rede', value: 'R$ 1.250.000', sub: 'Mês Atual', icon: TrendingUp },
    { label: 'Unidades Ativas', value: '18 Polos', sub: 'Licenciados Geo', icon: Building2 },
    { label: 'Leads Direcionados', value: '2.840', sub: 'Este Mês', icon: Users }
  ];

  const ranking = [
    { rank: 1, name: 'Santos - SP', revenue: 125000, color: 'bg-amber-500' },
    { rank: 2, name: 'Campinas - SP', revenue: 98000, color: 'bg-zinc-400' },
    { rank: 3, name: 'Sorocaba - SP', revenue: 84500, color: 'bg-zinc-500' },
    { rank: 4, name: 'Praia Grande - SP', revenue: 72000, color: 'bg-zinc-800' },
    { rank: 5, name: 'Guarujá - SP', revenue: 61000, color: 'bg-zinc-900' }
  ];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.4em] mb-2 block">Governança Central</span>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white">
            WINF™ <span className="text-zinc-600">Central Brasil</span>
          </h2>
        </div>
        <div className="flex flex-col items-start md:items-end text-zinc-500 font-mono text-[10px] uppercase tracking-widest">
           <span>Status: Operação Nominal</span>
           <span className="flex items-center gap-2 mt-1">
             <span className="w-1.5 h-1.5 bg-emerald-500 animate-pulse" /> Sincronismo Nacional Ativado
           </span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-[#131314] border border-[#444746] p-6 group hover:border-white/20 transition-all"
          >
            <stat.icon size={20} className="text-zinc-600 mb-6 group-hover:text-white transition-colors" />
            <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-1">{stat.label}</span>
            <div className="text-xl font-black text-white tracking-tight">{stat.value}</div>
            <span className="text-[10px] text-zinc-600 mt-1 block">{stat.sub}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* National Ranking Section */}
        <div className="lg:col-span-12">
          <div className="bg-[#131314] border border-[#444746] p-8">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white mb-8 flex items-center gap-3">
              <Compass size={16} /> Performance da Rede / Ranking TOP 05
            </h3>
            
            <div className="space-y-2">
              {ranking.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-center justify-between p-4 bg-white/5 border border-white/5 hover:bg-white/10 transition-all font-mono text-xs"
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-6 h-6 flex items-center justify-center font-bold text-[10px] ${item.color} text-black`}>{item.rank}</span>
                    <span className="text-zinc-300 font-bold uppercase tracking-wider">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="hidden md:flex items-center gap-2">
                      <div className="w-24 h-1 bg-zinc-900 overflow-hidden">
                        <div className="h-full bg-zinc-600" style={{ width: `${100 - (idx * 15)}%` }} />
                      </div>
                      <span className="text-[10px] text-zinc-500">{(100 - (idx * 15))} % Performance</span>
                    </div>
                    <span className="text-white font-black">R$ {item.revenue.toLocaleString('pt-BR')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="bg-gradient-to-br from-white/10 to-transparent border border-white/10 p-8 flex flex-col justify-between group cursor-pointer hover:border-white/30 transition-all">
              <div>
                <Zap size={24} className="text-white mb-6" />
                <h4 className="text-xl font-black uppercase tracking-tight text-white mb-2">Expansão Territorial</h4>
                <p className="text-zinc-400 text-sm font-light">Existem 12 praças premium aguardando investidores qualificados. Candidate-se para o nível Partner.</p>
              </div>
              <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-white mt-8 group-hover:gap-5 transition-all">
                Ver Territórios Disponíveis <ArrowRight size={14} />
              </div>
           </div>

           <div className="bg-[#131314] border border-[#444746] p-8 flex flex-col justify-between group cursor-pointer hover:border-white/30 transition-all">
              <div>
                <ShieldCheck size={24} className="text-zinc-600 group-hover:text-white mb-6 transition-colors" />
                <h4 className="text-xl font-black uppercase tracking-tight text-white mb-2">Governança & Compliance</h4>
                <p className="text-zinc-400 text-sm font-light">Todas as unidades operam sob rigoroso padrão de qualidade homologado pela WINF™ Matriz.</p>
              </div>
              <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-zinc-500 group-hover:text-white mt-8 group-hover:gap-5 transition-all">
                Manual do Franqueado <ArrowRight size={14} />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
