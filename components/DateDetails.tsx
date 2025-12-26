import React from 'react';

interface DateDetailsProps {
  notes: string;
  setNotes: (val: string) => void;
  selectedDate: Date;
}

export const DateDetails: React.FC<DateDetailsProps> = ({ notes, setNotes, selectedDate }) => {
  return (
    <div className="bg-[#151e32] border border-slate-800 rounded-2xl p-6 shadow-lg h-fit">
      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">DETALHES</h4>
      <h2 className="text-white text-lg font-medium mb-6">
        {selectedDate.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
      </h2>

      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">ANOTAÇÕES</h4>
      
      <div className="bg-[#0b1120] rounded-xl p-4 h-48 border border-slate-800/50 group focus-within:border-accent/30 transition-colors">
        <textarea 
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full h-full bg-transparent border-none text-slate-300 text-sm focus:outline-none resize-none placeholder-slate-800"
          placeholder="Digite suas anotações aqui..."
        ></textarea>
      </div>
    </div>
  );
};