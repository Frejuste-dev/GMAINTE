import React from 'react';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-[#0A1211] w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-[#DDE3E1] dark:border-white/10">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-black text-primary dark:text-white">{title}</h3>
          <button onClick={onClose} className="p-1 text-text-muted hover:text-accent-red transition-colors">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;
