import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { api } from '../utils/api';
import { SM_DEF, NOTIF_DEF } from '../data/defaultData';
import toast from 'react-hot-toast';

const useStore = create(
  persist(
    (set, get) => ({
      sites: [],
      users: [],
      equipments: [],
      interventions: [],
      siteMaintenances: SM_DEF,
      notifications: NOTIF_DEF,
      currentUser: null,
      theme: 'light',

      // Data Initialization
      fetchData: async () => {
        try {
          const [sites, users, equipments, interventions] = await Promise.all([
            api.getSites(),
            api.getUsers(),
            api.getEquipments(),
            api.getInterventions()
          ]);
          set({ 
            sites: sites.map(s => s.nom), 
            users, 
            equipments, 
            interventions 
          });
        } catch (error) {
          toast.error("Échec de chargement des données");
        }
      },

      // Auth Actions
      login: async (username, password) => {
        try {
          const data = await api.login(username, password);
          if (data && data.user) {
            localStorage.setItem('token', data.token);
            set({ currentUser: data.user });
            toast.success("Connexion réussie");
            return true;
          }
          toast.error("Identifiants invalides");
        } catch (error) {
          toast.error("Erreur lors de la connexion");
        }
        return false;
      },
      logout: () => {
        localStorage.removeItem('token');
        set({ currentUser: null });
        toast.success("Déconnexion");
      },

      // Theme Actions
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setTheme: (theme) => set({ theme }),

      // Equipment Actions
      addEquipment: async (eq) => {
        try {
          const newEq = await api.addEquipment(eq);
          set((state) => ({ equipments: [...state.equipments, newEq] }));
          toast.success("Équipement ajouté");
        } catch(e) { toast.error("Erreur ajout"); }
      },
      updateEquipment: async (id, eq) => {
        try {
          const updatedEq = await api.updateEquipment(id, eq);
          set((state) => ({ equipments: state.equipments.map(e => e.id === id ? updatedEq : e) }));
          toast.success("Équipement mis à jour");
        } catch(e) { toast.error("Erreur mise à jour"); }
      },
      deleteEquipment: async (id) => {
        try {
          await api.deleteEquipment(id);
          set((state) => ({ equipments: state.equipments.filter(e => e.id !== id) }));
          toast.success("Équipement supprimé");
        } catch(e) { toast.error("Erreur suppression"); }
      },

      // Intervention Actions
      addIntervention: async (int) => {
        try {
          const newInt = await api.addIntervention(int);
          set((state) => ({ interventions: [...state.interventions, newInt] }));
          toast.success("Intervention ajoutée");
        } catch(e) { toast.error("Erreur ajout"); }
      },
      updateIntervention: async (id, int) => {
        set((state) => ({ interventions: state.interventions.map(i => i.id === id ? { ...int, id } : i) }));
        toast.success("Intervention mise à jour");
      },
      deleteIntervention: async (id) => {
        set((state) => ({ interventions: state.interventions.filter(i => i.id !== id) }));
        toast.success("Intervention supprimée");
      },

      // User Actions
      addUser: async (user) => {
        try {
          const newUser = await api.addUser(user);
          set((state) => ({ users: [...state.users, newUser] }));
          toast.success("Utilisateur ajouté");
        } catch(e) { toast.error("Erreur ajout"); }
      },
      updateUser: async (id, user) => {
        try {
          const updatedUser = await api.updateUser(id, user);
          set((state) => ({ users: state.users.map(u => u.id === id ? updatedUser : u) }));
          toast.success("Utilisateur mis à jour");
        } catch(e) { toast.error("Erreur mise à jour"); }
      },
      deleteUser: async (id) => {
        try {
          await api.deleteUser(id);
          set((state) => ({ users: state.users.filter(u => u.id !== id) }));
          toast.success("Utilisateur supprimé");
        } catch(e) { toast.error("Erreur suppression"); }
      },

      // Site Maintenance Actions
      addSiteMaintenance: (sm) => set((state) => ({ siteMaintenances: [...state.siteMaintenances, { ...sm, id: Date.now() }] })),
      updateSiteMaintenance: (id, sm) => set((state) => ({
        siteMaintenances: state.siteMaintenances.map(s => s.id === id ? { ...sm, id } : s)
      })),
      deleteSiteMaintenance: (id) => set((state) => ({
        siteMaintenances: state.siteMaintenances.filter(s => s.id !== id)
      })),

      // Site Actions
      addSite: (site) => set((state) => ({ sites: [...state.sites, site] })),
      deleteSite: (site) => set((state) => ({ sites: state.sites.filter(s => s !== site) })),

      // Notification Actions
      markNotificationRead: (id) => set((state) => ({
        notifications: state.notifications.map(n => n.id === id ? { ...n, type: '' } : n)
      })),
      markAllNotificationsRead: () => set((state) => ({
        notifications: state.notifications.map(n => ({ ...n, type: '' }))
      })),
    }),
    {
      name: 'gmaint-storage',
      partialize: (state) => ({ currentUser: state.currentUser, theme: state.theme }),
    }
  )
);

export default useStore;
