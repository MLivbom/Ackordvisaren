class AudioService {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  public async playPluck(fret: number, stringIdx: number) {
    this.init();
    if (!this.ctx) return;

    // Standard tuning frequencies (E2, A2, D3, G3, B3, E4)
    const baseFreqs = [82.41, 110.00, 146.83, 196.00, 246.94, 329.63];
    const freq = baseFreqs[stringIdx] * Math.pow(2, fret / 12);

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.5, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 1.5);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 1.5);
  }

  public async playChord(positions: { string: number; fret: number }[]) {
    this.init();
    if (!this.ctx) return;

    // Play strings with a slight delay to simulate a strum
    positions.forEach((pos, i) => {
      if (pos.fret !== -1) {
        setTimeout(() => {
          this.playPluck(pos.fret, 6 - pos.string);
        }, i * 50);
      }
    });
  }
  public async playPianoNote(noteIndex: number) {
    this.init();
    if (!this.ctx) return;

    // C4 is index 0, frequency 261.63
    const freq = 261.63 * Math.pow(2, noteIndex / 12);

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(0, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.4, this.ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 1.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 1.2);
  }

  public async playPianoChord(notes: number[]) {
    this.init();
    if (!this.ctx) return;

    notes.forEach((note) => {
      this.playPianoNote(note);
    });
  }

  public async playBassNote(fret: number, stringIdx: number) {
    this.init();
    if (!this.ctx) return;

    // Bass tuning frequencies (E1, A1, D2, G2)
    const baseFreqs = [41.20, 55.00, 73.42, 98.00];
    const freq = baseFreqs[stringIdx] * Math.pow(2, fret / 12);

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine'; // Sine for deeper bass sound
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.6, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 2.0);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 2.0);
  }

  public async playBassRoot(positions: { string: number; fret: number }[]) {
    this.init();
    if (!this.ctx) return;

    positions.forEach((pos) => {
      if (pos.fret !== -1) {
        this.playBassNote(pos.fret, 4 - pos.string);
      }
    });
  }
}

export const audioService = new AudioService();
