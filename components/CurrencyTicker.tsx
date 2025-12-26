import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const CURRENCIES = [
  { pair: 'USD', value: '5.432', trend: 'up' },
  { pair: 'EUR', value: '6.396', trend: 'up' },
  { pair: 'GBP', value: '7.299', trend: 'up' },
  { pair: 'JPY', value: '0.0351', trend: 'up' },
  { pair: 'BTC', value: 'R$ 479.684', trend: 'up' },
  { pair: 'ETH', value: 'R$ 16.167,48', trend: 'up' },
];

export const CurrencyTicker: React.FC = () => {
  // Duplicando a lista para garantir um scroll infinito suave
  const items = [...CURRENCIES, ...CURRENCIES, ...CURRENCIES];

  return (
    <div className="w-full bg-[#080c17] border-b border-slate-800 h-10 flex items-center overflow-hidden relative z-50">
      <div className="ticker-container w-full">
        <div className="ticker-track flex items-center gap-12 px-4">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs font-mono font-medium">
              <span className="text-cyan-400">{item.pair}</span>
              <span className="text-slate-200">{item.value}</span>
              {item.trend === 'up' ? (
                <TrendingUp size={12} className="text-emerald-500" />
              ) : (
                <TrendingDown size={12} className="text-red-500" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};