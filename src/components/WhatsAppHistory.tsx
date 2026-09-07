import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search, Calendar, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

interface Message {
  id: string;
  customer: string;
  message: string;
  timestamp: string;
  status: 'processed' | 'pending' | 'error';
}

const mockMessages: Message[] = [
  { id: '1', customer: 'André Martins', message: 'Qual o valor do m2?', timestamp: '2026-07-21T10:00:00Z', status: 'processed' },
  { id: '2', customer: 'Fernanda Lima', message: 'Agendar visita', timestamp: '2026-07-21T11:30:00Z', status: 'pending' },
  { id: '3', customer: 'Roberto Alves', message: 'Erro na proposta', timestamp: '2026-07-20T15:45:00Z', status: 'error' },
];

const WhatsAppHistory: React.FC = () => {
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<Message['status'] | 'all'>('all');

  const filteredMessages = mockMessages.filter(m => 
    (m.customer.toLowerCase().includes(filter.toLowerCase()) || m.message.toLowerCase().includes(filter.toLowerCase())) &&
    (statusFilter === 'all' || m.status === statusFilter)
  );

  return (
    <div className="bg-[#131314] border border-[#444746] rounded-none p-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-sm font-black uppercase tracking-widest text-white">Histórico de Interações IA</h2>
        <div className="flex gap-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input 
              type="text" 
              placeholder="Buscar..." 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-zinc-900 border border-[#444746] px-10 py-2 text-xs text-white rounded-none w-64"
            />
          </div>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-zinc-900 border border-[#444746] px-4 py-2 text-xs text-white rounded-none"
          >
            <option value="all">Todos</option>
            <option value="processed">Processado</option>
            <option value="pending">Pendente</option>
            <option value="error">Erro</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-white/60">
          <thead>
            <tr className="border-b border-[#444746]">
              <th className="py-3 font-bold uppercase">Cliente</th>
              <th className="py-3 font-bold uppercase">Mensagem</th>
              <th className="py-3 font-bold uppercase">Data</th>
              <th className="py-3 font-bold uppercase">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredMessages.map(m => (
              <tr key={m.id} className="border-b border-[#444746]/50 hover:bg-white/5 transition-colors">
                <td className="py-3 font-bold text-white">{m.customer}</td>
                <td className="py-3 italic">"{m.message}"</td>
                <td className="py-3 font-mono">{new Date(m.timestamp).toLocaleString()}</td>
                <td className="py-3">
                  {m.status === 'processed' && <span className="text-green-500 flex items-center gap-1"><CheckCircle2 size={12} /> Processado</span>}
                  {m.status === 'pending' && <span className="text-white/60 flex items-center gap-1"><Clock size={12} /> Pendente</span>}
                  {m.status === 'error' && <span className="text-red-500 flex items-center gap-1"><AlertCircle size={12} /> Erro</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WhatsAppHistory;
