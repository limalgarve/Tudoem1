
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Save, Clock, LayoutDashboard, XCircle, RotateCcw } from 'lucide-react';
import { TimeSlot } from './types';
import { INITIAL_TIMES, SPLIT_INDEX } from './constants';
import { TimeInput } from './components/TimeInput';
import { Button } from './components/Button';
import { CurrencyTicker } from './components/CurrencyTicker';
import { TimeCalculator } from './components/TimeCalculator';
import { CurrencyConverter } from './components/CurrencyConverter';
import { CalendarWidget } from './components/CalendarWidget';
import { DateDetails } from './components/DateDetails';
import { VacationCountdown } from './components/VacationCountdown';
import { BreakTimer } from './components/BreakTimer';
import { TimeTracker } from './components/TimeTracker';
import { BenefitTracker } from './components/BenefitTracker';

interface DayData {
  slots: TimeSlot[];
  notes: string;
}

const App: React.FC = () => {
  // Chave de armazenamento única e consistente
  const STORAGE_KEY = 'CHRONO_STATION_DATA_V8';
  
  const createEmptySlots = () =>
    INITIAL_TIMES.map((time, index) => ({ id: index, time, value: '' }));

  // Estado Principal
  const [dataByDate, setDataByDate] = useState<Record<string, DayData>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [focusIndex, setFocusIndex] = useState<number>(0);
  
  // Chave de revisão para forçar o React a resetar o DOM dos inputs
  const [revision, setRevision] = useState(0);

  const dateKey = useMemo(() => {
    const y = selectedDate.getFullYear();
    const m = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const d = String(selectedDate.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, [selectedDate]);

  // Persistência automática
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataByDate));
  }, [dataByDate]);

  const currentDayData = useMemo(() => {
    return dataByDate[dateKey] || { slots: createEmptySlots(), notes: '' };
  }, [dataByDate, dateKey]);

  const updateCurrentDay = useCallback((newData: Partial<DayData>) => {
    setDataByDate(prev => {
      const existing = prev[dateKey] || { slots: createEmptySlots(), notes: '' };
      return { ...prev, [dateKey]: { ...existing, ...newData } };
    });
  }, [dateKey]);

  const handleChange = (index: number, value: string) => {
    const newSlots = [...currentDayData.slots];
    newSlots[index] = { ...newSlots[index], value };
    updateCurrentDay({ slots: newSlots });
  };

  const handleNotesChange = (notes: string) => {
    updateCurrentDay({ notes });
  };

  // ✅ BOTÃO LIMPAR (Reset Visual e de Estado Total)
  const handleClear = () => {
    if (!window.confirm('Tem certeza que deseja limpar todos os campos deste dia?')) return;
    
    // 1. Criamos o novo estado vazio para este dia
    const emptyDay = { slots: createEmptySlots(), notes: '' };
    const nextFullData = { ...dataByDate, [dateKey]: emptyDay };
    
    // 2. Limpamos o LocalStorage MANUALMENTE antes de atualizar o estado (Evita sobrescrita)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextFullData));
    
    // 3. Atualizamos o estado
    setDataByDate(nextFullData);
    
    // 4. Incrementamos a revisão para forçar o React a reconstruir o formulário (limpa os inputs na tela)
    setRevision(r => r + 1);
    setFocusIndex(0);
  };

  // ✅ BOTÃO EXCLUIR (Remove registro do banco)
  const handleDeleteDay = () => {
    if (!window.confirm('Excluir permanentemente o registro de ' + selectedDate.toLocaleDateString('pt-BR') + '?')) return;
    
    const nextFullData = { ...dataByDate };
    delete nextFullData[dateKey];
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextFullData));
    setDataByDate(nextFullData);
    
    setRevision(r => r + 1);
    setFocusIndex(0);
  };

  const handleSave = () => {
    const filled = currentDayData.slots.filter(s => s.value.trim() !== '');
    if (filled.length === 0 && !currentDayData.notes) return;

    let content = `CHRONO AGENDA - ${selectedDate.toLocaleDateString('pt-BR')}\n\n`;
    content += filled.map(s => `${s.time} - ${s.value}`).join('\n');
    if (currentDayData.notes) content += `\n\nNOTAS:\n${currentDayData.notes}`;

    const blob = new Blob([content], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `agenda_${dateKey}.txt`;
    link.click();
  };

  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-200 font-sans pb-12">
      <CurrencyTicker />

      <main className="container mx-auto p-4 lg:p-10">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-cyan-500/10 rounded-[2rem] border border-cyan-400/20 shadow-[0_0_40px_rgba(34,211,238,0.2)]">
              <LayoutDashboard className="text-[#22D3EE]" size={36} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight italic">
                ChronoAgenda
              </h1>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.5em]">
                Workflow Profissional
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSave} variant="primary" icon={<Save size={18} />}>
              Exportar
            </Button>
            <Button onClick={handleClear} variant="outline" icon={<RotateCcw size={18} />}>
              Limpar
            </Button>
            <Button onClick={handleDeleteDay} variant="danger" icon={<XCircle size={18} />}>
              Excluir
            </Button>
          </div>
        </div>

        {/* GRID PRINCIPAL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          {/* LADO ESQUERDO */}
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-[#151E32] border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent"></div>
              <h1 className="text-6xl font-mono font-bold text-white mb-2 tracking-tighter drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                {currentTime.toLocaleTimeString('pt-BR', { hour12: false })}
              </h1>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">
                {currentTime.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
            </div>
            <BreakTimer />
            <TimeCalculator />
          </div>

          {/* COLUNA CENTRAL (O coração da agenda) */}
          <div className="lg:col-span-6">
            <div 
              className="bg-[#151E32] border border-slate-800 rounded-[2.5rem] p-10 shadow-2xl h-full border-b-4 border-b-cyan-500/10" 
              key={`agenda-${dateKey}-${revision}`}
            >
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                  <Clock className="text-[#22D3EE]" size={24} />
                  <h2 className="text-xl font-bold text-white uppercase tracking-wider">Compromissos</h2>
                </div>
                <div className="flex items-center gap-2 px-4 py-1.5 bg-cyan-500/5 rounded-full border border-cyan-400/20">
                  <div className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse"></div>
                  <span className="text-[10px] font-black text-[#22D3EE] uppercase tracking-widest">Live Sync</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
                <div className="space-y-4">
                  <h3 className="text-[11px] font-black text-slate-600 uppercase tracking-[0.5em] text-center mb-6 border-b border-slate-800/50 pb-2">Turno Manhã</h3>
                  {currentDayData.slots.slice(0, SPLIT_INDEX).map((slot) => (
                    <TimeInput 
                      key={slot.id} 
                      index={slot.id} 
                      time={slot.time} 
                      value={slot.value} 
                      onChange={handleChange} 
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === 'ArrowDown') setFocusIndex((slot.id + 1) % INITIAL_TIMES.length);
                        if (e.key === 'ArrowUp') setFocusIndex((slot.id - 1 + INITIAL_TIMES.length) % INITIAL_TIMES.length);
                      }} 
                      inputRef={() => {}} 
                      isFocus={focusIndex === slot.id} 
                    />
                  ))}
                </div>

                <div className="space-y-4">
                  <h3 className="text-[11px] font-black text-slate-600 uppercase tracking-[0.5em] text-center mb-6 border-b border-slate-800/50 pb-2">Turno Tarde</h3>
                  {currentDayData.slots.slice(SPLIT_INDEX).map((slot) => (
                    <TimeInput 
                      key={slot.id} 
                      index={slot.id} 
                      time={slot.time} 
                      value={slot.value} 
                      onChange={handleChange} 
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === 'ArrowDown') setFocusIndex((slot.id + 1) % INITIAL_TIMES.length);
                        if (e.key === 'ArrowUp') setFocusIndex((slot.id - 1 + INITIAL_TIMES.length) % INITIAL_TIMES.length);
                      }} 
                      inputRef={() => {}} 
                      isFocus={focusIndex === slot.id} 
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* LADO DIREITO */}
          <div className="lg:col-span-3 space-y-8">
            <CalendarWidget selectedDate={selectedDate} onDateSelect={setSelectedDate} />
            <DateDetails 
              key={`notes-${dateKey}-${revision}`}
              notes={currentDayData.notes} 
              setNotes={handleNotesChange} 
              selectedDate={selectedDate} 
            />
          </div>
        </div>

        {/* SEÇÕES INFERIORES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          <div className="lg:col-span-8"><VacationCountdown /></div>
          <div className="lg:col-span-4"><CurrencyConverter /></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <BenefitTracker title="Vale Alimentação" storageKey="benefit_va_v8" />
          <BenefitTracker title="Vale Transporte" storageKey="benefit_vt_v8" />
        </div>

        <TimeTracker />
      </main>
    </div>
  );
};

export default App;
