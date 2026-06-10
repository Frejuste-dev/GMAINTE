import { differenceInYears, parseISO } from 'date-fns';

export const calculateAge = (date) => {
  if (!date) return 0;
  return differenceInYears(new Date(), parseISO(date));
};

export const calculateAgeAt = (date, year) => {
  if (!date) return 0;
  return differenceInYears(new Date(`${year}-12-31`), parseISO(date));
};

export const getFrequency = (date, year) => {
  const age = year ? calculateAgeAt(date, year) : calculateAge(date);
  if (age <= 2) return 1;
  if (age > 0) return 2;
  return 0;
};

export const generateDefaultInterventions = (equipments) => {
  let arr = [];
  let id = 5000;
  const YEARS = [2025, 2026, 2027];
  
  YEARS.forEach(yr => {
    equipments.forEach(e => {
      const fr = getFrequency(e.ach, yr);
      const base = parseISO(e.ach);
      const ms = fr === 1 ? [base.getMonth()] : fr === 2 ? [base.getMonth(), (base.getMonth() + 6) % 12] : [];
      
      ms.forEach((m, idx) => {
        const day = 10 + idx * 5;
        const statRoll = yr < 2026 ? 
          (Math.random() > 0.25 ? 'Réalisée' : 'Non réalisée') : 
          (yr === 2026 && m < 4 ? (Math.random() > 0.3 ? 'Réalisée' : 'Non réalisée') : 'Planifiée');
          
        arr.push({
          id: id++,
          eqId: e.id,
          tp: ['Mise à jour', 'Nettoyage', 'Vérification', 'Remplacement'][Math.floor(Math.random() * 4)],
          dt: `${yr}-${String(m + 1).padStart(2, '0')}-${String(Math.min(day, 28)).padStart(2, '0')}`,
          hs: '09:00',
          hf: statRoll === 'Réalisée' ? '11:00' : '',
          tech: ['Ephrem TROH', 'Support Info', 'Jean Philippe Kouadio'][Math.floor(Math.random() * 3)],
          stat: statRoll,
          prio: ['Normale', 'Normale', 'Haute', 'Urgente'][Math.floor(Math.random() * 4)],
          notes: ''
        });
      });
    });
  });
  return arr;
};
