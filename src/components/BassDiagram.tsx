import { motion } from 'motion/react';
import { ChordData } from '../types';
import { audioService } from '../services/audioService';
import { Play } from 'lucide-react';

interface BassDiagramProps {
  chord: ChordData;
}

export default function BassDiagram({ chord }: BassDiagramProps) {
  const strings = [4, 3, 2, 1]; // E, A, D, G
  const stringNames = ['E', 'A', 'D', 'G'];
  const frets = [0, 1, 2, 3, 4, 5];

  const handlePlayRoot = () => {
    if (chord.bassPositions) {
      audioService.playBassRoot(chord.bassPositions);
    }
  };

  const handlePlayNote = (fret: number, string: number) => {
    audioService.playBassNote(fret, 4 - string);
  };

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-3xl border border-gray-100 shadow-sm print:shadow-none print:border-none print:p-0">
      <div className="w-full flex justify-between items-center mb-8">
        <div className="text-left">
          <h3 className="text-3xl font-black tracking-tighter text-gray-900">{chord.name}</h3>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-500 mt-1">Bas-toner</p>
        </div>
        <button
          onClick={handlePlayRoot}
          className="w-12 h-12 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center transition-all shadow-lg shadow-emerald-100 print:hidden"
          title="Lyssna på tonen"
        >
          <Play size={20} fill="currentColor" />
        </button>
      </div>

      <div className="relative">
        {/* Fretboard */}
        <div 
          className="relative border-2 border-gray-200 rounded-sm overflow-hidden bg-slate-50 shadow-sm" 
          style={{ 
            width: '200px', 
            height: '300px'
          }}
        >
          {/* Fret Markers (Inlays) */}
          {[3, 5].map(fretNum => (
            <div
              key={`inlay-${fretNum}`}
              className="absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-gray-200 rounded-full"
              style={{ top: `${((fretNum - 0.5) / 5) * 100}%` }}
            />
          ))}

          {/* Nut */}
          <div className="absolute top-0 left-0 right-0 h-3 bg-gray-800 shadow-sm z-10" />

          {/* Frets */}
          {frets.map((fret) => (
            <div
              key={fret}
              className="absolute left-0 right-0 h-1 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 shadow-sm z-10"
              style={{ top: `${(fret / 5) * 100}%` }}
            />
          ))}

          {/* Strings */}
          <div className="absolute inset-0 flex justify-between px-4 z-20">
            {strings.map((s, i) => (
              <div key={s} className="relative h-full flex flex-col items-center">
                {/* String Line */}
                <div 
                  className="absolute top-0 bottom-0 bg-gradient-to-r from-slate-400 via-slate-300 to-slate-400 shadow-sm cursor-pointer hover:from-emerald-400 hover:to-emerald-600 transition-colors" 
                  style={{ width: `${4 + (3 - i) * 1.2}px`, left: '50%', transform: 'translateX(-50%)' }} 
                  onClick={() => handlePlayNote(0, s)} // Play open string on click
                />
                
                {/* Markers */}
                {chord.bassPositions?.filter(p => p.string === s).map((pos, idx) => (
                  <motion.div
                    key={`${s}-${pos.fret}-${idx}`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlayNote(pos.fret, s);
                    }}
                    className={`
                      absolute w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-10 cursor-pointer hover:scale-110 transition-transform
                      ${pos.fret === 0 ? 'bg-emerald-100 text-emerald-700 -top-4 border-2 border-emerald-500' : 'bg-gray-900 text-white'}
                    `}
                    style={{ 
                      top: pos.fret === 0 ? '-20px' : `${((pos.fret - 0.5) / 5) * 100}%`,
                      transform: 'translateY(-50%)'
                    }}
                  >
                    {/* No finger number */}
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* String Labels (Bottom) */}
        <div className="absolute -bottom-6 left-0 right-0 flex justify-between px-4">
          {stringNames.map((name) => (
            <div key={name} className="w-8 text-center text-[10px] font-bold font-mono text-gray-400">
              {name}
            </div>
          ))}
        </div>

        {/* Fret Numbers */}
        <div className="absolute -left-6 top-0 bottom-0 flex flex-col justify-around py-0">
          {[1, 2, 3, 4, 5].map(n => (
            <span key={n} className="text-[11px] font-bold font-mono text-gray-400">{n}</span>
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 w-full print:hidden">
        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Stämning</p>
          <p className="text-sm font-mono font-bold text-gray-700">E - A - D - G</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Typ</p>
          <p className="text-sm font-mono font-bold text-gray-700">4-strängad</p>
        </div>
      </div>
    </div>
  );
}
