
import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Pause, Clock, Trash2 } from 'lucide-react';

export const BreakTimer: React.FC = () => {
  const STORAGE_KEY = 'CHRONO_TIMER_V7';
  
  const initialState = {
    isActive: false,
    accumulatedSeconds: 0,
    startTime: null as number | null
  };

  const [timerState, setTimerState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialState;
  });

  const [displaySeconds, setDisplaySeconds] = useState(0);
  const stateRef = useRef(timerState);

  useEffect(() => {
    stateRef.current = timerState;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(timerState));
  }, [timerState]);

  useEffect(() => {
    let interval: number;
    const tick = () => {
      const s = stateRef.current;
      if (s.isActive && s.startTime) {
        const elapsed = Math.floor((Date.now() - s.startTime) / 1000);
        setDisplaySeconds(s.accumulatedSeconds + elapsed);
      } else {
        setDisplaySeconds(s.accumulatedSeconds);
      }
    };

    tick();
    interval = window.setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleTimer = () => {
    if (!timerState.isActive) {
      setTimerState({
        ...timerState,
        isActive: true,
        startTime: Date.now(),
      });
    } else {
      const now = Date.now();
      const elapsed = timerState.startTime ? Math.floor((now - timerState.startTime) / 1000) : 0;
      setTimerState({
        isActive: false,
        startTime: null,
        accumulatedSeconds: timerState.accumulatedSeconds + elapsed
      });
    }
  };

  const handleReset = () => {
    if (window.confirm('Zerar cronômetro?')) {
      // Hard reset storage e estado
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
      stateRef.current = initialState;
      setTimerState(initialState);
      setDisplaySeconds(0);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Deletar todos os registros de pausa?')) {
      localStorage.removeItem(STORAGE_KEY);
      stateRef.current = initialState;
      setTimerState(initialState);
      setDisplaySeconds(0);
    }
  };

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return [h, m, s].map(v => v < 10 ? `0${v}` : v).join(':');
  };

  return (
    <div className="bg-[#151E32] border border-slate-800 rounded-[2rem] p-6 shadow-2xl relative overflow-hidden">
      <div className={`absolute -top-10 -right-10 w-32 h-32 blur-[60px] rounded-full opacity-20 transition-colors ${timerState.isActive ? 'bg-cyan-400' : 'bg-slate-700'}`}></div>

      <div className="flex items-center gap-2 mb-4">
        <Clock size={14} className={timerState.isActive ? "text-[#22D3EE] animate-pulse" : "text-slate-500"} />
        <span className="text-slate-500 font-black text-[9px] uppercase tracking-[0.3em]">Break Timer</span>
      </div>

      <div className={`text-5xl font-mono font-bold mb-6 text-center tracking-tighter transition-colors ${displaySeconds >= 3600 ? 'text-red-500' : 'text-[#22D3EE] drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]'}`}>
        {formatTime(displaySeconds)}
      </div>

      <div className="space-y-3 relative z-10">
        <button 
          onClick={toggleTimer}
          className={`w-full py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center gap-2 ${timerState.isActive ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' : 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40'}`}
        >
          {timerState.isActive ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          {timerState.isActive ? 'Pausar' : 'Iniciar'}
        </button>
        
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={handleReset}
            className="flex items-center justify-center gap-2 py-3 rounded-2xl font-black text-[9px] uppercase tracking-widest bg-[#0B1120] text-slate-400 border border-slate-800 hover:text-[#22D3EE] hover:border-cyan-500/30 transition-all"
          >
            <RotateCcw size={14} /> Zerar
          </button>
          <button 
            onClick={handleDelete}
            className="flex items-center justify-center gap-2 py-3 rounded-2xl font-black text-[9px] uppercase tracking-widest bg-red-950/20 text-red-500 border border-red-900/20 hover:bg-red-600 hover:text-white transition-all"
          >
            <Trash2 size={14} /> Excluir
          </button>
        </div>
      </div>
    </div>
  );
};
