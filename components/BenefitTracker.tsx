import React, { useState, useEffect } from 'react';
import { Calendar, DollarSign, Hash, Save, History, Trash2 } from 'lucide-react';

interface BenefitRecord {
  id: string;
  date: string;
  days: number;
  valuePerDay: number;
  startDate: string;
  endDate: string;
  totalValue: number;
}

interface BenefitTrackerProps {
  title: string;
  storageKey: string;
}

// Lista básica de feriados fixos brasileiros (pode ser expandida)
const BRAZIL_HOLIDAYS = [
  '01-01', // Ano Novo
  '21-04', // Tiradentes
  '01-05', // Dia do Trabalho
  '07-09', // Independência
  '12-10', // Aparecida
  '02-11', // Finados
  '15-11', // Proclamação
  '20-11', // Consciência Negra
  '25-12', // Natal
];

export const BenefitTracker: React.FC<BenefitTrackerProps> = ({ title, storageKey }) => {
  const [records, setRecords] = useState<BenefitRecord[]>(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  const [inputDate, setInputDate] = useState(new Date().toISOString().split('T')[0]);
  const [inputDays, setInputDays] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(records));
  }, [records, storageKey]);

  const isHoliday = (date: Date) => {
    const dayMonth = `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    return BRAZIL_HOLIDAYS.includes(dayMonth);
  };

  const isBusinessDay = (date: Date) => {
    const day = date.getDay();
    return day !== 0 && day !== 6 && !isHoliday(date);
  };

  const findNextBusinessDay = (date: Date) => {
    const next = new Date(date);
    do {
      next.setDate(next.getDate() + 1);
    } while (!isBusinessDay(next));
    return next;
  };

  const calculateEndDate = (startDate: Date, totalBusinessDays: number) => {
    let current = new Date(startDate);
    let counted = 1; // O primeiro dia útil já conta
    
    while (counted < totalBusinessDays) {
      current.setDate(current.getDate() + 1);
      if (isBusinessDay(current)) {
        counted++;
      }
    }
    return current;
  };

  const handleRegister = () => {
    const days = parseInt(inputDays);
    const val = parseFloat(inputValue);
    if (!inputDate || isNaN(days) || isNaN(val) || days <= 0) return;

    const registrationDate = new Date(inputDate + 'T00:00:00');
    const start = findNextBusinessDay(registrationDate);
    const end = calculateEndDate(start, days);

    const newRecord: BenefitRecord = {
      id: Date.now().toString(),
      date: inputDate,
      days,
      valuePerDay: val,
      startDate: start.toISOString().split('T')[0],
      endDate: end.toISOString().split('T')[0],
      totalValue: days * val
    };

    setRecords([newRecord, ...records]);
    setInputDays('');
    setInputValue('');
  };

  const deleteRecord = (id: string) => {
    setRecords(records.filter(r => r.id !== id));
  };

  const latest = records[0];

  return (
    <div className="bg-[#151E32] border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-bold text-sm tracking-tight uppercase">{title}</h3>
        <button 
          onClick={() => setShowHistory(!showHistory)}
          className={`p-2 rounded-lg transition-colors ${showHistory ? 'text-accent bg-accent/10' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <History size={18} />
        </button>
      </div>

      {!showHistory ? (
        <div className="space-y-4 flex-grow flex flex-col">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Calendar size={14} className="text-slate-500" />
            </div>
            <input 
              type="date" 
              value={inputDate}
              onChange={(e) => setInputDate(e.target.value)}
              className="w-full bg-[#0B1120] border border-slate-800 text-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-accent/40 [color-scheme:dark]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Hash size={14} className="text-slate-500" />
              </div>
              <input 
                type="number" 
                placeholder="Dias"
                value={inputDays}
                onChange={(e) => setInputDays(e.target.value)}
                className="w-full bg-[#0B1120] border border-slate-800 text-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-accent/40"
              />
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign size={14} className="text-slate-500" />
              </div>
              <input 
                type="number" 
                placeholder="Valor/dia"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full bg-[#0B1120] border border-slate-800 text-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-accent/40"
              />
            </div>
          </div>

          <button 
            onClick={handleRegister}
            className="w-full bg-[#22C55E] hover:bg-emerald-600 text-white font-bold py-3 rounded-lg text-xs transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20"
          >
            <Save size={14} />
            Registrar
          </button>

          <div className="mt-auto pt-6">
            <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">Status Atual</h4>
            <div className="bg-[#0B1120]/50 border border-slate-800/50 rounded-xl p-4 min-h-[80px] flex flex-col justify-center">
              {latest ? (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Vigência</span>
                    <span className="text-emerald-500 font-mono text-xs font-bold">
                      {new Date(latest.startDate + 'T00:00:00').toLocaleDateString('pt-BR')} 
                      <span className="text-slate-600 mx-1">→</span>
                      {new Date(latest.endDate + 'T00:00:00').toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Total Acumulado</span>
                    <span className="text-cyan-400 font-mono text-xs font-bold">
                      R$ {latest.totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-center text-slate-700 text-[11px] italic">Nenhum pagamento registrado.</p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-grow space-y-2 overflow-y-auto max-h-[300px] pr-1">
          {records.length === 0 ? (
            <p className="text-center text-slate-700 text-xs py-10">Histórico vazio.</p>
          ) : (
            records.map(r => (
              <div key={r.id} className="bg-[#0B1120] border border-slate-800/50 rounded-lg p-3 flex justify-between items-center group">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 font-bold">Ref: {new Date(r.date + 'T00:00:00').toLocaleDateString('pt-BR')}</span>
                  <span className="text-xs text-slate-200 font-medium">{r.days} dias × R${r.valuePerDay.toFixed(2)}</span>
                </div>
                <button 
                  onClick={() => deleteRecord(r.id)}
                  className="p-1.5 text-slate-700 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
