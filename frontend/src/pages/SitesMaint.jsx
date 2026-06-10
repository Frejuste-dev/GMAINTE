import React, { useState } from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import KPICard from '../components/ui/KPICard';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { MapPin, Calendar, CheckCircle, Clock, Plus, Download, Trash2 } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const SitesMaint = () => {
  const { siteMaintenances, sites, addSiteMaintenance, updateSiteMaintenance, deleteSiteMaintenance } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState({});
  const [newSM, setNewSM] = useState({ site: sites[0] || '', tp: 'Générale', dt: new Date().toISOString().split('T')[0], tech: '', stat: 'Planifiée' });

  const stats = {
    total: siteMaintenances.length,
    realized: siteMaintenances.filter(x => x.stat === 'Réalisée').length,
    planned: siteMaintenances.filter(x => x.stat === 'Planifiée').length,
  };

  const handleDoubleClick = (x, field) => {
    setEditingId(`${x.id}-${field}`);
    setEditValue({ [field]: x[field] });
  };

  const handleBlur = async (field, id) => {
    if (editingId) {
      await updateSiteMaintenance(id, { ...siteMaintenances.find(i=>i.id===id), [field]: editValue[field] });
      setEditingId(null);
    }
  };

  const handleKeyDown = async (e, field, id) => {
    if (e.key === 'Enter') {
      await updateSiteMaintenance(id, { ...siteMaintenances.find(i=>i.id===id), [field]: editValue[field] });
      setEditingId(null);
    } else if (e.key === 'Escape') {
      setEditingId(null);
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    addSiteMaintenance(newSM);
    setIsModalOpen(false);
    setNewSM({ site: sites[0] || '', tp: 'Générale', dt: new Date().toISOString().split('T')[0], tech: '', stat: 'Planifiée' });
  };

  const getStatusBadge = (stat) => {
    const variants = { 'Réalisée': 'success', 'Planifiée': 'info', 'En cours': 'purple', 'Non réalisée': 'danger' };
    return <Badge variant={variants[stat] || 'gray'}>{stat}</Badge>;
  };

  const EditableCell = ({ item, field }) => {
    const isEditing = editingId === `${item.id}-${field}`;
    if (isEditing) {
      return (
        <input
          type="text"
          value={editValue[field] || ''}
          onChange={(e) => setEditValue({ [field]: e.target.value })}
          onBlur={() => handleBlur(field, item.id)}
          onKeyDown={(e) => handleKeyDown(e, field, item.id)}
          className="w-full px-2 py-1 border rounded text-[13px]"
          autoFocus
        />
      );
    }
    return (
      <div onDoubleClick={() => handleDoubleClick(item, field)} className="cursor-pointer hover:bg-gray-100 p-1 rounded">
        {item[field]}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-primary dark:text-white">Maintenance des Sites</h2>
          <p className="text-[12px] text-text-muted dark:text-white/40 mt-1">Planification semestrielle de l'infrastructure</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Download size={14} /> Exporter CSV
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
            <Plus size={14} /> Planifier maintenance
          </Button>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Planifier une maintenance">
        <form onSubmit={handleAdd} className="space-y-4">
          <select value={newSM.site} onChange={e => setNewSM({...newSM, site: e.target.value})} className="w-full p-2 border rounded" required>
            {sites.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <input type="text" placeholder="Technicien" value={newSM.tech} onChange={e => setNewSM({...newSM, tech: e.target.value})} className="w-full p-2 border rounded" />
          <input type="date" value={newSM.dt} onChange={e => setNewSM({...newSM, dt: e.target.value})} className="w-full p-2 border rounded" />
          <Button type="submit" variant="primary" className="w-full">Planifier</Button>
        </form>
      </Modal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard value={sites.length} label="Sites" icon={<MapPin size={18} />} color="blue" />
        <KPICard value={stats.total} label="Maintenances prévues" icon={<Calendar size={18} />} color="orange" />
        <KPICard value={stats.realized} label="Réalisées" icon={<CheckCircle size={18} />} color="green" />
        <KPICard value={stats.planned} label="En attente" icon={<Clock size={18} />} color="red" />
      </div>

      <Card title="Liste des maintenances" className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#EEF1F0] dark:bg-white/5 border-b border-[#DDE3E1] dark:border-white/10 text-[9px] font-black text-text-muted uppercase tracking-widest">
                <th className="px-6 py-4">Site</th>
                <th className="px-4 py-4">Type</th>
                <th className="px-4 py-4">Date planifiée</th>
                <th className="px-4 py-4">Responsable</th>
                <th className="px-4 py-4">Statut</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE3E1] dark:divide-white/10">
              {siteMaintenances.map((x) => (
                <tr key={x.id} className="hover:bg-[#F5F8F7] dark:hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-[12px] font-black text-primary dark:text-white"><EditableCell item={x} field="site" /></td>
                  <td className="px-4 py-4 text-[11px] font-medium text-text-muted"><EditableCell item={x} field="tp" /></td>
                  <td className="px-4 py-4 text-[11px] font-bold text-primary dark:text-white">{format(parseISO(x.dt), 'dd/MM/yyyy')}</td>
                  <td className="px-4 py-4 text-[11px] text-text-muted font-medium"><EditableCell item={x} field="tech" /></td>
                  <td className="px-4 py-4"><EditableCell item={x} field="stat" /></td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="secondary" size="sm" onClick={() => deleteSiteMaintenance(x.id)} className="px-2 py-1 h-auto text-accent-red">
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

export default SitesMaint;
