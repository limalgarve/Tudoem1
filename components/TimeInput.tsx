
import React, { useRef, useEffect } from 'react';

interface TimeInputProps {
  time: string;
  value: string;
  index: number;
  onChange: (index: number, value: string) => void;
  onKeyDown: (e: React.KeyboardEvent, index: number) => void;
  inputRef: (el: HTMLInputElement | null) => void;
  isFocus: boolean;
}

export const TimeInput: React.FC<TimeInputProps> = ({ 
  time, 
  value, 
  index, 
  onChange, 
  onKeyDown, 
  inputRef,
  isFocus
}) => {
  const localRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isFocus && localRef.current) {
      localRef.current.focus();
    }
  }, [isFocus]);

  return (
    <div className="flex items-center gap-4 group">
      <div className="w-12 flex-shrink-0">
        <span className="font-mono font-black text-[#22D3EE] text-[11px] tracking-tight group-hover:drop-shadow-[0_0_5px_rgba(34,211,238,0.5)] transition-all">
          {time}
        </span>
      </div>
      <div className="flex-grow">
        <input
          ref={(el) => {
            localRef.current = el;
            inputRef(el);
          }}
          type="text"
          value={value || ''}
          onChange={(e) => onChange(index, e.target.value)}
          onKeyDown={(e) => onKeyDown(e, index)}
          placeholder="..."
          className={`
            w-full bg-[#0B1120] text-slate-100 border border-slate-800/80 rounded-xl px-4 py-2 text-xs 
            focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/20 transition-all 
            placeholder-slate-800 text-center font-bold tracking-wide
          `}
        />
      </div>
    </div>
  );
};
