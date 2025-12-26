import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Save, Trash2, Edit2, Zap, ListChecks } from 'lucide-react';

interface TimeEntry {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: string;
}

export const TimeTracker: React.FC = () => {
  const [entries, setEntries] = useState<TimeEntry[]>(() => {
    const saved = localStorage.getItem('chrono_agenda_time_entries');
    return saved ? JSON.parse(saved) : [];
  });

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const calculateDuration = (start: string, end: string) => {
    if (!start || !end) return '0h 00min';
    const [h1, m1] = start.split(':').map(Number);
    const [h2, m2] = end.split(':').map(Number);
    let diffMinutes = (h2 * 60 + m2) - (h1 * 60 + m1);
    if (diffMinutes < 0) diffMinutes += 1440;
    const h = Math.floor(diffMinutes / 60);
    const m = diffMinutes % 60;
    return `${h}h ${String(m).padStart(2, '0')}min`;
  };

  const handleStartTimeChange = (val: string) => {
    setStartTime(val);
    if (!endTime || !editingId) {
      const [h, m] = val.split(':').map(Number);
      let total = h * 60 + m + (9 * 60 + 48);
      const endH = Math.floor(total / 60) % 24;
      const endM = total % 60;
      setEndTime(`${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`);
    }
  };

  const handleRegister = () => {
    if (!date || !startTime || !endTime) return;
    const duration = calculateDuration(startTime, endTime);
    if (editingId) {
      setEntries(prev => prev.map(e => e.id === editingId ? { ...e, date, startTime, endTime, duration } : e));
      setEditingId(null);
    } else {
      setEntries([{ id: Date.now().toString(), date, startTime, endTime, duration }, ...entries]);
    }
    setStartTime(''); setEndTime('');
  };

  const handleEdit = (entry: TimeEntry) => {
    setEditingId(entry.id); setDate(entry.date); setStartTime(entry.startTime); setEndTime(entry.endTime);
  };

  useEffect(() => {
    localStorage.setItem('chrono_agenda_time_entries', JSON.stringify(entries));
  }, [entries]);

  return (
    <div className="bg-[#151E32] border border-slate-800 rounded-2xl p-8 shadow-2xl">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-2 bg-purple-500/10 rounded-lg">
          <ListChecks className="text-purple-400" size={20} />
        </div>
        <h2 className="text-xl font-bold text-white tracking-tight">Registro de Ponto Eletrônico</h2>
      </div>

      <div className="bg-[#0B1120]/60 border border-slate-800 rounded-2xl p-6 mb-10">
        <div className="flex flex-wrap items-end justify-center gap-6">
          
          <div className="space-y-1.5">
            <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest ml-1">Data de Referência</label>
            <div className="flex items-center bg-[#0B1120] border border-slate-800 rounded-xl px-4 py-3 group focus-within:border-accent/40 transition-all h-[48px]">
              <Calendar size={16} className="text-slate-500 mr-3" />
              <input type="date" value={date} onChange={e => setDate(e.target.value)}
                className="bg-transparent text-slate-200 text-sm focus:outline-none [color-scheme:dark] outline-none" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest ml-1">Entrada</label>
            <div className="flex items-center bg-[#0B1120] border border-slate-800 rounded-xl px-4 py-3 group focus-within:border-accent/40 transition-all h-[48px]">
              <Clock size={16} className="text-slate-500 mr-3" />
              <input type="time" value={startTime} onChange={e => handleStartTimeChange(e.target.value)}
                className="bg-transparent text-slate-200 text-sm focus:outline-none [color-scheme:dark] w-20 outline-none" />
            </div>
          </div>

          <div className="pb-3 self-end">
            <span className="text-slate-700 font-bold text-xl">:</span>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest ml-1">Saída</label>
            <div className="flex items-center bg-[#0B1120] border border-slate-800 rounded-xl px-4 py-3 group focus-within:border-accent/40 transition-all h-[48px]">
              <Clock size={16} className="text-slate-500 mr-3" />
              <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)}
                className="bg-transparent text-slate-200 text-sm focus:outline-none [color-scheme:dark] w-20 outline-none" />
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => handleStartTimeChange(new Date().toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'}))}
              className="bg-purple-600 hover:bg-purple-500 text-white font-bold h-[48px] px-6 rounded-xl text-xs transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-purple-900/20 uppercase tracking-widest">
              <Zap size={14} /> Agora
            </button>
            <button onClick={handleRegister}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-[48px] px-8 rounded-xl text-xs transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-emerald-900/20 uppercase tracking-widest">
              <Save size={14} /> {editingId ? 'Salvar' : 'Registrar'}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] text-center mb-6">Logs de Atividade Recente</h3>
        {entries.length === 0 ? (
          <p className="text-center text-slate-700 text-sm italic py-8 border border-dashed border-slate-800 rounded-2xl">Nenhum registro no banco de dados local.</p>
        ) : (
          <div className="grid gap-3">
            {entries.map((e) => (
              <div key={e.id} className="bg-[#0B1120] border border-slate-800/50 rounded-2xl p-5 flex items-center justify-between group hover:border-accent/30 transition-all hover:translate-x-1 duration-300">
                <div className="flex items-center gap-8">
                  <div className="bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20">
                    <span className="text-emerald-500 font-mono text-sm font-black">{new Date(e.date + 'T00:00:00').toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-slate-500 text-[10px] uppercase font-bold">Jornada:</span>
                    <span className="text-slate-200 font-mono text-sm">
                      <span className="text-accent font-black">{e.startTime}</span>
                      <span className="text-slate-600 mx-3 text-xs">até</span>
                      <span className="text-accent font-black">{e.endTime}</span>
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className={`px-4 py-1.5 rounded-full border ${e.duration === '9h 48min' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'} text-[10px] font-black uppercase tracking-widest`}>
                    {e.duration}
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(e)} className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg"><Edit2 size={16}/></button>
                    <button onClick={() => setEntries(prev => prev.filter(x => x.id !== e.id))} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg"><Trash2 size={16}/></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
