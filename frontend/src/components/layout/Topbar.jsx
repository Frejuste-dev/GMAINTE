import React from 'react';
import useStore from '../../store/useStore';
import { Moon, Sun, Bell } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const Topbar = ({ title }) => {
  const { theme, toggleTheme, notifications } = useStore();
  const unreadCount = notifications.filter(n => ['unread', 'urgent', 'warning'].includes(n.type)).length;

  return (
    <header className="h-20 bg-white/70 dark:bg-[#0A1211]/70 backdrop-blur-xl border-b border-[#DDE3E1] dark:border-white/5 px-8 flex items-center justify-between sticky top-0 z-40 transition-all">
      <div className="flex flex-col">
        <h1 className="text-lg font-black text-secondary dark:text-white uppercase tracking-tighter leading-none">{title}</h1>
        <div className="flex items-center gap-2 mt-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] text-text-muted dark:text-white/40 font-black uppercase tracking-[1.5px]">
            {format(new Date(), 'EEEE d MMMM yyyy', { locale: fr })}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex bg-[#F3F6F5] dark:bg-white/5 p-1 rounded-xl border border-[#DDE3E1] dark:border-white/10">
          <button 
            onClick={toggleTheme}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${theme === 'light' ? 'bg-white shadow-sm text-primary' : 'text-white/40 hover:text-white'}`}
          >
            <Sun size={16} />
          </button>
          <button 
            onClick={toggleTheme}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${theme === 'dark' ? 'bg-white/10 shadow-sm text-white' : 'text-text-muted hover:text-primary'}`}
          >
            <Moon size={16} />
          </button>
        </div>
        
        <button className="w-11 h-11 rounded-xl bg-white dark:bg-white/5 border border-[#DDE3E1] dark:border-white/10 flex items-center justify-center text-secondary dark:text-white hover:border-primary/30 transition-all relative group shadow-sm">
          <Bell size={20} className="group-hover:rotate-12 transition-transform" />
          {unreadCount > 0 && (
            <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-accent-red rounded-full border-2 border-white dark:border-[#0A1211] shadow-sm" />
          )}
        </button>
      </div>
    </header>
  );
};

export default Topbar;
