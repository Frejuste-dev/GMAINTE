import React, { useState } from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { User, MapPin, Bell, Palette, Info, Plus, Trash2 } from 'lucide-react';

const Parametres = () => {
  const { currentUser, sites, addSite, deleteSite, theme, setTheme, logout } = useStore();
  const [newSite, setNewSite] = useState('');

  const handleAddSite = (e) => {
    e.preventDefault();
    if (newSite.trim()) {
      addSite(newSite.trim());
      setNewSite('');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <h2 className="text-xl font-black text-primary dark:text-white">Paramètres</h2>

      <Card title="Mon profil" className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-text-muted dark:text-white/40 uppercase tracking-wider">Nom complet</label>
            <input type="text" defaultValue={currentUser?.nom} className="w-full px-4 py-2.5 bg-[#EEF1F0] dark:bg-white/5 border-none rounded-lg text-sm outline-none font-medium" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-text-muted dark:text-white/40 uppercase tracking-wider">Email</label>
            <input type="email" defaultValue={currentUser?.email} className="w-full px-4 py-2.5 bg-[#EEF1F0] dark:bg-white/5 border-none rounded-lg text-sm outline-none font-medium" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-text-muted dark:text-white/40 uppercase tracking-wider">Direction</label>
            <select className="w-full px-4 py-2.5 bg-[#EEF1F0] dark:bg-white/5 border-none rounded-lg text-sm outline-none font-bold">
              <option>DG</option><option>DSI</option><option>DAF</option><option>DRH</option><option>DC</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-text-muted dark:text-white/40 uppercase tracking-wider">Service</label>
            <input type="text" defaultValue={currentUser?.service} className="w-full px-4 py-2.5 bg-[#EEF1F0] dark:bg-white/5 border-none rounded-lg text-sm outline-none font-medium" />
          </div>
        </div>
        <Button variant="primary" size="sm">Enregistrer les modifications</Button>
      </Card>

      <Card title="Sites SIBM">
        <form onSubmit={handleAddSite} className="flex gap-2 mb-4">
          <input 
            type="text" 
            placeholder="Nom du nouveau site..." 
            value={newSite}
            onChange={(e) => setNewSite(e.target.value)}
            className="flex-1 px-4 py-2.5 bg-[#EEF1F0] dark:bg-white/5 border-none rounded-lg text-sm outline-none font-medium" 
          />
          <Button type="submit" variant="primary" size="sm"><Plus size={16} /> Ajouter</Button>
        </form>
        <div className="flex flex-wrap gap-2">
          {sites.map(s => (
            <div key={s} className="flex items-center gap-2 px-3 py-1.5 bg-primary/5 dark:bg-white/5 rounded-lg border border-primary/10 dark:border-white/10 group">
              <span className="text-[12px] font-bold text-primary dark:text-white">{s}</span>
              <button 
                onClick={() => deleteSite(s)}
                className="text-accent-red opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Notifications">
        <div className="space-y-3">
          {[
            'Rappel 7 jours avant intervention',
            'Alerte non réalisées',
            'Résumé hebdomadaire'
          ].map((text, i) => (
            <label key={i} className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-primary rounded cursor-pointer" />
              <span className="text-sm font-medium text-text-muted group-hover:text-primary transition-colors">{text}</span>
            </label>
          ))}
        </div>
      </Card>

      <Card title="Apparence">
        <div className="flex gap-4">
          <button 
            onClick={() => setTheme('light')}
            className={`flex-1 p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${theme === 'light' ? 'border-primary bg-primary/5 shadow-md' : 'border-[#DDE3E1] dark:border-white/10'}`}
          >
            <div className="w-full h-12 bg-white rounded shadow-inner mb-2 border border-black/5" />
            <span className="text-xs font-black uppercase">Clair</span>
          </button>
          <button 
            onClick={() => setTheme('dark')}
            className={`flex-1 p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${theme === 'dark' ? 'border-primary bg-white/5 shadow-md' : 'border-[#DDE3E1] dark:border-white/10'}`}
          >
            <div className="w-full h-12 bg-[#111918] rounded shadow-inner mb-2 border border-white/5" />
            <span className="text-xs font-black uppercase">Sombre</span>
          </button>
        </div>
      </Card>

      <Card title="Session">
        <Button variant="danger" size="sm" onClick={() => { logout(); window.location.href = '/login'; }}>
          Se déconnecter
        </Button>
      </Card>

      <div className="p-8 text-center border-t border-[#DDE3E1] dark:border-white/10 mt-12 opacity-50">
        <h4 className="text-xs font-black text-primary dark:text-white uppercase tracking-widest">GMAINT v3.0</h4>
        <p className="text-[10px] text-text-muted mt-2 leading-relaxed uppercase font-bold tracking-tight">
          Gestion de Maintenance Préventive du Parc Informatique<br />
          Société SIBM · Direction des Systèmes d'Information<br />
          © 2026 DSI SIBM — Tous droits réservés
        </p>
      </div>
    </div>
  );
};

export default Parametres;
