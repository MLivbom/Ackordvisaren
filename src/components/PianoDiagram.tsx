import React from 'react';
import { ChordData } from '../types';
import { motion } from 'motion/react';
import { audioService } from '../services/audioService';
import { Play } from 'lucide-react';

interface PianoDiagramProps {
  chord: ChordData;
}

const PianoDiagram: React.FC<PianoDiagramProps> = ({ chord }) => {
  const keysToShow = 8; // One octave
  const width = 240; // Smaller width
  const height = 100; // Slightly shorter
  const whiteKeyWidth = width / keysToShow;
  
  // Find the root note (first note in pianoKeys)
  const rootNote = chord.pianoKeys[0] || 0;
  
  // Map note (0-11) to white key index in octave (0-6)
  const noteToWhiteIdxMap = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];
  const startWhiteIdx = Math.floor(rootNote / 12) * 7 + noteToWhiteIdxMap[rootNote % 12];
  
  const whiteKeys = Array.from({ length: keysToShow }, (_, i) => startWhiteIdx + i);

  const handlePlayChord = () => {
    audioService.playPianoChord(chord.pianoKeys);
  };

  const handlePlayNote = (note: number) => {
    audioService.playPianoNote(note);
  };

  // Map absolute white key index to absolute note index
  const getNoteFromWhiteKey = (whiteIdx: number) => {
    const octave = Math.floor(whiteIdx / 7);
    const idx = ((whiteIdx % 7) + 7) % 7;
    const noteInOctave = [0, 2, 4, 5, 7, 9, 11][idx];
    return noteInOctave + octave * 12;
  };

  // Map absolute white key index to its corresponding black key note index
  const getNoteFromBlackKey = (whiteIdx: number) => {
    const octave = Math.floor(whiteIdx / 7);
    const idx = ((whiteIdx % 7) + 7) % 7;
    const noteInOctave = [1, 3, -1, 6, 8, 10, -1][idx];
    return noteInOctave === -1 ? -1 : noteInOctave + octave * 12;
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
      
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
        {/* White Keys */}
        {whiteKeys.map((whiteIdx, i) => {
          const noteIndex = getNoteFromWhiteKey(whiteIdx);
          const noteName = ['C', 'D', 'E', 'F', 'G', 'A', 'B'][whiteIdx % 7];
          return (
            <g key={`white-group-${whiteIdx}`}>
              <rect
                x={i * whiteKeyWidth}
                y={0}
                width={whiteKeyWidth}
                height={height}
                fill="white"
                stroke="#d1d1d1"
                strokeWidth="1"
                className="cursor-pointer hover:fill-gray-50 transition-colors"
                onClick={() => handlePlayNote(noteIndex)}
              />
              <text
                x={i * whiteKeyWidth + whiteKeyWidth / 2}
                y={height - 5}
                textAnchor="middle"
                fontSize="8"
                className="fill-gray-400 font-bold pointer-events-none"
              >
                {noteName}
              </text>
            </g>
          );
        })}

        {/* Partial Black Key at Left Edge */}
        {(() => {
          const firstWhiteIdx = whiteKeys[0];
          const prevNoteIndex = getNoteFromBlackKey(firstWhiteIdx - 1);
          if (prevNoteIndex !== -1) {
            return (
              <rect
                x={-whiteKeyWidth * 0.3}
                y={0}
                width={whiteKeyWidth * 0.6}
                height={height * 0.6}
                fill="#1a1a1a"
                rx="2"
                className="pointer-events-none"
              />
            );
          }
          return null;
        })()}

        {/* Black Keys */}
        {whiteKeys.map((whiteIdx, i) => {
          const noteIndex = getNoteFromBlackKey(whiteIdx);
          const noteName = ['C#', 'D#', '', 'F#', 'G#', 'Bb', ''][whiteIdx % 7];
          // Only render black key if it's not the last key or if we have space
          if (noteIndex !== -1 && i < keysToShow - 1) {
            return (
              <g key={`black-group-${whiteIdx}`}>
                <rect
                  x={(i + 1) * whiteKeyWidth - (whiteKeyWidth * 0.3)}
                  y={0}
                  width={whiteKeyWidth * 0.6}
                  height={height * 0.6}
                  fill="#1a1a1a"
                  rx="2"
                  className="cursor-pointer hover:fill-gray-800 transition-colors"
                  onClick={() => handlePlayNote(noteIndex)}
                />
                <text
                  x={(i + 1) * whiteKeyWidth}
                  y={-5}
                  textAnchor="middle"
                  fontSize="7"
                  className="fill-gray-400 font-bold pointer-events-none"
                >
                  {noteName}
                </text>
              </g>
            );
          }
          return null;
        })}

        {/* Partial Black Key at Right Edge */}
        {(() => {
          const lastWhiteIdx = whiteKeys[whiteKeys.length - 1];
          const nextNoteIndex = getNoteFromBlackKey(lastWhiteIdx);
          if (nextNoteIndex !== -1) {
            return (
              <rect
                x={width - (whiteKeyWidth * 0.3)}
                y={0}
                width={whiteKeyWidth * 0.6}
                height={height * 0.6}
                fill="#1a1a1a"
                rx="2"
                className="pointer-events-none"
              />
            );
          }
          return null;
        })()}

        {/* Markers */}
        {chord.pianoKeys.map((note, idx) => {
          const octave = Math.floor(note / 12);
          const noteInOctave = note % 12;
          
          const whiteNoteMap: { [key: number]: number } = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 };
          const blackNoteMap: { [key: number]: number } = { 1: 0, 3: 1, 6: 3, 8: 4, 10: 5 };
          
          let x = -1;
          let y = height - 20;

          if (whiteNoteMap[noteInOctave] !== undefined) {
            const whiteIdx = whiteNoteMap[noteInOctave] + octave * 7;
            const relativeIdx = whiteIdx - startWhiteIdx;
            if (relativeIdx >= 0 && relativeIdx < keysToShow) {
              x = relativeIdx * whiteKeyWidth + whiteKeyWidth / 2;
            }
          } else if (blackNoteMap[noteInOctave] !== undefined) {
            const blackIdx = blackNoteMap[noteInOctave] + octave * 7;
            const relativeIdx = blackIdx - startWhiteIdx;
            if (relativeIdx >= 0 && relativeIdx < keysToShow - 1) {
              x = (relativeIdx + 1) * whiteKeyWidth;
              y = height * 0.45;
            }
          }

          if (x === -1) return null;

          return (
            <motion.circle
              key={`note-${idx}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              cx={x}
              cy={y}
              r="6"
              fill="#10b981"
              className="shadow-sm cursor-pointer pointer-events-none"
            />
          );
        })}
      </svg>
      
      <div className="mt-8 text-center print:hidden">
        <p className="text-xs text-gray-500">Klicka på tangenterna för att lyssna</p>
      </div>
    </div>
  );
};

export default PianoDiagram;
