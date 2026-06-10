import React, { useState, useMemo } from 'react';
import useStore from '../store/useStore';
import KPICard from '../components/ui/KPICard';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { Monitor, CheckCircle, Clock, XCircle, Laptop, Printer, Server, HardDrive, Smartphone } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { format, parseISO } from 'date-fns';

const Dashboard = () => {
  const { equipments, interventions, currentUser } = useStore();
  const [selectedTrim, setSelectedTrim] = useState('all');
  const [selectedYear, setSelectedYear] = useState('2026');

  const filteredInts = useMemo(() => {
    return interventions.filter(x => {
      const date = parseISO(x.dt);
      const year = date.getFullYear();
      const month = date.getMonth();
      
      const yearMatch = year === parseInt(selectedYear);
      if (!yearMatch) return false;
      
      if (selectedTrim === 'all') return true;
      const trimMonths = { 1: [0, 1, 2], 2: [3, 4, 5], 3: [6, 7, 8], 4: [9, 10, 11] };
      return trimMonths[selectedTrim].includes(month);
    });
  }, [interventions, selectedTrim, selectedYear]);

  const stats = useMemo(() => {
    const total = filteredInts.length;
    const realized = filteredInts.filter(x => x.stat === 'Réalisée').length;
    const planned = filteredInts.filter(x => x.stat === 'Planifiée').length;
    const notRealized = filteredInts.filter(x => x.stat === 'Non réalisée').length;
    const rate = total > 0 ? Math.round((realized / total) * 100) : 0;

    return { total, realized, planned, notRealized, rate };
  }, [filteredInts]);

  const typeStats = useMemo(() => {
    const types = ['LAPTOP', 'DESKTOP', 'PRINTER', 'Serveur', 'Autre'];
    return types.map(t => {
      const eqCount = equipments.filter(e => e.cat === t).length;
      const eqIds = equipments.filter(e => e.cat === t).map(e => e.id);
      const typeInts = filteredInts.filter(i => eqIds.includes(i.eqId));
      const realized = typeInts.filter(i => i.stat === 'Réalisée').length;
      const rate = typeInts.length > 0 ? Math.round((realized / typeInts.length) * 100) : 0;
      return { type: t, count: eqCount, rate, intCount: typeInts.length };
    });
  }, [equipments, filteredInts]);

  const chartData = useMemo(() => {
    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
    const currentMonths = selectedTrim === 'all' ? [0,1,2,3,4,5,6,7,8,9,10,11] : 
      { 1: [0,1,2], 2: [3,4,5], 3: [6,7,8], 4: [9,10,11] }[selectedTrim];
    
    return currentMonths.map(m => {
      const monthInts = filteredInts.filter(i => parseISO(i.dt).getMonth() === m);
      return {
        name: months[m],
        réalisée: monthInts.filter(i => i.stat === 'Réalisée').length,
        planifiée: monthInts.filter(i => i.stat === 'Planifiée').length,
        'non réalisée': monthInts.filter(i => i.stat === 'Non réalisée').length,
      };
    });
  }, [filteredInts, selectedTrim]);

  const donutData = [
    { name: 'Réalisée', value: stats.realized, color: '#008037' },
    { name: 'Planifiée', value: stats.planned, color: '#F59E0B' },
    { name: 'Non réalisée', value: stats.notRealized, color: '#E30613' },
  ].filter(x => x.value > 0);

  const typeIcons = {
    LAPTOP: <Laptop size={20} />,
    DESKTOP: <Monitor size={20} />,
    PRINTER: <Printer size={20} />,
    Serveur: <Server size={20} />,
    Autre: <HardDrive size={20} />
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-black text-neutral-900 dark:text-white tracking-tighter">
            Bonjour, <span className="text-primary">{currentUser?.nom?.split(' ')[0]}</span> !
          </h2>
          <p className="text-[13px] text-text-muted dark:text-white/40 mt-1 font-medium">
            Voici l'état actuel du parc informatique <span className="font-bold text-primary">SIBM</span>
          </p>
        </div>
        <div className="flex gap-3 bg-white dark:bg-white/5 p-1 rounded-2xl border border-neutral-100 dark:border-white/10 shadow-sm">
          <select 
            value={selectedTrim} 
            onChange={(e) => setSelectedTrim(e.target.value)}
            className="px-4 py-2 bg-transparent rounded-xl text-[11px] font-black uppercase tracking-wider outline-none cursor-pointer hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
          >
            <option value="all">Année complète</option>
            <option value="1">T1 · Jan-Mar</option>
            <option value="2">T2 · Avr-Juin</option>
            <option value="3">T3 · Juil-Sept</option>
            <option value="4">T4 · Oct-Déc</option>
          </select>
          <div className="w-px h-8 bg-neutral-100 dark:bg-white/10 self-center" />
          <select 
            value={selectedYear} 
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-4 py-2 bg-transparent rounded-xl text-[11px] font-black uppercase tracking-wider outline-none cursor-pointer hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
          >
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2027">2027</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          value={equipments.length} 
          label="Parc Total" 
          icon={<Monitor size={22} />}
          pillText={`${equipments.filter(x => x.stat === 'Actif').length} en ligne`}
          pillVariant="info"
          color="green"
        />
        <KPICard 
          value={stats.realized} 
          label="Réalisées" 
          icon={<CheckCircle size={22} />}
          pillText={`Taux ${stats.rate}%`}
          pillVariant="success"
          color="green"
        />
        <KPICard 
          value={stats.planned} 
          label="À venir" 
          icon={<Clock size={22} />}
          pillText={`${stats.total} total`}
          pillVariant="warning"
          color="orange"
        />
        <KPICard 
          value={stats.notRealized} 
          label="Retards" 
          icon={<XCircle size={22} />}
          pillText={stats.notRealized > 0 ? 'Urgent' : 'Zéro'}
          pillVariant={stats.notRealized > 0 ? 'danger' : 'success'}
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {typeStats.map((t, idx) => (
          <Card key={idx} className="p-5 group hover:border-primary/30 relative overflow-hidden">
            <div className="absolute -right-2 -bottom-2 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity transform group-hover:scale-125">
              {typeIcons[t.type]}
            </div>
            <div className="mb-4 transform group-hover:scale-110 transition-transform origin-left text-primary">{typeIcons[t.type]}</div>
            <div className="text-2xl font-black text-neutral-900 dark:text-white tracking-tighter">{t.count}</div>
            <div className="text-[9px] font-black text-text-muted dark:text-white/40 uppercase tracking-[2px] mb-3">{t.type}</div>
            <Badge variant={t.rate >= 70 ? 'success' : t.rate >= 40 ? 'warning' : 'danger'}>
              {t.intCount > 0 ? `${t.rate}%` : '0/an'}
            </Badge>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Maintenances par mois" className="lg:col-span-2">
          <div className="h-64 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#718096' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#718096' }} />
                <Tooltip 
                  cursor={{ fill: '#F7FAFC' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="planifiée" stackId="a" fill="#F59E0B" radius={[0, 0, 0, 0]} />
                <Bar dataKey="non réalisée" stackId="a" fill="#E30613" radius={[0, 0, 0, 0]} />
                <Bar dataKey="réalisée" stackId="a" fill="#008037" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Statut global" subtitle={`${stats.total} interventions`}>
          <div className="h-64 w-full flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {donutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2 w-full px-4">
              {donutData.map((d, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: d.color }} />
                    <span className="text-[11px] font-medium text-text-muted">{d.name}</span>
                  </div>
                  <span className="text-sm font-black text-primary">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
