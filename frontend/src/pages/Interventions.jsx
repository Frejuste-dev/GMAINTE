import React, { useState, useMemo } from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { Search, Plus, Calendar as CalendarIcon, Clock, Trash2, Edit2 } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const Interventions = () => {
  const { interventions, equipments, sites, addIntervention, updateIntervention, deleteIntervention } = useStore();
  const [search, setSearch] = useState('');
  const [filterStat, setFilterStat] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterSite, setFilterSite] = useState('');
  const [filterMonth, setFilterMonth] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState({});
  const [newInt, setNewInt] = useState({ eqId: '', tp: 'Vérification', dt: new Date().toISOString().split('T')[0], hs: '08:00', hf: '09:00', tech: '', stat: 'Planifiée', prio: 'Normale', notes: '' });

  const filteredInts = useMemo(() => {
    return [...interventions]
      .sort((a, b) => new Date(b.dt) - new Date(a.dt))
      .filter(x => {
        const eq = equipments.find(e => e.id === x.eqId);
        const searchMatch = !search || 
          ((eq?.nom || '') + (x.tech || '') + (x.notes || '')).toLowerCase().includes(search.toLowerCase());
        const statMatch = !filterStat || x.stat === filterStat;
        const typeMatch = !filterType || x.tp === filterType;
        const siteMatch = !filterSite || eq?.site === filterSite;
        const monthMatch = !filterMonth || x.dt.startsWith(filterMonth);
        return searchMatch && statMatch && typeMatch && siteMatch && monthMatch;
      });
  }, [interventions, equipments, search, filterStat, filterType, filterSite, filterMonth]);

  const handleDoubleClick = (x, field) => {
    setEditingId(`${x.id}-${field}`);
    setEditValue({ [field]: x[field] });
  };

  const handleBlur = async (field, id) => {
    if (editingId) {
      await updateIntervention(id, { ...interventions.find(i=>i.id===id), [field]: editValue[field] });
      setEditingId(null);
    }
  };

  const handleKeyDown = async (e, field, id) => {
    if (e.key === 'Enter') {
      await updateIntervention(id, { ...interventions.find(i=>i.id===id), [field]: editValue[field] });
      setEditingId(null);
    } else if (e.key === 'Escape') {
      setEditingId(null);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await addIntervention(newInt);
    setIsModalOpen(false);
    setNewInt({ eqId: '', tp: 'Vérification', dt: new Date().toISOString().split('T')[0], hs: '08:00', hf: '09:00', tech: '', stat: 'Planifiée', prio: 'Normale', notes: '' });
  };

  const getStatusBadge = (stat) => {
    const variants = { 'Réalisée': 'success', 'Planifiée': 'info', 'En cours': 'purple', 'Non réalisée': 'danger' };
    return <Badge variant={variants[stat] || 'gray'}>{stat}</Badge>;
  };

  const getPriorityBadge = (prio) => {
    const variants = { 'Urgente': 'danger', 'Haute': 'warning', 'Normale': 'gray' };
    return <Badge variant={variants[prio] || 'gray'}>{prio || 'Normale'}</Badge>;
  };

  const EditableCell = ({ intervention, field }) => {
    const isEditing = editingId === `${intervention.id}-${field}`;
    if (isEditing) {
      return (
        <input
          type="text"
          value={editValue[field] || ''}
          onChange={(e) => setEditValue({ [field]: e.target.value })}
          onBlur={() => handleBlur(field, intervention.id)}
          onKeyDown={(e) => handleKeyDown(e, field, intervention.id)}
          className="w-full px-2 py-1 border rounded text-[13px]"
          autoFocus
        />
      );
    }
    return (
      <div onDoubleClick={() => handleDoubleClick(intervention, field)} className="cursor-pointer hover:bg-gray-100 p-1 rounded">
        {intervention[field]}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-primary dark:text-white">Interventions</h2>
        <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus size={14} /> Nouvelle intervention
        </Button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nouvelle intervention">
        <form onSubmit={handleAdd} className="space-y-4">
          <select value={newInt.eqId} onChange={e => setNewInt({...newInt, eqId: parseInt(e.target.value)})} className="w-full p-2 border rounded" required>
            <option value="">Sélectionner équipement</option>
            {equipments.map(e => <option key={e.id} value={e.id}>{e.nom}</option>)}
          </select>
          <input type="text" placeholder="Technicien" value={newInt.tech} onChange={e => setNewInt({...newInt, tech: e.target.value})} className="w-full p-2 border rounded" />
          <input type="date" value={newInt.dt} onChange={e => setNewInt({...newInt, dt: e.target.value})} className="w-full p-2 border rounded" />
          <Button type="submit" variant="primary" className="w-full">Ajouter</Button>
        </form>
      </Modal>

      {/* Filters... */}
      <div className="flex flex-wrap gap-3 p-4 bg-white dark:bg-white/5 border border-[#DDE3E1] dark:border-white/10 rounded-xl">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
          <input 
            type="text" 
            placeholder="Rechercher par équipement, tech..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#EEF1F0] dark:bg-white/5 border-none rounded-lg text-xs outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <select 
          value={filterStat} onChange={(e) => setFilterStat(e.target.value)}
          className="px-3 py-2 bg-[#EEF1F0] dark:bg-white/5 rounded-lg text-xs font-bold outline-none cursor-pointer"
        >
          <option value="">Tous statuts</option>
          <option>Planifiée</option><option>En cours</option><option>Réalisée</option><option>Non réalisée</option>
        </select>
        <select 
          value={filterType} onChange={(e) => setFilterType(e.target.value)}
          className="px-3 py-2 bg-[#EEF1F0] dark:bg-white/5 rounded-lg text-xs font-bold outline-none cursor-pointer"
        >
          <option value="">Tous types</option>
          <option>Mise à jour</option><option>Nettoyage</option><option>Remplacement</option><option>Vérification</option>
        </select>
        <select 
          value={filterSite} onChange={(e) => setFilterSite(e.target.value)}
          className="px-3 py-2 bg-[#EEF1F0] dark:bg-white/5 rounded-lg text-xs font-bold outline-none cursor-pointer"
        >
          <option value="">Tous sites</option>
          {sites.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <input 
          type="month" 
          value={filterMonth}
          onChange={(e) => setFilterMonth(e.target.value)}
          className="px-3 py-2 bg-[#EEF1F0] dark:bg-white/5 rounded-lg text-xs font-bold outline-none cursor-pointer"
        />
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#EEF1F0] dark:bg-white/5 border-b border-[#DDE3E1] dark:border-white/10 text-[10px] font-black text-text-muted uppercase tracking-wider">
                <th className="px-6 py-4">Équipement / Site</th>
                <th className="px-4 py-4">Type</th>
                <th className="px-4 py-4">Date / Heure</th>
                <th className="px-4 py-4">Technicien</th>
                <th className="px-4 py-4">Priorité</th>
                <th className="px-4 py-4">Statut</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE3E1] dark:divide-white/10">
              {filteredInts.slice(0, 50).map((x) => {
                const eq = equipments.find(e => e.id === x.eqId);
                return (
                  <tr key={x.id} className="hover:bg-[#F5F8F7] dark:hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-[13px] font-bold text-primary dark:text-white">{eq?.nom || '—'}</div>
                      <div className="text-[10px] font-bold text-text-muted uppercase">{eq?.site || '—'} · {eq?.dir || '—'}</div>
                    </td>
                    <td className="px-4 py-4 text-[12px] font-medium text-primary dark:text-white"><EditableCell intervention={x} field="tp" /></td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-primary dark:text-white">
                        <CalendarIcon size={12} className="text-text-muted" />
                        {format(parseISO(x.dt), 'dd/MM/yyyy')}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-[11px] font-semibold text-text-muted"><EditableCell intervention={x} field="tech" /></td>
                    <td className="px-4 py-4"><EditableCell intervention={x} field="prio" /></td>
                    <td className="px-4 py-4"><EditableCell intervention={x} field="stat" /></td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Button variant="secondary" size="sm" onClick={() => deleteIntervention(x.id)} className="px-2 py-1 h-auto text-accent-red">
                        <Trash2 size={14} />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredInts.length === 0 && (
            <div className="p-20 text-center text-text-muted font-medium">
              Aucune intervention trouvée
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Interventions;
