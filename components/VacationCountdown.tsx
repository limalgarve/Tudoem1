import React, { useState, useEffect } from 'react';
import { Plane, Plus, Trash2, CalendarDays } from 'lucide-react';

interface Vacation {
  id: string;
  name: string;
  date: string;
}

export const VacationCountdown: React.FC = () => {
  const [vacations, setVacations] = useState<Vacation[]>(() => {
    const saved = localStorage.getItem('chrono_agenda_vacations');
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    localStorage.setItem('chrono_agenda_vacations', JSON.stringify(vacations));
  }, [vacations]);

  const calculateDays = (targetDateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(targetDateStr + 'T00:00:00');
    
    if (target <= today) return { total: 0, working: 0 };

    const diffTime = target.getTime() - today.getTime();
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let workingDays = 0;
    const curDate = new Date(today.getTime());
    while (curDate < target) {
      const dayOfWeek = curDate.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) { // 0 = Domingo, 6 = Sábado
        workingDays++;
      }
      curDate.setDate(curDate.getDate() + 1);
    }

    return { total: totalDays, working: workingDays };
  };

  const handleAdd = () => {
    if (!name || !date) return;
    const newVacation: Vacation = {
      id: Date.now().toString(),
      name,
      date
    };
    setVacations([...vacations, newVacation]);
    setName('');
    setDate('');
  };

  const handleDelete = (id: string) => {
    setVacations(vacations.filter(v => v.id !== id));
  };

  return (
    <div className="bg-[#151E32] border border-slate-800 rounded-2xl p-6 shadow-xl h-full">
      <div className="flex items-center justify-center gap-3 mb-6">
        <Plane className="text-emerald-500" size={20} />
        <h2 className="text-xl font-bold text-white tracking-tight">Férias</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-8">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nome (Ex: Férias Julho)"
          className="flex-grow bg-[#0B1120] border border-slate-800 text-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500/50"
        />
        <div className="relative flex-shrink-0">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full md:w-44 bg-[#0B1120] border border-slate-800 text-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500/50 [color-scheme:dark]"
          />
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 bg-[#22C55E] hover:bg-emerald-600 text-white font-bold px-6 py-2.5 rounded-lg transition-all active:scale-95 text-sm"
        >
          <Plus size={18} />
          Adicionar
        </button>
      </div>

      <div className="space-y-3">
        {vacations.length === 0 ? (
          <p className="text-center text-slate-600 text-sm italic py-4">
            Nenhuma férias cadastrada.
          </p>
        ) : (
          vacations.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map(v => {
            const counts = calculateDays(v.date);
            return (
              <div key={v.id} className="bg-[#0B1120] border border-slate-800/50 rounded-xl p-4 flex items-center justify-between group hover:border-emerald-500/30 transition-all">
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-emerald-500/10 p-2 rounded-lg">
                    <CalendarDays size={16} className="text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm mb-1">{v.name}</h4>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-medium uppercase tracking-wider">
                      <span className="text-slate-400">
                        Total: <span className="text-emerald-400">{counts.total} dias</span>
                      </span>
                      <span className="text-slate-500">
                        Úteis: <span className="text-emerald-500/80">{counts.working} dias</span>
                      </span>
                      <span className="text-slate-600">
                        Data: {new Date(v.date + 'T00:00:00').toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(v.id)}
                  className="p-2 text-slate-700 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                  title="Remover"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};