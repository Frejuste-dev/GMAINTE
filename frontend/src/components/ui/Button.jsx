import React from 'react';

const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const baseStyles = 'btn';
  
  const variants = {
    primary: 'bg-primary text-white border-primary hover:bg-primary-light dark:bg-white dark:text-primary dark:border-white dark:hover:bg-white/90',
    secondary: 'bg-white text-primary border-[#DDE3E1] hover:bg-[#EEF1F0] dark:bg-white/5 dark:text-white dark:border-white/10 dark:hover:bg-white/10',
    success: 'bg-[#00B37E] text-white border-[#00B37E] hover:bg-[#00905E]',
    danger: 'bg-[#EF4444] text-white border-[#EF4444] hover:bg-[#DC2626]',
  };

  const sizes = {
    sm: 'px-2.5 py-1 text-[11px] rounded-md border',
    md: 'px-4 py-2 text-[12px] rounded-lg border-2',
    lg: 'px-6 py-3 text-[14px] rounded-xl border-2',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
