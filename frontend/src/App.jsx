import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import useStore from './store/useStore';

// Layout
import AppShell from './components/layout/AppShell';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Repertoire from './pages/Repertoire';
import Equipements from './pages/Equipements';
import Interventions from './pages/Interventions';
import SitesMaint from './pages/SitesMaint';
import Calendrier from './pages/Calendrier';
import Historique from './pages/Historique';
import Notifications from './pages/Notifications';
import Utilisateurs from './pages/Utilisateurs';
import Importer from './pages/Importer';
import Rapports from './pages/Rapports';
import Parametres from './pages/Parametres';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const currentUser = useStore((state) => state.currentUser);
  if (!currentUser) return <Navigate to="/login" replace />;
  return <AppShell>{children}</AppShell>;
};

function App() {
  const theme = useStore((state) => state.theme);
  const fetchData = useStore((state) => state.fetchData);
  const currentUser = useStore((state) => state.currentUser);

  React.useEffect(() => {
    if (localStorage.getItem('token')) {
      fetchData();
    }
  }, [fetchData]);

  return (
    <div className={theme}>
      <Router>
        <Routes>
          <Route path="/login" element={currentUser ? <Navigate to="/dashboard" replace /> : <Login />} />
          
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/repertoire" element={<ProtectedRoute><Repertoire /></ProtectedRoute>} />
          <Route path="/equipements" element={<ProtectedRoute><Equipements /></ProtectedRoute>} />
          <Route path="/interventions" element={<ProtectedRoute><Interventions /></ProtectedRoute>} />
          <Route path="/sites-maint" element={<ProtectedRoute><SitesMaint /></ProtectedRoute>} />
          <Route path="/calendrier" element={<ProtectedRoute><Calendrier /></ProtectedRoute>} />
          <Route path="/historique" element={<ProtectedRoute><Historique /></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
          <Route path="/utilisateurs" element={<ProtectedRoute><Utilisateurs /></ProtectedRoute>} />
          <Route path="/importer" element={<ProtectedRoute><Importer /></ProtectedRoute>} />
          <Route path="/rapports" element={<ProtectedRoute><Rapports /></ProtectedRoute>} />
          <Route path="/parametres" element={<ProtectedRoute><Parametres /></ProtectedRoute>} />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
