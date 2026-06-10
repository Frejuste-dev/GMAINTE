import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useLocation } from 'react-router-dom';

const AppShell = ({ children }) => {
  const location = useLocation();
  
  // Mapping paths to titles
  const titles = {
    '/dashboard': 'Tableau de bord',
    '/repertoire': 'Répertoire des équipements',
    '/equipements': 'Équipements',
    '/interventions': 'Interventions',
    '/sites-maint': 'Maintenance des Sites',
    '/calendrier': 'Calendrier',
    '/historique': 'Historique',
    '/notifications': 'Notifications',
    '/utilisateurs': 'Utilisateurs',
    '/importer': 'Importer données',
    '/rapports': 'Rapports',
    '/parametres': 'Paramètres',
  };

  const title = titles[location.pathname] || 'GMAINT';

  return (
    <div className="min-h-screen bg-[#F3F6F5] dark:bg-[#0A1211] transition-colors selection:bg-primary selection:text-white">
      <Sidebar />
      <div className="ml-64 flex flex-col min-h-screen">
        <Topbar title={title} />
        <main className="p-8 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppShell;
