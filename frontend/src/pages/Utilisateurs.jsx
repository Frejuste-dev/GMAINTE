import React, { useState } from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { UserPlus, Download, Lock, Unlock, Edit2, Trash2 } from 'lucide-react';

const Utilisateurs = () => {
  const { users, currentUser, addUser, updateUser, deleteUser } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({ nom: '', email: '', role: 'Utilisateur', pass: 'admin123', actif: true });

  const handleAdd = async (e) => {
    e.preventDefault();
    await addUser(newUser);
    setIsModalOpen(false);
    setNewUser({ nom: '', email: '', role: 'Utilisateur', pass: 'admin123', actif: true });
  };

  const toggleActive = async (u) => {
    await updateUser(u.id, { ...u, actif: !u.actif });
  };

  const getRoleBadge = (role) => {
    const variants = { 'Super Admin': 'danger', 'Admin': 'info', 'Technicien': 'success', 'Utilisateur': 'gray' };
    return <Badge variant={variants[role] || 'gray'}>{role}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-primary dark:text-white">Utilisateurs</h2>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Download size={14} /> Exporter CSV
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
            <UserPlus size={14} /> Ajouter
          </Button>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ajouter un utilisateur">
        <form onSubmit={handleAdd} className="space-y-4">
          <input type="text" placeholder="Nom" value={newUser.nom} onChange={e => setNewUser({...newUser, nom: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="email" placeholder="Email" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} className="w-full p-2 border rounded" required />
          <select value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})} className="w-full p-2 border rounded">
              <option>Utilisateur</option><option>Technicien</option><option>Admin</option><option>Super Admin</option>
          </select>
          <Button type="submit" variant="primary" className="w-full">Ajouter</Button>
        </form>
      </Modal>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#EEF1F0] dark:bg-white/5 border-b border-[#DDE3E1] dark:border-white/10 text-[10px] font-black text-text-muted uppercase tracking-wider">
                <th className="px-6 py-4">Nom / Email</th>
                <th className="px-4 py-4">Rôle</th>
                <th className="px-4 py-4">Direction / Service</th>
                <th className="px-4 py-4">Statut</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE3E1] dark:divide-white/10">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-[#F5F8F7] dark:hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-[13px] font-bold text-primary dark:text-white">{u.nom}</div>
                    <div className="text-[11px] text-text-muted dark:text-white/40">{u.email}</div>
                  </td>
                  <td className="px-4 py-4">{getRoleBadge(u.role)}</td>
                  <td className="px-4 py-4">
                    <div className="text-[12px] font-bold text-primary dark:text-white">{u.direction || '—'}</div>
                    <div className="text-[10px] font-medium text-text-muted uppercase">{u.service || '—'}</div>
                  </td>
                  <td className="px-4 py-4">
                    <Badge variant={u.actif ? 'success' : 'danger'}>{u.actif ? 'Actif' : 'Inactif'}</Badge>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {u.id !== currentUser?.id && (
                      <Button variant="secondary" size="sm" className="px-2 py-1 h-auto" onClick={() => toggleActive(u)}>
                        {u.actif ? <Lock size={14} /> : <Unlock size={14} />}
                      </Button>
                    )}
                    <Button variant="secondary" size="sm" onClick={() => deleteUser(u.id)} className="px-2 py-1 h-auto text-accent-red">
                      <Trash2 size={14} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Utilisateurs;
