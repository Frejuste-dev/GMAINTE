import React from 'react';

const Card = ({ title, subtitle, children, className = '', headerAction }) => {
  return (
    <div className={`card transition-colors dark:bg-white/5 dark:border-white/10 ${className}`}>
      {(title || headerAction) && (
        <div className="flex items-center justify-between mb-4">
          <div>
            {title && <h3 className="text-[13px] font-bold text-primary dark:text-white uppercase tracking-tight">{title}</h3>}
            {subtitle && <span className="text-[11px] text-text-muted dark:text-white/40">{subtitle}</span>}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;
