import { ChordData } from './types';

export const COMMON_CHORDS: ChordData[] = [
  // C
  {
    name: 'C dur',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 2, finger: 2 },
      { string: 3, fret: 0 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [0, 4, 7, 12],
    bassPositions: [
      { string: 3, fret: 3 }, // A-string fret 3
      { string: 1, fret: 5 }, // G-string fret 5
    ],
  },
  {
    name: 'C moll',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 3, finger: 1 },
      { string: 4, fret: 5, finger: 3 },
      { string: 3, fret: 5, finger: 4 },
      { string: 2, fret: 4, finger: 2 },
      { string: 1, fret: 3, finger: 1 },
    ],
    pianoKeys: [0, 3, 7, 12],
    barre: { fret: 3, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 3 },
      { string: 1, fret: 5 },
    ],
  },
  {
    name: 'C7',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 2, finger: 2 },
      { string: 3, fret: 3, finger: 4 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [0, 4, 7, 10],
    bassPositions: [
      { string: 3, fret: 3 },
      { string: 1, fret: 5 },
    ],
  },
  {
    name: 'Cmaj7',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 2, finger: 2 },
      { string: 3, fret: 0 },
      { string: 2, fret: 0 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [0, 4, 7, 11],
    bassPositions: [
      { string: 3, fret: 3 },
    ],
  },
  {
    name: 'Cm7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 3, finger: 1 },
      { string: 4, fret: 5, finger: 3 },
      { string: 3, fret: 3, finger: 1 },
      { string: 2, fret: 4, finger: 2 },
      { string: 1, fret: 3, finger: 1 },
    ],
    pianoKeys: [0, 3, 7, 10],
    barre: { fret: 3, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 3 },
    ],
  },
  {
    name: 'Csus4',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 3, finger: 4 },
      { string: 3, fret: 0 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [0, 5, 7, 12],
    barre: { fret: 1, fromString: 2, toString: 1 },
    bassPositions: [
      { string: 3, fret: 3 },
    ],
  },
  {
    name: 'Csus2',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 0 },
      { string: 3, fret: 0 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: -1 },
    ],
    pianoKeys: [0, 2, 7, 12],
    bassPositions: [
      { string: 3, fret: 3 },
    ],
  },
  // C# / Db
  {
    name: 'C# dur (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 4, finger: 1 },
      { string: 4, fret: 6, finger: 2 },
      { string: 3, fret: 6, finger: 3 },
      { string: 2, fret: 6, finger: 4 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [1, 5, 8, 13],
    barre: { fret: 4, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 4 }, // A-string fret 4
    ],
  },
  {
    name: 'C# moll (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 4, finger: 1 },
      { string: 4, fret: 6, finger: 3 },
      { string: 3, fret: 6, finger: 4 },
      { string: 2, fret: 5, finger: 2 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [1, 4, 8, 13],
    barre: { fret: 4, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 4 },
    ],
  },
  {
    name: 'C#7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 4, finger: 1 },
      { string: 4, fret: 6, finger: 3 },
      { string: 3, fret: 4, finger: 1 },
      { string: 2, fret: 6, finger: 4 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [1, 5, 8, 11],
    barre: { fret: 4, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 4 },
    ],
  },
  {
    name: 'C#maj7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 4, finger: 1 },
      { string: 4, fret: 6, finger: 3 },
      { string: 3, fret: 5, finger: 2 },
      { string: 2, fret: 6, finger: 4 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [1, 5, 8, 12],
    barre: { fret: 4, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 4 },
    ],
  },
  {
    name: 'C#m7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 4, finger: 1 },
      { string: 4, fret: 6, finger: 3 },
      { string: 3, fret: 4, finger: 1 },
      { string: 2, fret: 5, finger: 2 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [1, 4, 8, 11],
    barre: { fret: 4, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 4 },
    ],
  },
  // D
  {
    name: 'D dur',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 0 },
      { string: 3, fret: 2, finger: 1 },
      { string: 2, fret: 3, finger: 3 },
      { string: 1, fret: 2, finger: 2 },
    ],
    pianoKeys: [2, 6, 9, 14],
    bassPositions: [
      { string: 2, fret: 0 }, // D-string fret 0
      { string: 3, fret: 5 }, // A-string fret 5
    ],
  },
  {
    name: 'D moll',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 0 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 3, finger: 3 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [2, 5, 9, 14],
    bassPositions: [
      { string: 2, fret: 0 },
      { string: 3, fret: 5 },
    ],
  },
  {
    name: 'D7',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 0 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 2, finger: 3 },
    ],
    pianoKeys: [2, 6, 9, 12],
    bassPositions: [
      { string: 2, fret: 0 },
      { string: 3, fret: 5 },
    ],
  },
  {
    name: 'Dmaj7',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 0 },
      { string: 3, fret: 2, finger: 1 },
      { string: 2, fret: 2, finger: 1 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [2, 6, 9, 13],
    barre: { fret: 2, fromString: 3, toString: 1 },
    bassPositions: [
      { string: 2, fret: 0 },
    ],
  },
  {
    name: 'Dm7',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 0 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [2, 5, 9, 12],
    barre: { fret: 1, fromString: 2, toString: 1 },
    bassPositions: [
      { string: 2, fret: 0 },
    ],
  },
  {
    name: 'Dsus4',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 0 },
      { string: 3, fret: 2, finger: 1 },
      { string: 2, fret: 3, finger: 3 },
      { string: 1, fret: 3, finger: 4 },
    ],
    pianoKeys: [2, 7, 9, 14],
    bassPositions: [
      { string: 2, fret: 0 },
    ],
  },
  {
    name: 'Dsus2',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 0 },
      { string: 3, fret: 2, finger: 1 },
      { string: 2, fret: 3, finger: 3 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [2, 4, 9, 14],
    bassPositions: [
      { string: 2, fret: 0 },
    ],
  },
  // D# / Eb
  {
    name: 'D# dur (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 6, finger: 1 },
      { string: 4, fret: 8, finger: 2 },
      { string: 3, fret: 8, finger: 3 },
      { string: 2, fret: 8, finger: 4 },
      { string: 1, fret: 6, finger: 1 },
    ],
    pianoKeys: [3, 7, 10, 15],
    barre: { fret: 6, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 2, fret: 1 }, // D-string fret 1
    ],
  },
  {
    name: 'D# moll (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 6, finger: 1 },
      { string: 4, fret: 8, finger: 3 },
      { string: 3, fret: 8, finger: 4 },
      { string: 2, fret: 7, finger: 2 },
      { string: 1, fret: 6, finger: 1 },
    ],
    pianoKeys: [3, 6, 10, 15],
    barre: { fret: 6, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 2, fret: 1 },
    ],
  },
  {
    name: 'D#7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 6, finger: 1 },
      { string: 4, fret: 8, finger: 3 },
      { string: 3, fret: 6, finger: 1 },
      { string: 2, fret: 8, finger: 4 },
      { string: 1, fret: 6, finger: 1 },
    ],
    pianoKeys: [3, 7, 10, 13],
    barre: { fret: 6, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 2, fret: 1 },
    ],
  },
  {
    name: 'D#maj7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 6, finger: 1 },
      { string: 4, fret: 8, finger: 3 },
      { string: 3, fret: 7, finger: 2 },
      { string: 2, fret: 8, finger: 4 },
      { string: 1, fret: 6, finger: 1 },
    ],
    pianoKeys: [3, 7, 10, 14],
    barre: { fret: 6, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 2, fret: 1 },
    ],
  },
  {
    name: 'D#m7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 6, finger: 1 },
      { string: 4, fret: 8, finger: 3 },
      { string: 3, fret: 6, finger: 1 },
      { string: 2, fret: 7, finger: 2 },
      { string: 1, fret: 6, finger: 1 },
    ],
    pianoKeys: [3, 6, 10, 13],
    barre: { fret: 6, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 2, fret: 1 },
    ],
  },
  // E
  {
    name: 'E dur',
    positions: [
      { string: 6, fret: 0 },
      { string: 5, fret: 2, finger: 2 },
      { string: 4, fret: 2, finger: 3 },
      { string: 3, fret: 1, finger: 1 },
      { string: 2, fret: 0 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [4, 8, 11, 16],
    bassPositions: [
      { string: 4, fret: 0 }, // E-string fret 0
      { string: 2, fret: 2 }, // D-string fret 2
    ],
  },
  {
    name: 'E moll',
    positions: [
      { string: 6, fret: 0 },
      { string: 5, fret: 2, finger: 2 },
      { string: 4, fret: 2, finger: 3 },
      { string: 3, fret: 0 },
      { string: 2, fret: 0 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [4, 7, 11, 16],
    bassPositions: [
      { string: 4, fret: 0 },
      { string: 2, fret: 2 },
    ],
  },
  {
    name: 'E7',
    positions: [
      { string: 6, fret: 0 },
      { string: 5, fret: 2, finger: 2 },
      { string: 4, fret: 0 },
      { string: 3, fret: 1, finger: 1 },
      { string: 2, fret: 0 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [4, 8, 11, 14],
    bassPositions: [
      { string: 4, fret: 0 },
      { string: 2, fret: 2 },
    ],
  },
  {
    name: 'Emaj7',
    positions: [
      { string: 6, fret: 0 },
      { string: 5, fret: 2, finger: 2 },
      { string: 4, fret: 1, finger: 1 },
      { string: 3, fret: 1, finger: 1 },
      { string: 2, fret: 0 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [4, 8, 11, 15],
    bassPositions: [
      { string: 4, fret: 0 },
    ],
  },
  {
    name: 'Em7',
    positions: [
      { string: 6, fret: 0 },
      { string: 5, fret: 2, finger: 2 },
      { string: 4, fret: 0 },
      { string: 3, fret: 0 },
      { string: 2, fret: 0 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [4, 7, 11, 14],
    bassPositions: [
      { string: 4, fret: 0 },
    ],
  },
  {
    name: 'Esus4',
    positions: [
      { string: 6, fret: 0 },
      { string: 5, fret: 2, finger: 2 },
      { string: 4, fret: 2, finger: 3 },
      { string: 3, fret: 2, finger: 4 },
      { string: 2, fret: 0 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [4, 9, 11, 16],
    bassPositions: [
      { string: 4, fret: 0 },
    ],
  },
  {
    name: 'Esus2',
    positions: [
      { string: 6, fret: 0 },
      { string: 5, fret: 2, finger: 1 },
      { string: 4, fret: 4, finger: 3 },
      { string: 3, fret: -1 },
      { string: 2, fret: -1 },
      { string: 1, fret: -1 },
    ],
    pianoKeys: [4, 6, 11, 16],
    bassPositions: [
      { string: 4, fret: 0 },
    ],
  },
  // F
  {
    name: 'F dur (Barré)',
    positions: [
      { string: 6, fret: 1, finger: 1 },
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 3, finger: 4 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [5, 9, 12, 17],
    barre: { fret: 1, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 1 }, // E-string fret 1
      { string: 2, fret: 3 }, // D-string fret 3
    ],
  },
  {
    name: 'F dur (Förenklat)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [5, 9, 12, 17],
    barre: { fret: 1, fromString: 2, toString: 1 },
    bassPositions: [
      { string: 4, fret: 1 },
      { string: 2, fret: 3 },
    ],
  },
  {
    name: 'F moll',
    positions: [
      { string: 6, fret: 1, finger: 1 },
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 3, finger: 4 },
      { string: 3, fret: 1, finger: 1 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [5, 8, 12, 17],
    barre: { fret: 1, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 1 },
      { string: 2, fret: 3 },
    ],
  },
  {
    name: 'F moll (Förenklat)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 1, finger: 1 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [5, 8, 12, 17],
    barre: { fret: 1, fromString: 3, toString: 1 },
    bassPositions: [
      { string: 4, fret: 1 },
      { string: 2, fret: 3 },
    ],
  },
  {
    name: 'F7 (Barré)',
    positions: [
      { string: 6, fret: 1, finger: 1 },
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 1, finger: 1 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [5, 9, 12, 15],
    barre: { fret: 1, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 1 },
      { string: 2, fret: 3 },
    ],
  },
  {
    name: 'Fmaj7',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [5, 9, 12, 16],
    bassPositions: [
      { string: 4, fret: 1 },
    ],
  },
  {
    name: 'Fm7 (Barré)',
    positions: [
      { string: 6, fret: 1, finger: 1 },
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 1, finger: 1 },
      { string: 3, fret: 1, finger: 1 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [5, 8, 12, 15],
    barre: { fret: 1, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 1 },
    ],
  },
  // F# / Gb
  {
    name: 'F# dur (Barré)',
    positions: [
      { string: 6, fret: 2, finger: 1 },
      { string: 5, fret: 4, finger: 3 },
      { string: 4, fret: 4, finger: 4 },
      { string: 3, fret: 3, finger: 2 },
      { string: 2, fret: 2, finger: 1 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [6, 10, 13, 18],
    barre: { fret: 2, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 2 }, // E-string fret 2
      { string: 2, fret: 4 }, // D-string fret 4
    ],
  },
  {
    name: 'F# dur (Förenklat)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 4, finger: 3 },
      { string: 3, fret: 3, finger: 2 },
      { string: 2, fret: 2, finger: 1 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [6, 10, 13, 18],
    barre: { fret: 2, fromString: 2, toString: 1 },
    bassPositions: [
      { string: 4, fret: 2 },
      { string: 2, fret: 4 },
    ],
  },
  {
    name: 'F# moll',
    positions: [
      { string: 6, fret: 2, finger: 1 },
      { string: 5, fret: 4, finger: 3 },
      { string: 4, fret: 4, finger: 4 },
      { string: 3, fret: 2, finger: 1 },
      { string: 2, fret: 2, finger: 1 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [6, 9, 13, 18],
    barre: { fret: 2, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 2 },
      { string: 2, fret: 4 },
    ],
  },
  {
    name: 'F# moll (Förenklat)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 4, finger: 3 },
      { string: 3, fret: 2, finger: 1 },
      { string: 2, fret: 2, finger: 1 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [6, 9, 13, 18],
    barre: { fret: 2, fromString: 3, toString: 1 },
    bassPositions: [
      { string: 4, fret: 2 },
      { string: 2, fret: 4 },
    ],
  },
  {
    name: 'F#7 (Barré)',
    positions: [
      { string: 6, fret: 2, finger: 1 },
      { string: 5, fret: 4, finger: 3 },
      { string: 4, fret: 2, finger: 1 },
      { string: 3, fret: 3, finger: 2 },
      { string: 2, fret: 2, finger: 1 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [6, 10, 13, 16],
    barre: { fret: 2, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 2 },
      { string: 2, fret: 4 },
    ],
  },
  {
    name: 'F#maj7 (Barré)',
    positions: [
      { string: 6, fret: 2, finger: 1 },
      { string: 5, fret: 4, finger: 3 },
      { string: 4, fret: 3, finger: 2 },
      { string: 3, fret: 3, finger: 2 },
      { string: 2, fret: 2, finger: 1 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [6, 10, 13, 17],
    barre: { fret: 2, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 2 },
    ],
  },
  {
    name: 'F#m7 (Barré)',
    positions: [
      { string: 6, fret: 2, finger: 1 },
      { string: 5, fret: 4, finger: 3 },
      { string: 4, fret: 2, finger: 1 },
      { string: 3, fret: 2, finger: 1 },
      { string: 2, fret: 2, finger: 1 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [6, 9, 13, 16],
    barre: { fret: 2, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 2 },
    ],
  },
  // G
  {
    name: 'G dur',
    positions: [
      { string: 6, fret: 3, finger: 3 },
      { string: 5, fret: 2, finger: 2 },
      { string: 4, fret: 0 },
      { string: 3, fret: 0 },
      { string: 2, fret: 0 },
      { string: 1, fret: 3, finger: 4 },
    ],
    pianoKeys: [7, 11, 14, 19],
    bassPositions: [
      { string: 4, fret: 3 }, // E-string fret 3
      { string: 2, fret: 5 }, // D-string fret 5
      { string: 1, fret: 0 }, // G-string fret 0
    ],
  },
  {
    name: 'G moll',
    positions: [
      { string: 6, fret: 3, finger: 1 },
      { string: 5, fret: 5, finger: 3 },
      { string: 4, fret: 5, finger: 4 },
      { string: 3, fret: 3, finger: 1 },
      { string: 2, fret: 3, finger: 1 },
      { string: 1, fret: 3, finger: 1 },
    ],
    pianoKeys: [7, 10, 14, 19],
    barre: { fret: 3, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 3 },
      { string: 2, fret: 5 },
      { string: 1, fret: 0 },
    ],
  },
  {
    name: 'G moll (Förenklat)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 5, finger: 3 },
      { string: 3, fret: 3, finger: 1 },
      { string: 2, fret: 3, finger: 1 },
      { string: 1, fret: 3, finger: 1 },
    ],
    pianoKeys: [7, 10, 14, 19],
    barre: { fret: 3, fromString: 3, toString: 1 },
    bassPositions: [
      { string: 4, fret: 3 },
      { string: 2, fret: 5 },
      { string: 1, fret: 0 },
    ],
  },
  {
    name: 'G7',
    positions: [
      { string: 6, fret: 3, finger: 3 },
      { string: 5, fret: 2, finger: 2 },
      { string: 4, fret: 0 },
      { string: 3, fret: 0 },
      { string: 2, fret: 0 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [7, 11, 14, 17],
    bassPositions: [
      { string: 4, fret: 3 },
      { string: 2, fret: 5 },
      { string: 1, fret: 0 },
    ],
  },
  {
    name: 'Gmaj7',
    positions: [
      { string: 6, fret: 3, finger: 2 },
      { string: 5, fret: 2, finger: 1 },
      { string: 4, fret: 0 },
      { string: 3, fret: 0 },
      { string: 2, fret: 0 },
      { string: 1, fret: 2, finger: 3 },
    ],
    pianoKeys: [7, 11, 14, 18],
    bassPositions: [
      { string: 4, fret: 3 },
    ],
  },
  {
    name: 'Gm7 (Barré)',
    positions: [
      { string: 6, fret: 3, finger: 1 },
      { string: 5, fret: 5, finger: 3 },
      { string: 4, fret: 3, finger: 1 },
      { string: 3, fret: 3, finger: 1 },
      { string: 2, fret: 3, finger: 1 },
      { string: 1, fret: 3, finger: 1 },
    ],
    pianoKeys: [7, 10, 14, 17],
    barre: { fret: 3, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 3 },
    ],
  },
  {
    name: 'Gsus4',
    positions: [
      { string: 6, fret: 3, finger: 3 },
      { string: 5, fret: 3, finger: 4 },
      { string: 4, fret: 0 },
      { string: 3, fret: 0 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 3, finger: 4 },
    ],
    pianoKeys: [7, 12, 14, 19],
    bassPositions: [
      { string: 4, fret: 3 },
    ],
  },
  {
    name: 'Gsus2',
    positions: [
      { string: 6, fret: 3, finger: 2 },
      { string: 5, fret: 0 },
      { string: 4, fret: 0 },
      { string: 3, fret: 0 },
      { string: 2, fret: 3, finger: 3 },
      { string: 1, fret: 3, finger: 4 },
    ],
    pianoKeys: [7, 9, 14, 19],
    bassPositions: [
      { string: 4, fret: 3 },
    ],
  },
  // G# / Ab
  {
    name: 'G# dur (Barré)',
    positions: [
      { string: 6, fret: 4, finger: 1 },
      { string: 5, fret: 6, finger: 3 },
      { string: 4, fret: 6, finger: 4 },
      { string: 3, fret: 5, finger: 2 },
      { string: 2, fret: 4, finger: 1 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [8, 12, 15, 20],
    barre: { fret: 4, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 4 }, // E-string fret 4
      { string: 1, fret: 1 }, // G-string fret 1
    ],
  },
  {
    name: 'G# dur (Förenklat)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 6, finger: 3 },
      { string: 3, fret: 5, finger: 2 },
      { string: 2, fret: 4, finger: 1 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [8, 12, 15, 20],
    barre: { fret: 4, fromString: 2, toString: 1 },
    bassPositions: [
      { string: 4, fret: 4 },
      { string: 1, fret: 1 },
    ],
  },
  {
    name: 'G# moll (Barré)',
    positions: [
      { string: 6, fret: 4, finger: 1 },
      { string: 5, fret: 6, finger: 3 },
      { string: 4, fret: 6, finger: 4 },
      { string: 3, fret: 4, finger: 1 },
      { string: 2, fret: 4, finger: 1 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [8, 11, 15, 20],
    barre: { fret: 4, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 4 },
      { string: 1, fret: 1 },
    ],
  },
  {
    name: 'G# moll (Förenklat)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 6, finger: 3 },
      { string: 3, fret: 4, finger: 1 },
      { string: 2, fret: 4, finger: 1 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [8, 11, 15, 20],
    barre: { fret: 4, fromString: 3, toString: 1 },
    bassPositions: [
      { string: 4, fret: 4 },
      { string: 1, fret: 1 },
    ],
  },
  {
    name: 'G#7 (Barré)',
    positions: [
      { string: 6, fret: 4, finger: 1 },
      { string: 5, fret: 6, finger: 3 },
      { string: 4, fret: 4, finger: 1 },
      { string: 3, fret: 5, finger: 2 },
      { string: 2, fret: 4, finger: 1 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [8, 12, 15, 18],
    barre: { fret: 4, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 4 },
      { string: 1, fret: 1 },
    ],
  },
  {
    name: 'G#maj7 (Barré)',
    positions: [
      { string: 6, fret: 4, finger: 1 },
      { string: 5, fret: 6, finger: 3 },
      { string: 4, fret: 5, finger: 2 },
      { string: 3, fret: 5, finger: 2 },
      { string: 2, fret: 4, finger: 1 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [8, 12, 15, 19],
    barre: { fret: 4, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 4 },
    ],
  },
  {
    name: 'G#m7 (Barré)',
    positions: [
      { string: 6, fret: 4, finger: 1 },
      { string: 5, fret: 6, finger: 3 },
      { string: 4, fret: 4, finger: 1 },
      { string: 3, fret: 4, finger: 1 },
      { string: 2, fret: 4, finger: 1 },
      { string: 1, fret: 4, finger: 1 },
    ],
    pianoKeys: [8, 11, 15, 18],
    barre: { fret: 4, fromString: 6, toString: 1 },
    bassPositions: [
      { string: 4, fret: 4 },
    ],
  },
  // A
  {
    name: 'A dur',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 0 },
      { string: 4, fret: 2, finger: 1 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 2, finger: 3 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [9, 13, 16, 21],
    bassPositions: [
      { string: 4, fret: 5 }, // E-string fret 5
      { string: 3, fret: 0 }, // A-string fret 0
      { string: 1, fret: 2 }, // G-string fret 2
    ],
  },
  {
    name: 'A moll',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 0 },
      { string: 4, fret: 2, finger: 2 },
      { string: 3, fret: 2, finger: 3 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [9, 12, 16, 21],
    bassPositions: [
      { string: 4, fret: 5 },
      { string: 3, fret: 0 },
      { string: 1, fret: 2 },
    ],
  },
  {
    name: 'A7',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 0 },
      { string: 4, fret: 2, finger: 2 },
      { string: 3, fret: 0 },
      { string: 2, fret: 2, finger: 3 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [9, 13, 16, 19],
    bassPositions: [
      { string: 4, fret: 5 },
      { string: 3, fret: 0 },
      { string: 1, fret: 2 },
    ],
  },
  {
    name: 'Amaj7',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 0 },
      { string: 4, fret: 2, finger: 2 },
      { string: 3, fret: 1, finger: 1 },
      { string: 2, fret: 2, finger: 3 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [9, 13, 16, 20],
    bassPositions: [
      { string: 3, fret: 0 },
    ],
  },
  {
    name: 'Am7',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 0 },
      { string: 4, fret: 2, finger: 2 },
      { string: 3, fret: 0 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [9, 12, 16, 19],
    bassPositions: [
      { string: 3, fret: 0 },
    ],
  },
  {
    name: 'Asus4',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 0 },
      { string: 4, fret: 2, finger: 1 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 3, finger: 3 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [9, 14, 16, 21],
    bassPositions: [
      { string: 3, fret: 0 },
    ],
  },
  {
    name: 'Asus2',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 0 },
      { string: 4, fret: 2, finger: 1 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 0 },
      { string: 1, fret: 0 },
    ],
    pianoKeys: [9, 11, 16, 21],
    bassPositions: [
      { string: 3, fret: 0 },
    ],
  },
  // Bb (Bess)
  {
    name: 'Bb dur (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 1, finger: 1 },
      { string: 4, fret: 3, finger: 2 },
      { string: 3, fret: 3, finger: 3 },
      { string: 2, fret: 3, finger: 4 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [10, 14, 17, 22],
    barre: { fret: 1, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 1 }, // A-string fret 1
      { string: 1, fret: 3 }, // G-string fret 3
    ],
  },
  {
    name: 'Bb dur (Förenklat)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 3, finger: 2 },
      { string: 3, fret: 3, finger: 3 },
      { string: 2, fret: 3, finger: 4 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [10, 14, 17, 22],
    bassPositions: [
      { string: 3, fret: 1 },
      { string: 1, fret: 3 },
    ],
  },
  {
    name: 'Bb moll (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 1, finger: 1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 3, finger: 4 },
      { string: 2, fret: 2, finger: 2 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [10, 13, 17, 22],
    barre: { fret: 1, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 1 },
      { string: 1, fret: 3 },
    ],
  },
  {
    name: 'Bb moll (Förenklat)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 3, finger: 4 },
      { string: 2, fret: 2, finger: 2 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [10, 13, 17, 22],
    bassPositions: [
      { string: 3, fret: 1 },
      { string: 1, fret: 3 },
    ],
  },
  {
    name: 'Bb7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 1, finger: 1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 1, finger: 1 },
      { string: 2, fret: 3, finger: 4 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [10, 14, 17, 20],
    barre: { fret: 1, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 1 },
      { string: 1, fret: 3 },
    ],
  },
  {
    name: 'Bbmaj7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 1, finger: 1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 3, finger: 4 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [10, 14, 17, 21],
    barre: { fret: 1, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 1 },
    ],
  },
  {
    name: 'Bbm7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 1, finger: 1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 1, finger: 1 },
      { string: 2, fret: 2, finger: 2 },
      { string: 1, fret: 1, finger: 1 },
    ],
    pianoKeys: [10, 13, 17, 20],
    barre: { fret: 1, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 1 },
    ],
  },
  // B
  {
    name: 'B dur',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 2, finger: 1 },
      { string: 4, fret: 4, finger: 2 },
      { string: 3, fret: 4, finger: 3 },
      { string: 2, fret: 4, finger: 4 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [11, 15, 18, 23],
    barre: { fret: 2, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 2 }, // A-string fret 2
      { string: 1, fret: 4 }, // G-string fret 4
    ],
  },
  {
    name: 'B dur (Förenklat)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 4, finger: 2 },
      { string: 3, fret: 4, finger: 3 },
      { string: 2, fret: 4, finger: 4 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [11, 15, 18, 23],
    bassPositions: [
      { string: 3, fret: 2 },
      { string: 1, fret: 4 },
    ],
  },
  {
    name: 'B moll (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 2, finger: 1 },
      { string: 4, fret: 4, finger: 3 },
      { string: 3, fret: 4, finger: 4 },
      { string: 2, fret: 3, finger: 2 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [11, 14, 18, 23],
    barre: { fret: 2, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 2 },
      { string: 1, fret: 4 },
    ],
  },
  {
    name: 'B7',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 2, finger: 2 },
      { string: 4, fret: 1, finger: 1 },
      { string: 3, fret: 2, finger: 3 },
      { string: 2, fret: 0 },
      { string: 1, fret: 2, finger: 4 },
    ],
    pianoKeys: [11, 15, 18, 21],
    bassPositions: [
      { string: 3, fret: 2 },
      { string: 1, fret: 4 },
    ],
  },
  {
    name: 'B moll (Förenklat)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: -1 },
      { string: 4, fret: 4, finger: 3 },
      { string: 3, fret: 4, finger: 4 },
      { string: 2, fret: 3, finger: 2 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [11, 14, 18, 23],
    bassPositions: [
      { string: 3, fret: 2 },
      { string: 1, fret: 4 },
    ],
  },
  {
    name: 'Bmaj7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 2, finger: 1 },
      { string: 4, fret: 4, finger: 3 },
      { string: 3, fret: 3, finger: 2 },
      { string: 2, fret: 4, finger: 4 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [11, 15, 18, 22],
    barre: { fret: 2, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 2 },
    ],
  },
  {
    name: 'Bm7 (Barré)',
    positions: [
      { string: 6, fret: -1 },
      { string: 5, fret: 2, finger: 1 },
      { string: 4, fret: 4, finger: 3 },
      { string: 3, fret: 2, finger: 1 },
      { string: 2, fret: 3, finger: 2 },
      { string: 1, fret: 2, finger: 1 },
    ],
    pianoKeys: [11, 14, 18, 21],
    barre: { fret: 2, fromString: 5, toString: 1 },
    bassPositions: [
      { string: 3, fret: 2 },
    ],
  },
];
