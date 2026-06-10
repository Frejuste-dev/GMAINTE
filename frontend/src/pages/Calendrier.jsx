import React, { useState, useMemo } from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  parseISO 
} from 'date-fns';
import { fr } from 'date-fns/locale';

const Calendrier = () => {
  const { interventions, siteMaintenances, equipments } = useStore();
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 4)); // Default to May 2026 for demo

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const today = () => setCurrentMonth(new Date());

  const getEventsForDay = (day) => {
    const ints = interventions.filter(x => isSameDay(parseISO(x.dt), day));
    const sm = siteMaintenances.filter(x => isSameDay(parseISO(x.dt), day));
    return { ints, sm };
  };

  const getStatusColor = (stat) => {
    if (stat === 'Réalisée') return 'bg-[#D1FAE5] text-[#065F46]';
    if (stat === 'Non réalisée') return 'bg-[#FEE2E2] text-[#991B1B]';
    return 'bg-[#DBEAFE] text-[#1D4ED8]';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-primary dark:text-white">Calendrier</h2>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={prevMonth}><ChevronLeft size={16} /></Button>
          <Button variant="secondary" size="sm" onClick={today}>Aujourd'hui</Button>
          <Button variant="secondary" size="sm" onClick={nextMonth}><ChevronRight size={16} /></Button>
        </div>
      </div>

      <Card className="p-0 overflow-hidden shadow-xl border-none">
        <div className="p-4 bg-white dark:bg-white/5 border-b border-[#DDE3E1] dark:border-white/10 flex justify-between items-center">
          <h3 className="text-lg font-black text-primary dark:text-white capitalize">
            {format(currentMonth, 'MMMM yyyy', { locale: fr })}
          </h3>
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-text-muted">
              <span className="w-2 h-2 rounded-sm bg-[#DBEAFE]" /> Planifiée
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-text-muted">
              <span className="w-2 h-2 rounded-sm bg-[#D1FAE5]" /> Réalisée
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-text-muted">
              <span className="w-2 h-2 rounded-sm bg-[#FEE2E2]" /> Non réalisée
            </div>
          </div>
        </div>

        <div className="grid grid-cols-7 bg-[#EEF1F0] dark:bg-white/5 border-b border-[#DDE3E1] dark:border-white/10">
          {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(d => (
            <div key={d} className="py-2 text-center text-[10px] font-black text-text-muted uppercase tracking-widest">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 border-l border-t border-[#DDE3E1] dark:border-white/10">
          {days.map((day, idx) => {
            const { ints, sm } = getEventsForDay(day);
            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isToday = isSameDay(day, new Date());
            
            return (
              <div 
                key={idx} 
                className={`min-h-[100px] p-2 border-r border-b border-[#DDE3E1] dark:border-white/10 transition-colors hover:bg-[#F5F8F7] dark:hover:bg-white/5 ${!isCurrentMonth ? 'opacity-30' : ''}`}
              >
                <div className={`text-[11px] font-bold mb-1.5 flex items-center justify-center w-6 h-6 rounded-full ${isToday ? 'bg-primary text-white' : 'text-primary dark:text-white'}`}>
                  {format(day, 'd')}
                </div>
                <div className="space-y-1">
                  {ints.slice(0, 3).map(x => {
                    const eq = equipments.find(e => e.id === x.eqId);
                    return (
                      <div key={x.id} className={`text-[9px] px-1.5 py-0.5 rounded font-bold truncate ${getStatusColor(x.stat)}`}>
                        {x.hs} {eq?.nom || '?'}
                      </div>
                    );
                  })}
                  {sm.map(x => (
                    <div key={x.id} className="text-[9px] px-1.5 py-0.5 rounded font-bold truncate bg-[#EDE9FE] text-[#5B21B6]">
                      {x.site.substring(0, 8)}
                    </div>
                  ))}
                  {ints.length > 3 && (
                    <div className="text-[9px] text-text-muted font-bold pl-1">+{ints.length - 3} autres</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default Calendrier;
