import React from 'react';

const Badge = ({ children, variant = 'gray' }) => {
  const variants = {
    success: 'bg-[#E6FAF3] text-[#00905E] before:bg-[#00B37E]',
    danger: 'bg-[#FEE2E2] text-[#DC2626] before:bg-[#EF4444]',
    warning: 'bg-[#FEF3C7] text-[#D97706] before:bg-[#F59E0B]',
    info: 'bg-[#EFF6FF] text-[#2563EB] before:bg-[#3B82F6]',
    purple: 'bg-[#F5F3FF] text-[#7C3AED] before:bg-[#8B5CF6]',
    teal: 'bg-[#ECFEFF] text-[#0E7490] before:bg-[#0891B2]',
    gray: 'bg-[#F1F5F4] text-[#5F7570] before:bg-[#A0B0AD]',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap before:content-[''] before:w-1 before:h-1 before:rounded-full ${variants[variant]}`}>
      {children}
    </span>
  );
};

export default Badge;
