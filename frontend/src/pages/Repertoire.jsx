import React, { useState, useMemo } from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import KPICard from '../components/ui/KPICard';
import { Laptop, Monitor, Printer, Server, HardDrive, Download, AlertTriangle } from 'lucide-react';
import { calculateAge } from '../utils/maintUtils';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const Repertoire = () => {
  const { equipments, sites } = useStore();
  const [selectedSite, setSelectedSite] = useState('');

  const filteredEqs = useMemo(() => {
    return selectedSite ? equipments.filter(e => e.site === selectedSite) : equipments;
  }, [equipments, selectedSite]);

  const kpis = useMemo(() => {
    return [
      { label: 'LAPTOP', count: filteredEqs.filter(e => e.cat === 'LAPTOP').length, icon: <Laptop size={22} />, color: 'green' },
      { label: 'DESKTOP', count: filteredEqs.filter(e => e.cat === 'DESKTOP').length, icon: <Monitor size={22} />, color: 'green' },
      { label: 'PRINTER', count: filteredEqs.filter(e => e.cat === 'PRINTER').length, icon: <Printer size={22} />, color: 'green' },
      { label: 'Serveurs', count: filteredEqs.filter(e => e.cat === 'Serveur').length, icon: <Server size={22} />, color: 'orange' },
    ];
  }, [filteredEqs]);

  const top20Oldest = useMemo(() => {
    return [...filteredEqs]
      .sort((a, b) => new Date(a.ach) - new Date(b.ach))
      .slice(0, 20);
  }, [filteredEqs]);

  const chartData = useMemo(() => {
    const types = ['LAPTOP', 'DESKTOP', 'PRINTER', 'Serveur', 'Autre'];
    return types.map(t => ({
      name: t,
      value: filteredEqs.filter(e => e.cat === t).length,
      color: { LAPTOP: '#3B82F6', DESKTOP: '#8B5CF6', PRINTER: '#00B37E', Serveur: '#F59E0B', Autre: '#6B7280' }[t]
    })).filter(x => x.value > 0);
  }, [filteredEqs]);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-black text-primary dark:text-white">Répertoire des équipements</h2>
          <p className="text-[12px] text-text-muted dark:text-white/40 mt-1">Inventaire complet par site, direction et service</p>
        </div>
        <div className="flex gap-3">
          <select 
            value={selectedSite} 
            onChange={(e) => setSelectedSite(e.target.value)}
            className="px-3 py-2 bg-white dark:bg-white/5 border border-[#DDE3E1] dark:border-white/10 rounded-lg text-xs font-bold outline-none cursor-pointer"
          >
            <option value="">Tous les sites</option>
            {sites.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <button className="btn btn-secondary px-4 py-2 flex items-center gap-2">
            <Download size={14} /> Exporter CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k, i) => (
          <KPICard key={i} value={k.count} label={k.label} icon={k.icon} color={k.color} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Répartition par type" className="lg:col-span-1">
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={5} dataKey="value">
                  {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2 px-2">
            {chartData.map((d, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-[10px] font-bold text-text-muted uppercase">{d.name}</span>
                </div>
                <span className="text-xs font-black text-primary dark:text-white">{d.value}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card 
          title="🚨 Top 20 machines les plus anciennes" 
          headerAction={<Badge variant="danger">Critique</Badge>}
          className="lg:col-span-2 p-0 overflow-hidden"
        >
          <div className="overflow-x-auto max-h-[300px]">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#EEF1F0] dark:bg-white/5 border-b border-[#DDE3E1] dark:border-white/10 sticky top-0">
                  <th className="px-4 py-2 text-[9px] font-black text-text-muted uppercase tracking-wider">#</th>
                  <th className="px-4 py-2 text-[9px] font-black text-text-muted uppercase tracking-wider">Nom</th>
                  <th className="px-4 py-2 text-[9px] font-black text-text-muted uppercase tracking-wider">Type</th>
                  <th className="px-4 py-2 text-[9px] font-black text-text-muted uppercase tracking-wider">Âge</th>
                  <th className="px-4 py-2 text-[9px] font-black text-text-muted uppercase tracking-wider">Site</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE3E1] dark:divide-white/10">
                {top20Oldest.map((e, i) => {
                  const age = calculateAge(e.ach);
                  return (
                    <tr key={e.id} className="hover:bg-accent-red/5 transition-colors">
                      <td className="px-4 py-2 text-[10px] font-black text-text-muted">{i+1}</td>
                      <td className="px-4 py-2 text-[11px] font-bold text-primary dark:text-white">{e.nom}</td>
                      <td className="px-4 py-2"><Badge variant={e.cat === 'LAPTOP' ? 'info' : 'purple'}>{e.cat}</Badge></td>
                      <td className={`px-4 py-2 text-[11px] font-black ${age >= 8 ? 'text-accent-red' : 'text-status-warning'}`}>{Math.round(age * 10) / 10} ans</td>
                      <td className="px-4 py-2 text-[11px] text-text-muted">{e.site}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Sites Section */}
      <div className="space-y-6">
        {(selectedSite ? [selectedSite] : sites).map((s, idx) => {
          const siteEqs = filteredEqs.filter(e => e.site === s);
          if (siteEqs.length === 0 && selectedSite) return null;
          return (
            <Card key={s} className="p-0 overflow-hidden">
              <div className="p-4 border-b border-[#DDE3E1] dark:border-white/10 bg-[#EEF1F0]/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                  <h3 className="font-black text-primary dark:text-white">{s}</h3>
                </div>
                <div className="text-[11px] font-bold text-text-muted">{siteEqs.length} équipements</div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <tbody className="divide-y divide-[#DDE3E1] dark:divide-white/10">
                    {siteEqs.map(e => (
                      <tr key={e.id} className="hover:bg-[#F5F8F7] dark:hover:bg-white/5 text-[11px]">
                        <td className="px-6 py-3 font-bold text-primary dark:text-white">{e.nom}</td>
                        <td className="px-4 py-3 text-text-muted">{e.cat}</td>
                        <td className="px-4 py-3 font-bold">{e.dir}</td>
                        <td className="px-4 py-3 text-text-muted">{e.svc}</td>
                        <td className="px-4 py-3">{e.ass}</td>
                        <td className="px-4 py-3 font-black">{Math.round(calculateAge(e.ach) * 10) / 10}a</td>
                        <td className="px-6 py-3 text-right">
                          <Badge variant={e.stat === 'Actif' ? 'success' : 'warning'}>{e.stat}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Repertoire;
