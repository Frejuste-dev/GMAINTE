import React, { useState } from 'react';
import useStore from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, PieChart, Bell, ChevronRight } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const login = useStore((state) => state.login);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const success = await login(username, password);
    if (success) {
      navigate('/dashboard');
    } else {
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 flex overflow-hidden font-sans">
      {/* Left Side - Illustration */}
      <div className="flex-1 bg-white relative hidden lg:flex items-center justify-center overflow-hidden">
        {/* Immersive Background - Strict Palette */}
        <div className="absolute inset-0 bg-neutral-100" />
        
        {/* Soft Brand Glows */}
        <div className="absolute inset-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-red/5 blur-[120px] rounded-full animate-pulse delay-1000" />
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #008037 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="relative z-10 text-center px-16 max-w-2xl">
          <div className="mb-10 inline-block p-6 bg-white rounded-[2.5rem] shadow-2xl border border-primary/10 transform hover:scale-105 transition-transform duration-500">
            <img src="/logo.png" alt="SIBM Logo" className="w-28 h-28 object-contain" />
          </div>
          <h1 className="text-neutral-900 text-6xl font-black mb-8 leading-[1] tracking-tighter">
            Maintenance <br />
            <span className="text-primary italic">Intelligente</span>
          </h1>
          <p className="text-neutral-900/70 text-xl mb-14 font-semibold leading-relaxed max-w-lg mx-auto">
            Optimisez la performance et la durée de vie de votre parc informatique avec la plateforme <span className="text-primary font-black border-b-4 border-primary/20">GMAINT v3</span>.
          </p>
          
          <div className="grid grid-cols-2 gap-6 text-left">
            <div className="bg-white border border-primary/10 rounded-[2rem] p-6 shadow-xl shadow-primary/5">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white mb-4 shadow-lg shadow-primary/20">
                <PieChart size={24} />
              </div>
              <div className="text-neutral-900 font-black text-base">Analyses 360°</div>
              <div className="text-primary font-black text-[10px] mt-1.5 uppercase tracking-[2px]">Indicateurs SIBM</div>
            </div>
            <div className="bg-white border border-primary/10 rounded-[2rem] p-6 shadow-xl shadow-primary/5">
              <div className="w-12 h-12 rounded-2xl bg-accent-red flex items-center justify-center text-white mb-4 shadow-lg shadow-accent-red/20">
                <Bell size={24} />
              </div>
              <div className="text-neutral-900 font-black text-base">Prévention Active</div>
              <div className="text-accent-red font-black text-[10px] mt-1.5 uppercase tracking-[2px]">Zéro Temps Mort</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-[540px] bg-white dark:bg-[#0A1211] flex items-center justify-center p-8 transition-colors">
        <div className="w-full max-w-[380px]">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20 transform -rotate-3">
              <ShieldCheck className="text-white" size={32} />
            </div>
            <div>
              <div className="text-3xl font-black text-secondary dark:text-white tracking-tighter leading-none">GMAINT</div>
              <div className="text-[10px] text-primary font-black uppercase tracking-[3px] mt-1.5">Direction SI · SIBM</div>
            </div>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-black text-secondary dark:text-white mb-2 tracking-tight">Connexion</h2>
            <p className="text-[13px] text-text-muted dark:text-white/50 font-medium leading-relaxed">
              Veuillez saisir vos identifiants pour accéder à votre tableau de bord.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-secondary/40 dark:text-white/30 uppercase tracking-[2px] ml-1">Identifiant SIBM</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Email ou matricule"
                className="input-field"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-secondary/40 dark:text-white/30 uppercase tracking-[2px] ml-1">Mot de passe</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field"
                required
              />
            </div>

            <div className="flex items-center justify-between py-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 accent-primary rounded" />
                <span className="text-[11px] font-bold text-text-muted group-hover:text-secondary transition-colors">Rester connecté</span>
              </label>
              <button type="button" className="text-[11px] font-black text-primary hover:text-primary-dark uppercase tracking-wider">Oublié ?</button>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-primary hover:bg-primary-dark text-white rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-3 mt-4 shadow-2xl shadow-primary/30 active:scale-95"
            >
              Accéder au Portail
              <ChevronRight size={20} />
            </button>

            {error && (
              <div className="p-3 bg-accent-red/10 border border-accent-red/20 rounded-xl animate-shake mt-4">
                <p className="text-accent-red text-center text-[11px] font-black uppercase tracking-wider">
                  Accès refusé. Vérifiez vos paramètres.
                </p>
              </div>
            )}
          </form>

          <div className="mt-12 p-5 bg-[#F3F6F5] dark:bg-white/5 rounded-2xl border border-[#DDE3E1] dark:border-white/10 flex items-center justify-between">
            <div className="text-[11px] text-text-muted dark:text-white/40 font-bold uppercase tracking-wider">Version 3.0.4</div>
            <div className="flex gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse" />
              <div className="text-[11px] text-primary font-black uppercase tracking-wider">Système Actif</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
