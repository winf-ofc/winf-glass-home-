
import React, { useState } from 'react';
import { ArrowRight, Lock, Loader, ShieldCheck, Hexagon, Fingerprint } from 'lucide-react';
import { useWinf } from '../contexts/WinfContext';
import { ViewState } from '../types';
import MobileGateway from './MobileGateway';
import { motion, AnimatePresence } from 'motion/react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../lib/firebase';

interface LoginProps {
  onNavigate?: (view: ViewState) => void;
}

const Login: React.FC<LoginProps> = ({ onNavigate }) => {
  const { login } = useWinf();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAuditAccess = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { success, error: authError } = await login('marketing.advanced.windowfilm@gmail.com', 'winfos_audi_2024');
      if (!success) {
        setError(authError || "Erro ao liberar acesso de auditoria.");
        setIsLoading(false);
      }
    } catch (e) {
      setError("Erro no bypass de auditoria.");
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Preencha todos os campos.");
      return;
    }
    
    setIsLoading(true);
    setError(null);

    try {
      const { success, error: authError } = await login(email, password);
      if (!success) {
        setError(authError || "Credenciais inválidas.");
        setIsLoading(false);
      }
    } catch (e) {
      setError("Erro de conexão.");
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (e: any) {
      setError(e.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative font-sans text-white overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #050506 0%, #0a0a0c 50%, #101014 100%)',
      }}
    >
      {/* Subtle Apple-style private equity layout assets (tactile glass dots) */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      
      {/* High-end decorative ambient light orb behind content area to highlight Liquid Glass translucency */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-[600px] h-[600px] bg-zinc-400/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <motion.div 
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[380px] relative z-10"
      >
        <div className="text-center mb-12">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="flex justify-center mb-8"
          >
            <div className="w-16 h-16 rounded-[4px] flex items-center justify-center relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
                boxShadow: 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.1), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.05] to-white/[0.1] pointer-events-none" />
              <Hexagon className="text-white/80" size={26} strokeWidth={1} />
            </div>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl font-black text-white uppercase tracking-tighter mb-4 flex justify-center items-center"
          >
            WINF<span className="text-zinc-600 font-medium ml-1">OS</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-[9px] text-[#71717a] uppercase tracking-[0.35em] font-mono space-y-2"
          >
            <p className="block">Architectural Excellence</p>
            <p className="block opacity-60">// Elite Squad</p>
          </motion.div>
        </div>

        <motion.form 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          onSubmit={handleLogin} 
          className="space-y-5"
        >
          <div className="space-y-2">
            <label className="text-[9px] font-mono text-[#71717a] uppercase tracking-[0.2em] pl-1 font-bold">Architect Email</label>
            <div className="relative group">
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="architect@studio.com"
                required
                className="w-full bg-white/[0.02] border border-white/[0.05] rounded-[4px] py-4 px-4 text-white placeholder:text-white/20 focus:border-white/20 focus:bg-white/[0.04] focus:ring-0 outline-none transition-all duration-300 text-xs font-mono shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)]"
              />
            </div>
          </div>

            {/* Access Key */}
            <div className="space-y-2">
              <label className="text-[9px] font-mono text-[#71717a] uppercase tracking-[0.2em] pl-1 font-bold">Access Key</label>
              <div className="relative group">
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-white/[0.02] border border-white/[0.05] rounded-[4px] py-4 px-4 text-white placeholder:text-white/20 focus:border-white/20 focus:bg-white/[0.04] focus:ring-0 outline-none transition-all duration-300 text-xs font-mono shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)]"
                />
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-3 rounded-[4px] bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-500 text-[10px] font-mono shadow-[inset_0_1px_1px_rgba(239,68,68,0.1)]">
                    <ShieldCheck size={14} className="shrink-0" />
                    {error}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-4 space-y-5">
              {/* Obsidian Dark Liquid Glass Button */}
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full text-white flex items-center justify-center gap-3 px-8 py-4.5 rounded-[4px] transition-all duration-300 ease-out hover:-translate-y-[1px] relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(35, 35, 40, 0.98) 0%, rgba(20, 20, 25, 0.99) 50%, rgba(10, 10, 12, 1) 100%)',
                  boxShadow: 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.16), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.9), 0 8px 32px -4px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.05)',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.01] via-white/[0.04] to-transparent pointer-events-none" />
                <div className="relative z-10 flex items-center justify-center gap-2">
                  {isLoading ? (
                    <><Loader size={14} className="animate-spin text-white/60" /> <span className="font-bold text-[11px] uppercase tracking-[0.2em]">Authenticating...</span></>
                  ) : (
                    <><Fingerprint size={14} className="opacity-60" /> <span className="font-bold text-[11px] uppercase tracking-[0.2em]">Enter System</span></>
                  )}
                </div>
              </button>

              <button 
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full bg-white/5 hover:bg-white/10 text-white hover:text-white font-mono text-[9px] py-3 rounded-[4px] transition-all border border-white/5 uppercase tracking-[0.3em] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                 ENTRAR COM GOOGLE
              </button>

              <button 
                type="button"
                onClick={handleAuditAccess}
                disabled={isLoading}
                className="w-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white/80 font-mono text-[9px] py-3 rounded-[4px] transition-all border border-white/5 uppercase tracking-[0.3em] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                [ ACESSO AUDITORIA MASTER ]
              </button>
              
              <div className="flex justify-between items-center px-1">
                <button 
                  type="button"
                  onClick={async () => {
                    if (!email) {
                      setError("Digite seu email para recuperar a senha.");
                      return;
                    }
                    try {
                      const { authService } = await import('../services/authService');
                      await authService.forgotPassword(email);
                      setError("Email de recuperação enviado! Verifique sua caixa de entrada.");
                    } catch (e: any) {
                      setError(e.message);
                    }
                  }}
                  className="text-[10px] font-mono text-zinc-500 hover:text-white transition-colors uppercase tracking-widest"
                >
                  Esqueci minha senha
                </button>
                <button 
                  type="button"
                  onClick={() => alert('Abrindo chat com a central...')}
                  className="text-[10px] font-mono text-zinc-500 hover:text-white transition-colors uppercase tracking-widest"
                >
                  Falar com a Central
                </button>
              </div>
            </div>
          </motion.form>



        {/* Keep but hide gateway explicitly in UI for this screen layout if not used */}
        <div className="hidden">
           <MobileGateway />
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
    