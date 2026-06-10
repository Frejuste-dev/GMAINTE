import React from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Bell, Check, AlertCircle, Info, AlertTriangle } from 'lucide-react';

const Notifications = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useStore();

  const getIcon = (type) => {
    switch (type) {
      case 'unread': return <Info size={18} className="text-[#3B82F6]" />;
      case 'urgent': return <AlertCircle size={18} className="text-[#EF4444]" />;
      case 'warning': return <AlertTriangle size={18} className="text-[#F59E0B]" />;
      default: return <Bell size={18} className="text-text-muted" />;
    }
  };

  const getBgColor = (type) => {
    switch (type) {
      case 'unread': return 'bg-[#EFF6FF] border-[#BFDBFE]';
      case 'urgent': return 'bg-[#FFF5F5] border-[#FCA5A5]';
      case 'warning': return 'bg-[#FFFBEB] border-[#FCD34D]';
      default: return 'bg-white dark:bg-white/5 border-[#DDE3E1] dark:border-white/10';
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-primary dark:text-white">Notifications</h2>
        <Button variant="secondary" size="sm" onClick={markAllNotificationsRead}>
          <Check size={14} /> Tout marquer comme lu
        </Button>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div 
            key={n.id} 
            onClick={() => markNotificationRead(n.id)}
            className={`p-4 rounded-xl border-2 transition-all cursor-pointer hover:shadow-md ${getBgColor(n.type)}`}
          >
            <div className="flex gap-4">
              <div className="mt-1">{getIcon(n.type)}</div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-sm font-black text-primary dark:text-white leading-tight">{n.tit}</h3>
                  <span className="text-[10px] font-bold text-text-muted uppercase">{n.dt}</span>
                </div>
                <p className="text-xs text-text-muted dark:text-white/60 mt-1 leading-relaxed">
                  {n.body}
                </p>
              </div>
            </div>
          </div>
        ))}
        {notifications.length === 0 && (
          <div className="p-20 text-center text-text-muted font-medium">
            Aucune notification
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
