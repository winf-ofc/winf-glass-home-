import React, { useEffect } from 'react';
import { Network, Users, ShoppingBag, Globe, Activity } from 'lucide-react';
import { useWinf } from '../contexts/WinfContext';

const DashboardSynapse: React.FC = () => {
  const { totalLeads, totalMembers, totalOrders, recentActivities, fetchTotalLeads, fetchTotalMembers, fetchTotalOrders, fetchRecentActivities } = useWinf();

  useEffect(() => { 
    let isMounted = true;
    if (isMounted) {
      fetchTotalLeads(); 
      fetchTotalMembers(); 
      fetchTotalOrders(); 
      fetchRecentActivities(); 
    }
    return () => { isMounted = false; };
  }, [fetchTotalLeads, fetchTotalMembers, fetchTotalOrders, fetchRecentActivities]);

  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-light text-white">Winf <span className="font-bold">Synapse</span></h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-winf-card border border-[#444746] p-6 rounded-none text-center">
                <Users size={32} className="text-white/40 mx-auto mb-2" />
                <h3 className="text-3xl font-bold text-white">{totalMembers}</h3>
                <p className="text-xs text-white/40 uppercase">Membros</p>
            </div>
            <div className="bg-winf-card border border-[#444746] p-6 rounded-none text-center">
                <Globe size={32} className="text-green-400 mx-auto mb-2" />
                <h3 className="text-3xl font-bold text-white">{totalLeads}</h3>
                <p className="text-xs text-white/40 uppercase">Leads Globais</p>
            </div>
            <div className="bg-winf-card border border-[#444746] p-6 rounded-none text-center">
                <ShoppingBag size={32} className="text-white/40 mx-auto mb-2" />
                <h3 className="text-3xl font-bold text-white">{totalOrders}</h3>
                <p className="text-xs text-white/40 uppercase">Pedidos</p>
            </div>
        </div>

        <div className="bg-winf-card border border-[#444746] rounded-none p-6">
            <h3 className="text-white font-bold mb-4 flex gap-2 items-center"><Activity size={18}/> Feed de Atividade Real</h3>
            <div className="space-y-4">
                <p className="text-sm text-zinc-500 italic mt-4">Em breve</p>
            </div>
        </div>
    </div>
  );
};
export default DashboardSynapse;