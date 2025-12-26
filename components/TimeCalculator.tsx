import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import { Button } from './Button';

type ConversionMode = 'H_SEG' | 'MIN_H' | 'SEG_H';

export const TimeCalculator: React.FC = () => {
  const [mode, setMode] = useState<ConversionMode>('H_SEG');
  const [input, setInput] = useState('');
  const [result, setResult] = useState<string>('---');

  const handleCalculate = () => {
    if (!input) return;
    let totalSeconds = 0;
    if (input.includes(':')) {
      const parts = input.split(':').map(Number);
      if (parts.length === 3) totalSeconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
      else if (parts.length === 2) totalSeconds = parts[0] * 60 + parts[1];
    } else {
      totalSeconds = parseFloat(input) || 0;
    }

    const numInput = parseFloat(input);
    switch (mode) {
      case 'H_SEG':
        setResult(`${input.includes(':') ? totalSeconds : (numInput * 3600).toFixed(0)} seg`);
        break;
      case 'MIN_H':
        setResult(`${(totalSeconds / 3600).toFixed(2)} h`);
        break;
      case 'SEG_H':
        setResult(`${(numInput / 3600).toFixed(4)} h`);
        break;
    }
  };

  return (
    <div className="bg-[#151E32] border border-slate-800 rounded-2xl p-6 shadow-lg">
      <div className="flex items-center gap-2 mb-4 border-b border-slate-800/50 pb-2">
        <Clock className="text-cyan-400" size={16} />
        <h3 className="text-white text-sm font-bold uppercase tracking-wider">Tempo</h3>
      </div>

      <div className="grid grid-cols-3 gap-1 mb-4 bg-[#0B1120] p-1 rounded-lg border border-slate-800">
        {(['H_SEG', 'MIN_H', 'SEG_H'] as const).map(m => (
          <button 
            key={m}
            onClick={() => setMode(m)}
            className={`text-[9px] font-black py-2 rounded transition-all ${mode === m ? 'bg-[#1E3A8A] text-white shadow-inner' : 'text-slate-600 hover:text-slate-400'}`}
          >
            {m.replace('_', ' → ')}
          </button>
        ))}
      </div>

      <input 
        type="text" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="1:30"
        className="w-full bg-[#0B1120] border border-slate-800 text-slate-200 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-cyan-500/30 text-center font-mono"
      />

      <Button onClick={handleCalculate} variant="secondary" className="w-full mb-4">
        CALCULAR
      </Button>

      <div className="bg-[#0B1120] rounded-lg p-3 text-center border border-slate-800/50">
        <span className="text-cyan-400 font-mono font-bold text-lg">{result}</span>
      </div>
    </div>
  );
};