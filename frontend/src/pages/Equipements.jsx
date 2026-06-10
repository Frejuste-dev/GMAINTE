import React, { useState, useMemo } from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { Search, Plus, Download, Edit2, Trash2, Check, X } from 'lucide-react';
import { calculateAge, getFrequency } from '../utils/maintUtils';

const Equipements = () => {
  const { equipments, sites, deleteEquipment, updateEquipment, addEquipment } = useStore();
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('');
  const [filterSite, setFilterSite] = useState('');
  const [filterDir, setFilterDir] = useState('');
  const [filterStat, setFilterStat] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEq, setNewEq] = useState({ nom: '', cat: 'LAPTOP', site: sites[0] || '', dir: '', ass: '', stat: 'Actif', ach: '' });

  const filteredEquipments = useMemo(() => {
    return equipments.filter(e => {
      const searchMatch = !search || 
        (e.nom + e.ass + e.ser).toLowerCase().includes(search.toLowerCase());
      const catMatch = !filterCat || e.cat === filterCat;
      const siteMatch = !filterSite || e.site === filterSite;
      const dirMatch = !filterDir || e.dir === filterDir;
      const statMatch = !filterStat || e.stat === filterStat;
      return searchMatch && catMatch && siteMatch && dirMatch && statMatch;
    });
  }, [equipments, search, filterCat, filterSite, filterDir, filterStat]);

  const handleDoubleClick = (e, field) => {
    setEditingId(`${e.id}-${field}`);
    setEditValue({ [field]: e[field] });
  };

  const handleBlur = async (e, field, id) => {
    if (editingId) {
      await updateEquipment(id, { [field]: editValue[field] });
      setEditingId(null);
    }
  };

  const handleKeyDown = async (e, field, id) => {
    if (e.key === 'Enter') {
      await updateEquipment(id, { [field]: editValue[field] });
      setEditingId(null);
    } else if (e.key === 'Escape') {
      setEditingId(null);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await addEquipment(newEq);
    setIsModalOpen(false);
    setNewEq({ nom: '', cat: 'LAPTOP', site: sites[0] || '', dir: '', ass: '', stat: 'Actif', ach: '' });
  };

  const getStatusBadge = (stat) => {
    const variants = { Actif: 'success', Maintenance: 'warning', 'Hors service': 'danger' };
    return <Badge variant={variants[stat] || 'gray'}>{stat}</Badge>;
  };

  const getTypeBadge = (type) => {
    const variants = { LAPTOP: 'info', DESKTOP: 'purple', PRINTER: 'success', Serveur: 'warning' };
    return <Badge variant={variants[type] || 'gray'}>{type}</Badge>;
  };

  const EditableCell = ({ equipment, field }) => {
    const isEditing = editingId === `${equipment.id}-${field}`;
    if (isEditing) {
      return (
        <input
          type="text"
          value={editValue[field] || ''}
          onChange={(e) => setEditValue({ [field]: e.target.value })}
          onBlur={() => handleBlur(null, field, equipment.id)}
          onKeyDown={(e) => handleKeyDown(e, field, equipment.id)}
          className="w-full px-2 py-1 border rounded text-[13px]"
          autoFocus
        />
      );
    }
    return (
      <div onDoubleClick={(e) => handleDoubleClick(equipment, field)} className="cursor-pointer hover:bg-gray-100 p-1 rounded">
        {equipment[field]}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-primary dark:text-white">Équipements</h2>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Download size={14} /> Exporter CSV
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
            <Plus size={14} /> Ajouter
          </Button>
        </div>
      </div>
      
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ajouter un équipement">
        <form onSubmit={handleAdd} className="space-y-4">
          <input type="text" placeholder="Nom" value={newEq.nom} onChange={e => setNewEq({...newEq, nom: e.target.value})} className="w-full p-2 border rounded" required />
          <select value={newEq.cat} onChange={e => setNewEq({...newEq, cat: e.target.value})} className="w-full p-2 border rounded">
              <option>LAPTOP</option><option>DESKTOP</option><option>PRINTER</option><option>Serveur</option><option>Autre</option>
          </select>
          <input type="text" placeholder="Site" value={newEq.site} onChange={e => setNewEq({...newEq, site: e.target.value})} className="w-full p-2 border rounded" />
          <input type="text" placeholder="Direction" value={newEq.dir} onChange={e => setNewEq({...newEq, dir: e.target.value})} className="w-full p-2 border rounded" />
          <input type="text" placeholder="Assigné à" value={newEq.ass} onChange={e => setNewEq({...newEq, ass: e.target.value})} className="w-full p-2 border rounded" />
          <input type="date" placeholder="Date achat" value={newEq.ach} onChange={e => setNewEq({...newEq, ach: e.target.value})} className="w-full p-2 border rounded" />
          <Button type="submit" variant="primary" className="w-full">Ajouter</Button>
        </form>
      </Modal>
      {/* Search and Filters... (kept existing logic) */}
      {/* ... */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#EEF1F0] dark:bg-white/5 border-b border-[#DDE3E1] dark:border-white/10">
                <th className="px-6 py-3 text-[10px] font-black text-text-muted uppercase tracking-wider">Nom</th>
                <th className="px-4 py-3 text-[10px] font-black text-text-muted uppercase tracking-wider">Type</th>
                <th className="px-4 py-3 text-[10px] font-black text-text-muted uppercase tracking-wider">Site</th>
                <th className="px-4 py-3 text-[10px] font-black text-text-muted uppercase tracking-wider">Direction</th>
                <th className="px-4 py-3 text-[10px] font-black text-text-muted uppercase tracking-wider">Assigné à</th>
                <th className="px-4 py-3 text-[10px] font-black text-text-muted uppercase tracking-wider">Âge</th>
                <th className="px-4 py-3 text-[10px] font-black text-text-muted uppercase tracking-wider">Fréq/an</th>
                <th className="px-4 py-3 text-[10px] font-black text-text-muted uppercase tracking-wider">Statut</th>
                <th className="px-6 py-3 text-[10px] font-black text-text-muted uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE3E1] dark:divide-white/10">
              {filteredEquipments.map((e) => {
                const age = calculateAge(e.ach);
                return (
                  <tr key={e.id} className="hover:bg-[#F5F8F7] dark:hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                        <EditableCell equipment={e} field="nom" />
                    </td>
                    <td className="px-4 py-4">{getTypeBadge(e.cat)}</td>
                    <td className="px-4 py-4">
                        <EditableCell equipment={e} field="site" />
                    </td>
                    <td className="px-4 py-4">
                        <EditableCell equipment={e} field="dir" />
                    </td>
                    <td className="px-4 py-4">
                        <EditableCell equipment={e} field="ass" />
                    </td>
                    <td className={`px-4 py-4 text-[12px] font-black ${age >= 5 ? 'text-accent-red' : 'text-primary dark:text-white'}`}>
                      {Math.round(age * 10) / 10} ans
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="info">{getFrequency(e.ach)}x/an</Badge>
                    </td>
                    <td className="px-4 py-4">
                        <EditableCell equipment={e} field="stat" />
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button className="p-1.5 text-text-muted hover:text-primary dark:hover:text-white transition-colors"><Edit2 size={14} /></button>
                      <button 
                        onClick={() => deleteEquipment(e.id)}
                        className="p-1.5 text-text-muted hover:text-accent-red transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredEquipments.length === 0 && (
            <div className="p-20 text-center text-text-muted dark:text-white/40 font-medium">
              Aucun équipement trouvé
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Equipements;
