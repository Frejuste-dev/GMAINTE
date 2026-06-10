import React, { useState, useMemo } from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import KPICard from '../components/ui/KPICard';
import { Search, Download, Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const Historique = () => {
  const { interventions, equipments } = useStore();
  const [selectedYear, setSelectedYear] = useState('2026');
  const [filterStat, setFilterStat] = useState('');

  const filteredInts = useMemo(() => {
    return interventions
      .filter(x => {
        const date = parseISO(x.dt);
        const year = date.getFullYear();
        return year === parseInt(selectedYear) && (!filterStat || x.stat === filterStat);
      })
      .sort((a, b) => new Date(b.dt) - new Date(a.dt));
  }, [interventions, selectedYear, filterStat]);

  const stats = useMemo(() => {
    const total = filteredInts.length;
    const realized = filteredInts.filter(x => x.stat === 'Réalisée').length;
    const planned = filteredInts.filter(x => x.stat === 'Planifiée').length;
    const ov = filteredInts.filter(x => x.stat === 'Non réalisée').length;
    const rate = total > 0 ? Math.round((realized / total) * 100) : 0;
    return { total, realized, planned, ov, rate };
  }, [filteredInts]);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-black text-primary dark:text-white">Historique des maintenances</h2>
          <p className="text-[12px] text-text-muted dark:text-white/40 mt-1">Consultez les interventions passées par année</p>
        </div>
        <div className="flex gap-3">
          <select 
            value={selectedYear} 
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-3 py-2 bg-white dark:bg-white/5 border border-[#DDE3E1] dark:border-white/10 rounded-lg text-xs font-bold outline-none cursor-pointer"
          >
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
          </select>
          <select 
            value={filterStat} 
            onChange={(e) => setFilterStat(e.target.value)}
            className="px-3 py-2 bg-white dark:bg-white/5 border border-[#DDE3E1] dark:border-white/10 rounded-lg text-xs font-bold outline-none cursor-pointer"
          >
            <option value="">Tous statuts</option>
            <option>Planifiée</option>
            <option>Réalisée</option>
            <option>Non réalisée</option>
          </select>
          <Button variant="secondary" size="sm">
            <Download size={14} /> Exporter CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard value={selectedYear} label="Année consultée" icon={<Calendar size={22} />} color="green" />
        <KPICard value={stats.realized} label="Interventions" icon={<Search size={22} />} pillText={`${stats.rate}% Réalisées`} color="green" />
        <KPICard value={stats.planned} label="En attente" icon={<Calendar size={22} />} color="orange" />
        <KPICard value={stats.ov} label="Non réalisées" icon={<Calendar size={22} />} color="red" />
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#EEF1F0] dark:bg-white/5 border-b border-[#DDE3E1] dark:border-white/10 text-[10px] font-black text-text-muted uppercase tracking-wider">
                <th className="px-6 py-4">Équipement</th>
                <th className="px-4 py-4">Site / Direction</th>
                <th className="px-4 py-4">Type</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Technicien</th>
                <th className="px-4 py-4">Statut</th>
                <th className="px-6 py-4">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE3E1] dark:divide-white/10">
              {filteredInts.slice(0, 100).map((x) => {
                const eq = equipments.find(e => e.id === x.eqId);
                return (
                  <tr key={x.id} className="hover:bg-[#F5F8F7] dark:hover:bg-white/5 transition-colors text-[12px]">
                    <td className="px-6 py-4 font-bold text-primary dark:text-white">{eq?.nom || '—'}</td>
                    <td className="px-4 py-4 font-medium text-text-muted">{eq?.site} · {eq?.dir}</td>
                    <td className="px-4 py-4 font-medium">{x.tp}</td>
                    <td className="px-4 py-4 font-bold text-primary dark:text-white">{format(parseISO(x.dt), 'dd/MM/yyyy')}</td>
                    <td className="px-4 py-4 text-text-muted font-medium">{x.tech}</td>
                    <td className="px-4 py-4">
                      <Badge variant={x.stat === 'Réalisée' ? 'success' : x.stat === 'Non réalisée' ? 'danger' : 'info'}>
                        {x.stat}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-text-muted text-[11px] max-w-[200px] truncate">{x.notes || '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Historique;
