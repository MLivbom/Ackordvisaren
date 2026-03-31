import React from 'react';
import { ChordData } from '../types';
import { motion } from 'motion/react';
import { audioService } from '../services/audioService';
import { Play } from 'lucide-react';

interface ChordDiagramProps {
  chord: ChordData;
}

const ChordDiagram: React.FC<ChordDiagramProps> = ({ chord }) => {
  const strings = 6;
  const displayFrets = 5;
  
  // Find the range of frets used (excluding open strings)
  const activeFrets = chord.positions
    .filter(p => p.fret > 0)
    .map(p => p.fret);
  
  if (chord.barre) activeFrets.push(chord.barre.fret);
  
  const maxFret = activeFrets.length > 0 ? Math.max(...activeFrets) : 0;
  const minFret = activeFrets.length > 0 ? Math.min(...activeFrets) : 0;
  
  // Determine starting fret. If all frets fit in first 5, start at 1.
  // Otherwise, start so that the highest fret is visible.
  let startFret = 1;
  if (maxFret > displayFrets) {
    startFret = minFret;
  }

  const width = 200;
  const height = 240;
  const margin = 30;
  
  const stringSpacing = (width - 2 * margin) / (strings - 1);
  const fretSpacing = (height - 2 * margin) / displayFrets;

  const stringNames = ['E', 'A', 'D', 'G', 'B', 'E'];

  const handlePlayChord = () => {
    audioService.playChord(chord.positions);
  };

  const handlePlayString = (fret: number, stringIdx: number) => {
    if (fret !== -1) {
      audioService.playPluck(fret, stringIdx);
    }
  };

  return (
    <div className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 print:shadow-none print:border-none print:p-0">
      <div className="w-full flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800">{chord.name}</h3>
        <button
          onClick={handlePlayChord}
          className="w-10 h-10 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center transition-all shadow-lg shadow-emerald-100 print:hidden"
          title="Lyssna på ackordet"
        >
          <Play size={18} fill="currentColor" />
        </button>
      </div>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id="fretGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9ca3af" />
            <stop offset="50%" stopColor="#f3f4f6" />
            <stop offset="100%" stopColor="#9ca3af" />
          </linearGradient>
          <linearGradient id="brassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b8860b" />
            <stop offset="50%" stopColor="#ffd700" />
            <stop offset="100%" stopColor="#b8860b" />
          </linearGradient>
          <linearGradient id="nylonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
        </defs>
        {/* Fretboard Background */}
        <rect 
          x={margin} 
          y={margin} 
          width={width - 2 * margin} 
          height={height - 2 * margin} 
          fill="#f8fafc"
          stroke="#e2e8f0"
          strokeWidth="1"
          rx="2"
        />

        {/* Fret Markers (Inlays) */}
        {[3, 5, 7, 9, 12, 15].map(fretNum => {
          const relativeFret = fretNum - startFret + 1;
          if (relativeFret > 0 && relativeFret <= displayFrets) {
            return (
              <circle
                key={`inlay-${fretNum}`}
                cx={width / 2}
                cy={margin + (relativeFret - 0.5) * fretSpacing}
                r="4"
                fill="#e2e8f0"
                className="pointer-events-none"
              />
            );
          }
          return null;
        })}

        {/* Fret Numbers */}
        {[...Array(displayFrets)].map((_, i) => (
          <text
            key={`fret-num-${i}`}
            x={margin - 18}
            y={margin + (i + 0.5) * fretSpacing}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="11"
            className="fill-gray-400 font-bold font-mono"
          >
            {startFret + i}
          </text>
        ))}

        {/* Frets */}
        {[...Array(displayFrets + 1)].map((_, i) => (
          <line
            key={`fret-${i}`}
            x1={margin - 4}
            y1={margin + i * fretSpacing}
            x2={width - margin + 4}
            y2={margin + i * fretSpacing}
            stroke={i === 0 && startFret === 1 ? "#1f2937" : "#94a3b8"}
            strokeWidth={i === 0 && startFret === 1 ? 8 : 4}
            strokeLinecap="round"
          />
        ))}

        {/* Strings */}
        {[...Array(strings)].map((_, i) => (
          <line
            key={`string-${i}`}
            x1={margin + i * stringSpacing}
            y1={margin}
            x2={margin + i * stringSpacing}
            y2={height - margin}
            stroke={i < 3 ? "#b8860b" : "#e2e8f0"}
            strokeWidth={2.5 + (strings - 1 - i) * 0.8}
            className="cursor-pointer hover:stroke-emerald-400 transition-colors"
            onClick={() => {
              const pos = chord.positions.find(p => 6 - p.string === i);
              if (pos) handlePlayString(pos.fret, i);
            }}
          />
        ))}

        {/* String Labels (Bottom) */}
        {stringNames.map((name, i) => (
          <text
            key={`label-${i}`}
            x={margin + i * stringSpacing}
            y={height - 5}
            textAnchor="middle"
            fontSize="10"
            className="fill-gray-400 font-mono"
          >
            {name}
          </text>
        ))}

        {/* Barre */}
        {chord.barre && (
          <motion.rect
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            x={margin + (6 - chord.barre.fromString) * stringSpacing - 10}
            y={margin + (chord.barre.fret - startFret + 0.5) * fretSpacing - 10}
            width={(chord.barre.fromString - chord.barre.toString) * stringSpacing + 20}
            height={20}
            rx={10}
            className="fill-gray-900/80 pointer-events-none"
          />
        )}

        {/* Dots and Markers */}
        {chord.positions.map((pos, i) => {
          const stringIdx = 6 - pos.string; // Convert string number to index (0-5)
          const x = margin + stringIdx * stringSpacing;
          
          if (pos.fret === -1) {
            // Muted string marker (X)
            return (
              <g key={`muted-${i}`}>
                <line x1={x - 4} y1={margin - 15} x2={x + 4} y2={margin - 7} stroke="#ef4444" strokeWidth="2" />
                <line x1={x + 4} y1={margin - 15} x2={x - 4} y2={margin - 7} stroke="#ef4444" strokeWidth="2" />
              </g>
            );
          }
          
          if (pos.fret === 0) {
            // Open string marker (O)
            return (
              <circle
                key={`open-${i}`}
                cx={x}
                cy={margin - 11}
                r="4"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                className="cursor-pointer"
                onClick={() => handlePlayString(0, stringIdx)}
              />
            );
          }

          // Finger position
          const relativeFret = pos.fret - startFret + 1;
          if (relativeFret < 1 || relativeFret > displayFrets) return null;

          const y = margin + (relativeFret - 0.5) * fretSpacing;
          return (
            <motion.g
              key={`finger-${i}`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="cursor-pointer"
              onClick={() => handlePlayString(pos.fret, stringIdx)}
            >
              <circle
                cx={x}
                cy={y}
                r="10"
                className="fill-gray-900 hover:fill-emerald-600 transition-colors"
              />
              {pos.finger && (
                <text
                  x={x}
                  y={y + 4}
                  textAnchor="middle"
                  fontSize="12"
                  className="fill-white font-bold pointer-events-none"
                >
                  {pos.finger}
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>
      
      <div className="mt-6 grid grid-cols-2 gap-4 w-full print:hidden">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full border-2 border-emerald-500" />
          <span className="text-xs text-gray-500">Öppen sträng</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 text-red-500 flex items-center justify-center font-bold text-xs">X</div>
          <span className="text-xs text-gray-500">Dämpad sträng</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-3 bg-gray-900/80 rounded-full" />
          <span className="text-xs text-gray-500">Barré</span>
        </div>
      </div>
      <p className="mt-4 text-[10px] text-gray-400 font-medium uppercase tracking-widest print:hidden">Klicka på strängarna för att lyssna</p>
    </div>
  );
};

export default ChordDiagram;
