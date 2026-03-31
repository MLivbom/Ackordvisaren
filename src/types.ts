export interface ChordPosition {
  string: number; // 1-6 (E-low to E-high)
  fret: number;   // 0-4 (0 = open, -1 = muted)
  finger?: number; // 1-4
}

export interface Barre {
  fret: number;
  fromString: number;
  toString: number;
}

export interface ChordData {
  name: string;
  positions: ChordPosition[];
  pianoKeys: number[]; // MIDI notes or relative indices (0-11 for C-B)
  bassPositions?: ChordPosition[]; // 4-string bass positions (1-4: E, A, D, G)
  baseFret?: number; // Default 1
  barre?: Barre;
}
