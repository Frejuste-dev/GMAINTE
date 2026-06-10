import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Upload, Download, CheckCircle } from 'lucide-react';
import Papa from 'papaparse';
import { api } from '../utils/api';

const ImportZone = ({ title, description, templateType }) => {
  const [isDrag, setIsDrag] = useState(false);
  const [result, setResult] = useState(null);

  const handleFile = (file) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          await api.importData(templateType, results.data);
          setResult({ success: true, count: results.data.length });
        } catch (error) {
          console.error("Import error", error);
        }
      }
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDrag(false);
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  };

  return (
    <Card title={title} className="flex flex-col h-full">
      <p className="text-[11px] text-text-muted dark:text-white/40 mb-4 leading-relaxed">{description}</p>
      <div 
        onDragOver={(e) => { e.preventDefault(); setIsDrag(true); }}
        onDragLeave={() => setIsDrag(false)}
        onDrop={handleDrop}
        onClick={() => document.getElementById(`file-${templateType}`).click()}
        className={`flex-1 border-2 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center transition-all cursor-pointer ${
          isDrag ? 'border-primary bg-primary/5' : 'border-[#DDE3E1] dark:border-white/10 hover:border-primary/50 hover:bg-[#F5F8F7] dark:hover:bg-white/5'
        }`}
      >
        <Upload size={32} className={`mb-3 ${isDrag ? 'text-primary' : 'text-text-muted'}`} />
        <h4 className="text-[13px] font-bold text-primary dark:text-white">Glisser-déposer ou cliquer</h4>
        <p className="text-[10px] text-text-muted mt-1 uppercase font-bold tracking-wider">Fichier .CSV uniquement</p>
        <input id={`file-${templateType}`} type="file" accept=".csv" className="hidden" onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])} />
      </div>
      {result && (
        <div className="mt-4 p-3 bg-status-success/10 border border-status-success/20 rounded-lg flex items-center gap-2 text-status-success">
          <CheckCircle size={16} />
          <span className="text-[12px] font-bold">✓ {result.count} lignes importées avec succès</span>
        </div>
      )}
    </Card>
  );
};

const Importer = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-primary dark:text-white">Importer des données</h2>
        <p className="text-[12px] text-text-muted dark:text-white/40 mt-1">Alimentez la base via vos fichiers CSV</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ImportZone 
          title="Équipements"
          description="Colonnes attendues : nom, cat, ser, mar, site, dir, svc, ass, ach, stat"
          templateType="equipments"
        />
        <ImportZone 
          title="Utilisateurs"
          description="Colonnes attendues : nom, email, role, direction, service, pass, actif"
          templateType="users"
        />
      </div>
      <div className="grid grid-cols-1">
        <ImportZone 
          title="Interventions"
          description="Colonnes attendues : eqId, tp, dt, hs, hf, tech, stat, prio, notes"
          templateType="interventions"
        />
      </div>
    </div>
  );
};

export default Importer;
