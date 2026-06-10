import React from 'react';
import useStore from '../../store/useStore';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Database, HardDrive, Wrench, Map, Calendar, History, Bell, Users, FileBarChart, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  const { currentUser, logout, notifications } = useStore();
  const unreadCount = notifications.filter(n => ['unread', 'urgent', 'warning'].includes(n.type)).length;

  const menuGroups = [
    {
      title: 'Principal',
      items: [
        { label: 'Tableau de bord', icon: <LayoutDashboard size={18} />, path: '/dashboard' },
      ]
    },
    {
      title: 'Parc',
      items: [
        { label: 'Répertoire', icon: <Database size={18} />, path: '/repertoire' },
        { label: 'Équipements', icon: <HardDrive size={18} />, path: '/equipements' },
      ]
    },
    {
      title: 'Maintenance',
      items: [
        { label: 'Interventions', icon: <Wrench size={18} />, path: '/interventions' },
        { label: 'Maintenance Sites', icon: <Map size={18} />, path: '/sites-maint' },
        { label: 'Calendrier', icon: <Calendar size={18} />, path: '/calendrier' },
        { label: 'Historique', icon: <History size={18} />, path: '/historique' },
      ]
    },
    {
      title: 'Gestion',
      items: [
        { label: 'Notifications', icon: <Bell size={18} />, path: '/notifications', badge: unreadCount },
        { label: 'Utilisateurs', icon: <Users size={18} />, path: '/utilisateurs', adminOnly: true },
        { label: 'Rapports', icon: <FileBarChart size={18} />, path: '/rapports' },
      ]
    },
    {
      title: 'Système',
      items: [
        { label: 'Paramètres', icon: <Settings size={18} />, path: '/parametres' },
      ]
    }
  ];

  const isAdmin = currentUser?.role === 'Admin' || currentUser?.role === 'Super Admin';

  return (
    <aside className="w-64 bg-primary text-white h-screen fixed left-0 top-0 overflow-y-auto flex flex-col z-50 border-r border-primary-dark shadow-2xl">
      <div className="p-6 border-b border-white/10 relative overflow-hidden group">
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 bg-white p-1 rounded-xl shadow-lg transform group-hover:scale-110 transition-transform duration-300">
            <img src="/logo.png" alt="SIBM Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="font-black text-xl tracking-tighter">GMAINT</span>
            <div className="text-[9px] text-white/60 font-black uppercase tracking-[2px] leading-none mt-0.5">DSI SIBM</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {menuGroups.map((group, idx) => (
          <div key={idx} className="mb-6">
            <div className="px-4 py-2 text-[9px] font-black uppercase tracking-[2.5px] text-white/30 mb-1">
              {group.title}
            </div>
            {group.items.map((item, i) => {
              if (item.adminOnly && !isAdmin) return null;
              return (
                <NavLink
                  key={i}
                  to={item.path}
                  className={({ isActive }) => 
                    `flex items-center justify-between px-4 py-2.5 rounded-xl text-[13px] transition-all duration-300 group ${
                      isActive ? 'bg-white text-primary font-black shadow-lg' : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-3">
                        <span className="transition-transform group-hover:scale-110 duration-300">{item.icon}</span>
                        {item.label}
                      </div>
                      {item.badge > 0 && (
                        <span className={`px-2 py-0.5 rounded-full font-black text-[10px] shadow-lg border ${
                          isActive ? 'bg-accent-red text-white border-white/20' : 'bg-white text-primary border-primary/20'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="p-4 m-3 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center font-black text-sm text-primary shadow-xl">
            {currentUser?.nom?.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)}
          </div>
          <div className="overflow-hidden">
            <div className="text-[13px] font-black truncate text-white">{currentUser?.nom}</div>
            <div className="text-[10px] text-white/60 font-black uppercase tracking-[1.5px]">{currentUser?.role}</div>
          </div>
        </div>
        <button 
          onClick={logout}
          className="w-full py-2.5 bg-white/10 hover:bg-accent-red text-white border border-white/10 hover:border-accent-red rounded-xl text-[11px] font-black transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-widest shadow-lg"
        >
          <LogOut size={14} />
          Déconnexion
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
