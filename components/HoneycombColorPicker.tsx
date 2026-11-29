
import React, { useState } from 'react';
import { X } from 'lucide-react';

interface HoneycombColorPickerProps {
  currentColor: string;
  onSelect: (color: string) => void;
  onClose: () => void;
  title: string;
}

const HONEYCOMB_COLORS = [
  // Red/Pink/Purple section
  "#400000", "#600000", "#800000", "#a00000", "#c00000", "#e00000", "#ff0000",
  "#ff4040", "#ff6060", "#ff8080", "#ffa0a0", "#ffc0c0", "#ffe0e0",
  // Orange/Yellow
  "#402000", "#603000", "#804000", "#a05000", "#c06000", "#e07000", "#ff8000",
  "#ff9020", "#ffa040", "#ffb060", "#ffc080", "#ffd0a0", "#ffe0c0",
  "#404000", "#606000", "#808000", "#a0a000", "#c0c000", "#e0e000", "#ffff00",
  "#ffff40", "#ffff60", "#ffff80", "#ffffa0", "#ffffc0", "#ffffe0",
  // Green section
  "#004000", "#006000", "#008000", "#00a000", "#00c000", "#00e000", "#00ff00",
  "#40ff40", "#60ff60", "#80ff80", "#a0ffa0", "#c0ffc0", "#e0ffe0",
  "#004040", "#006060", "#008080", "#00a0a0", "#00c0c0", "#00e0e0", "#00ffff",
  "#40ffff", "#60ffff", "#80ffff", "#a0ffff", "#c0ffff", "#e0ffff",
  // Blue section
  "#000040", "#000060", "#000080", "#0000a0", "#0000c0", "#0000e0", "#0000ff",
  "#4040ff", "#6060ff", "#8080ff", "#a0a0ff", "#c0c0ff", "#e0e0ff",
  "#400040", "#600060", "#800080", "#a000a0", "#c000c0", "#e000e0", "#ff00ff",
  "#ff40ff", "#ff60ff", "#ff80ff", "#ffa0ff", "#ffc0ff", "#ffe0ff",
  // Additional shades to fill the honeycomb look
  "#800040", "#a02060", "#c04080", "#e060a0", "#ff80c0", "#804040", "#404080",
  "#008040", "#408080", "#8080ff", "#40ff80", "#80ff00", "#0080ff", "#ff0080",
  "#ff80ff", "#8000ff", "#00ff80", "#80ffff", "#ffff80", "#ff8000", "#008000"
];

const GRAYSCALE = [
  "#ffffff", "#f0f0f0", "#e0e0e0", "#d0d0d0", "#c0c0c0", "#b0b0b0", "#a0a0a0", 
  "#808080", "#606060", "#404060", "#303030", "#202020", "#101010", "#000000"
];

const HoneycombColorPicker: React.FC<HoneycombColorPickerProps> = ({ currentColor, onSelect, onClose, title }) => {
  const [selected, setSelected] = useState(currentColor);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#f0f0f0] rounded-sm shadow-2xl border border-slate-300 w-[420px] p-4 flex flex-col font-sans select-none">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 border-b pb-2 border-slate-300">
          <h3 className="text-sm font-medium text-slate-700">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-red-500 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-4">
          <button className="px-4 py-1.5 bg-white border border-b-0 border-slate-300 text-xs font-medium rounded-t-sm">Padrão</button>
          <button className="px-4 py-1.5 hover:bg-slate-100 text-xs text-slate-500 rounded-t-sm">Personalizar</button>
        </div>

        <div className="flex gap-6 bg-white border border-slate-300 p-4 shadow-inner">
          <div className="flex-1 flex flex-col items-center">
            <span className="text-[11px] text-slate-600 self-start mb-2">Cores:</span>
            
            {/* Hexagonal Grid Layout Simulation */}
            <div className="grid grid-cols-10 gap-0.5 w-fit">
              {HONEYCOMB_COLORS.slice(0, 80).map((color, i) => (
                <div
                  key={i}
                  onClick={() => setSelected(color)}
                  className={`w-6 h-6 cursor-pointer border hover:scale-110 transition-transform ${selected === color ? 'border-black z-10 scale-110 ring-2 ring-white' : 'border-transparent'}`}
                  style={{ 
                    backgroundColor: color,
                    clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
                  }}
                />
              ))}
            </div>

            {/* Grayscale Bar */}
            <div className="mt-6 flex gap-0.5">
              {GRAYSCALE.map((color, i) => (
                <div
                  key={i}
                  onClick={() => setSelected(color)}
                  className={`w-5 h-5 cursor-pointer border hover:z-10 ${selected === color ? 'border-black scale-110 ring-1 ring-white' : 'border-slate-200'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Side Panel Preview */}
          <div className="w-24 flex flex-col items-center gap-8 pt-4">
            <div className="flex flex-col gap-2">
              <button onClick={() => onSelect(selected)} className="w-full py-1.5 px-4 bg-[#e1e1e1] border border-slate-400 text-xs hover:bg-[#d0d0d0] active:bg-[#c0c0c0] shadow-sm">OK</button>
              <button onClick={onClose} className="w-full py-1.5 px-4 bg-[#e1e1e1] border border-slate-400 text-xs hover:bg-[#d0d0d0] shadow-sm">Cancelar</button>
            </div>

            <div className="flex flex-col items-center gap-1 w-full">
              <span className="text-[10px] text-slate-500 uppercase font-bold">Nova</span>
              <div className="w-16 h-16 border border-slate-400" style={{ backgroundColor: selected }} />
              <div className="w-16 h-16 border border-slate-400 mt-[-1px]" style={{ backgroundColor: currentColor }} />
              <span className="text-[10px] text-slate-500 uppercase font-bold">Atual</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HoneycombColorPicker;
