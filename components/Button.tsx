
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon,
  ...props 
}) => {
  const baseStyles = "flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all duration-200 active:scale-[0.95] disabled:opacity-50 border shadow-sm";
  
  const variants = {
    primary: "bg-[#0891B2] hover:bg-[#22D3EE] text-white border-cyan-400/20 shadow-cyan-950/40",
    secondary: "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700",
    outline: "bg-transparent border-slate-800 hover:border-cyan-500/50 text-slate-400 hover:text-[#22D3EE]",
    danger: "bg-red-950/30 hover:bg-red-600 text-red-500 hover:text-white border-red-900/30"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
