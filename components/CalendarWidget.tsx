import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarWidgetProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

export const CalendarWidget: React.FC<CalendarWidgetProps> = ({ selectedDate, onDateSelect }) => {
  const [viewDate, setViewDate] = useState(new Date(selectedDate));
  const weekDays = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
  
  const monthName = viewDate.toLocaleString('pt-BR', { month: 'long' });
  const year = viewDate.getFullYear();

  const firstDayOfMonth = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();
  const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
  const prevMonthLastDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 0).getDate();

  const days = [];
  
  // Dias do mês anterior
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    days.push({ day: prevMonthLastDay - i, current: false });
  }
  
  // Dias do mês atual
  for (let i = 1; i <= daysInMonth; i++) {
    const dateObj = new Date(viewDate.getFullYear(), viewDate.getMonth(), i);
    const isSelected = selectedDate.getDate() === i && 
                       selectedDate.getMonth() === viewDate.getMonth() && 
                       selectedDate.getFullYear() === viewDate.getFullYear();
    
    days.push({ day: i, current: true, selected: isSelected, dateObj });
  }
  
  // Preencher até fechar 42 células (6 semanas)
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    days.push({ day: i, current: false });
  }

  const changeMonth = (offset: number) => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1));
  };

  const handleDayClick = (d: any) => {
    if (d.current && d.dateObj) {
      onDateSelect(d.dateObj);
    }
  };

  return (
    <div className="bg-[#151e32] border border-slate-800 rounded-2xl p-6 shadow-lg h-fit select-none">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-cyan-400 font-bold text-lg capitalize">{monthName}</span>
          <span className="text-slate-500 ml-2 text-lg">{year}</span>
        </div>
        <div className="flex gap-1">
           <button onClick={() => changeMonth(-1)} className="p-1 text-slate-500 hover:text-cyan-400 transition-colors">
             <ChevronLeft size={20}/>
           </button>
           <button onClick={() => changeMonth(1)} className="p-1 text-slate-500 hover:text-cyan-400 transition-colors">
             <ChevronRight size={20}/>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-y-4 mb-4">
        {weekDays.map(d => (
          <div key={d} className="text-center text-[10px] font-bold text-slate-600 tracking-wider">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-2 gap-x-1">
        {days.map((d, idx) => (
           <div 
             key={idx} 
             onClick={() => handleDayClick(d)}
             className={`
               h-8 w-8 flex items-center justify-center text-xs rounded-lg mx-auto cursor-pointer transition-all
               ${!d.current ? 'text-slate-800 pointer-events-none' : 'text-slate-200 hover:bg-slate-800/50'}
               ${d.selected ? 'bg-[#1E3A8A] text-cyan-400 font-bold ring-1 ring-cyan-500/50 shadow-lg shadow-blue-900/20' : ''}
             `}
           >
             {d.day}
             {/* Indicador de hoje */}
             {d.current && d.dateObj?.toDateString() === new Date().toDateString() && !d.selected && (
                <div className="absolute w-1 h-1 bg-cyan-500/30 rounded-full mt-5"></div>
             )}
           </div>
        ))}
      </div>
    </div>
  );
};