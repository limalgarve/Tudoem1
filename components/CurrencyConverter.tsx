import React, { useState } from 'react';
import { RefreshCw, ArrowRightLeft } from 'lucide-react';
import { Button } from './Button';

const RATES: Record<string, number> = {
  'USD': 5.43,
  'BRL': 1.0,
  'EUR': 6.39,
  'GBP': 7.29,
  'BTC': 479684
};

export const CurrencyConverter: React.FC = () => {
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('BRL');
  const [amount, setAmount] = useState('1');
  const [result, setResult] = useState<string>('5.39');

  const handleConvert = () => {
    const val = parseFloat(amount);
    if (isNaN(val)) return;

    // Converter para base (BRL) depois para destino
    const inBrl = from === 'BRL' ? val : val * RATES[from];
    const final = to === 'BRL' ? inBrl : inBrl / RATES[to];

    setResult(final.toFixed(2));
  };

  return (
    <div className="bg-[#151e32] border border-slate-800 rounded-2xl p-6 shadow-lg">
      <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
        <RefreshCw className="text-cyan-400" size={18} />
        <h3 className="text-white font-semibold">Câmbio</h3>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <select 
          value={from} 
          onChange={(e) => setFrom(e.target.value)}
          className="bg-[#0f172a] border border-slate-800 text-white text-sm rounded-lg p-2.5 flex-1 focus:outline-none focus:border-cyan-500"
        >
          {Object.keys(RATES).map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        
        <ArrowRightLeft size={16} className="text-slate-500" />

        <select 
          value={to} 
          onChange={(e) => setTo(e.target.value)}
          className="bg-[#0f172a] border border-slate-800 text-white text-sm rounded-lg p-2.5 flex-1 focus:outline-none focus:border-cyan-500"
        >
          {Object.keys(RATES).map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <input 
        type="number" 
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full bg-[#0f172a] border border-slate-800 text-slate-200 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-cyan-500/50"
      />

      <Button onClick={handleConvert} className="w-full mb-4 text-xs py-2 bg-[#102a43] border-slate-700 hover:bg-[#183656]">
        CONVERTER
      </Button>

      <div className="bg-[#0b1120] rounded-lg p-4 text-center">
        <span className="text-cyan-400 font-bold text-xl">{result}</span>
        <span className="text-slate-500 text-xs font-bold ml-2 uppercase">{to}</span>
      </div>
    </div>
  );
};