import React, { useState, useMemo } from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import KPICard from '../components/ui/KPICard';
import Button from '../components/ui/Button';
import { FileText, Printer, Download, TrendingUp, AlertTriangle, Monitor } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { format, parseISO } from 'date-fns';

const Rapports = () => {
  const { interventions, equipments } = useStore();
  const [selectedYear, setSelectedYear] = useState('2026');

  const filteredInts = useMemo(() => {
    return interventions.filter(x => parseISO(x.dt).getFullYear() === parseInt(selectedYear));
  }, [interventions, selectedYear]);

  const stats = useMemo(() => {
    const total = filteredInts.length;
    const realized = filteredInts.filter(x => x.stat === 'Réalisée').length;
    const planned = filteredInts.filter(x => x.stat === 'Planifiée').length;
    const ov = filteredInts.filter(x => x.stat === 'Non réalisée').length;
    const rate = total > 0 ? Math.round((realized / total) * 100) : 0;
    return { total, realized, planned, ov, rate };
  }, [filteredInts]);

  const trimData = useMemo(() => {
    return [1, 2, 3, 4].map(t => {
      const ms = { 1: [0, 1, 2], 2: [3, 4, 5], 3: [6, 7, 8], 4: [9, 10, 11] }[t];
      const ti = filteredInts.filter(x => ms.includes(parseISO(x.dt).getMonth()));
      const dn = ti.filter(x => x.stat === 'Réalisée').length;
      const pct = ti.length > 0 ? Math.round((dn / ti.length) * 100) : 0;
      return { trim: `T${t}`, pct, total: ti.length, realized: dn };
    });
  }, [filteredInts]);

  const typeData = useMemo(() => {
    const types = ['LAPTOP', 'DESKTOP', 'PRINTER', 'Serveur', 'Autre'];
    return types.map(t => ({
      name: t,
      value: equipments.filter(e => e.cat === t).length,
      color: { LAPTOP: '#3B82F6', DESKTOP: '#8B5CF6', PRINTER: '#00B37E', Serveur: '#F59E0B', Autre: '#6B7280' }[t]
    })).filter(x => x.value > 0);
  }, [equipments]);

  const nonRealizedByType = useMemo(() => {
    const counts = {};
    filteredInts.filter(x => x.stat === 'Non réalisée').forEach(x => {
      counts[x.tp] = (counts[x.tp] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [filteredInts]);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-black text-primary dark:text-white">Rapports</h2>
          <p className="text-[12px] text-text-muted dark:text-white/40 mt-1">Analyse détaillée de l'activité de maintenance</p>
        </div>
        <div className="flex gap-2">
          <select 
            value={selectedYear} 
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-3 py-2 bg-white dark:bg-white/5 border border-[#DDE3E1] dark:border-white/10 rounded-lg text-xs font-bold outline-none cursor-pointer"
          >
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2027">2027</option>
          </select>
          <Button variant="secondary" size="sm" onClick={() => window.print()}>
            <Printer size={14} /> Imprimer
          </Button>
          <Button variant="primary" size="sm">
            <Download size={14} /> Exporter CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard value={equipments.length} label="Équipements" icon={<Monitor size={18} />} color="blue" />
        <KPICard value={stats.realized} label="Réalisées" icon={<TrendingUp size={18} />} pillText={`${stats.rate}%`} color="green" />
        <KPICard value={stats.planned} label="Planifiées" color="orange" />
        <KPICard value={stats.ov} label="Non réalisées" icon={<AlertTriangle size={18} />} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Taux de réalisation par trimestre">
          <div className="space-y-6 mt-4">
            {trimData.map((d, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between items-end">
                  <span className="text-[11px] font-black text-primary dark:text-white uppercase">{d.trim} — {d.total} maintenances</span>
                  <span className={`text-xs font-black ${d.pct >= 70 ? 'text-status-success' : d.pct >= 40 ? 'text-status-warning' : 'text-status-danger'}`}>
                    {d.pct}%
                  </span>
                </div>
                <div className="h-2.5 bg-[#EEF1F0] dark:bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500" 
                    style={{ 
                      width: `${d.pct}%`, 
                      backgroundColor: d.pct >= 70 ? '#00B37E' : d.pct >= 40 ? '#F59E0B' : '#EF4444' 
                    }} 
                  />
                </div>
                <div className="text-[10px] font-bold text-text-muted uppercase tracking-tight">
                  {d.realized} réalisées · {d.total - d.realized} restantes
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Répartition du parc par type">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={typeData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                  {typeData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 px-4 pb-4">
            {typeData.map((d, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: d.color }} />
                <div>
                  <div className="text-[10px] font-black text-text-muted uppercase leading-none">{d.name}</div>
                  <div className="text-sm font-black text-primary dark:text-white mt-1">{d.value}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Non réalisées par type d'intervention">
          <div className="space-y-1 mt-2">
            {nonRealizedByType.map((x, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-[#DDE3E1] dark:border-white/10 last:border-0">
                <span className="text-[12px] font-bold text-primary dark:text-white">{x.name}</span>
                <Badge variant="danger">{x.value}</Badge>
              </div>
            ))}
            {nonRealizedByType.length === 0 && (
              <p className="text-center py-8 text-text-muted text-[12px]">Aucune intervention non réalisée</p>
            )}
          </div>
        </Card>

        <Card title="Détails des interventions" headerAction={<span className="text-[11px] font-bold text-text-muted uppercase">{filteredInts.length} total</span>}>
          <div className="max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredInts.slice(0, 50).map((x, i) => {
              const eq = equipments.find(e => e.id === x.eqId);
              return (
                <div key={i} className="flex items-center justify-between py-2.5 border-b border-[#DDE3E1] dark:border-white/10 last:border-0">
                  <div>
                    <div className="text-[11px] font-black text-primary dark:text-white">{eq?.nom || '—'}</div>
                    <div className="text-[9px] font-bold text-text-muted uppercase">{x.tp} · {format(parseISO(x.dt), 'dd/MM/yy')}</div>
                  </div>
                  <Badge variant={x.stat === 'Réalisée' ? 'success' : x.stat === 'Non réalisée' ? 'danger' : 'info'}>
                    {x.stat}
                  </Badge>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Rapports;
