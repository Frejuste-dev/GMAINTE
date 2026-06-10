import React from 'react';

const KPICard = ({ value, label, icon, pillText, pillVariant = 'info', color = 'green' }) => {
  const colors = {
    green: 'after:bg-primary ki-g border-primary/5',
    red: 'after:bg-accent-red ki-r border-accent-red/5',
    neutral: 'after:bg-neutral-800 ki-n border-neutral-800/5',
    orange: 'after:bg-status-warning ki-o border-status-warning/5',
  };

  const bgColors = {
    green: 'bg-primary/10 text-primary',
    red: 'bg-accent-red/10 text-accent-red',
    neutral: 'bg-neutral-800/10 text-neutral-800',
    orange: 'bg-status-warning/10 text-status-warning',
  };

  const pillVariants = {
    success: 'bg-primary/10 text-primary',
    danger: 'bg-accent-red/10 text-accent-red',
    warning: 'bg-status-warning/10 text-status-warning',
    info: 'bg-primary/5 text-primary-dark',
  };

  return (
    <div className={`kcard ${colors[color] || colors.green} group`}>
      <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 transform group-hover:scale-150 group-hover:-rotate-12">
        {icon && React.isValidElement(icon) && React.cloneElement(icon, { size: 120 })}
      </div>
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-xl shadow-inner ${bgColors[color] || bgColors.green} transform group-hover:rotate-6 transition-transform duration-300`}>
        {icon}
      </div>
      <div className="text-3xl font-black text-neutral-900 dark:text-white leading-none tracking-tighter mb-1">
        {value}
      </div>
      <div className="text-[10px] text-text-muted dark:text-white/40 font-black uppercase tracking-[1.5px] mb-3">
        {label}
      </div>
      {pillText && (
        <span className={`inline-flex px-2.5 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider ${pillVariants[pillVariant] || pillVariants.info}`}>
          {pillText}
        </span>
      )}
    </div>
  );
};

export default KPICard;
