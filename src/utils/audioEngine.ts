// Nostalgic Web Audio synthesis engine for 00s లో
// Generates warm, atmospheric 2000s melodic acoustic chord arpeggios & vinyl nostalgia

class NostalgicAudioEngine {
  private ctx: AudioContext | null = null;
  private isRunning: boolean = false;
  private intervalId: any = null;
  private gainNode: GainNode | null = null;
  private currentTone: string = 'guitar';
  private currentBpm: number = 84;
  private vinylNoiseNode: AudioBufferSourceNode | null = null;
  private vinylGain: GainNode | null = null;

  private noteFrequencies: { [key: string]: number[] } = {
    // E major / C# minor emotional chords typical in Ye Maaya Chesave & DSP melodies
    progression1: [329.63, 392.0, 440.0, 493.88, 587.33, 659.25], // E4, G4, A4, B4, D5, E5
    progression2: [261.63, 329.63, 392.0, 523.25, 587.33, 659.25], // C4, E4, G4, C5, D5, E5
    progression3: [220.0, 261.63, 329.63, 440.0, 523.25, 659.25], // A3, C4, E4, A4, C5, E5
    progression4: [293.66, 369.99, 440.0, 587.33, 739.99, 880.0], // D4, F#4, A4, D5, F#5, A5
  };

  private step: number = 0;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.gainNode = this.ctx.createGain();
        this.gainNode.gain.setValueAtTime(0.3, this.ctx.currentTime);
        this.gainNode.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(vol: number) {
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(Math.max(0, Math.min(1, vol)) * 0.4, this.ctx.currentTime);
    }
  }

  public start(tone: string = 'guitar', bpm: number = 86) {
    this.initContext();
    if (!this.ctx || !this.gainNode) return;
    this.currentTone = tone;
    this.currentBpm = bpm;
    this.isRunning = true;

    this.startVinylHaze();

    const intervalMs = (60 / this.currentBpm) * 500; // 8th note rhythm
    clearInterval(this.intervalId);

    this.intervalId = setInterval(() => {
      if (!this.isRunning || !this.ctx || !this.gainNode) return;
      this.playPluckNote();
      this.step = (this.step + 1) % 16;
    }, intervalMs);
  }

  public stop() {
    this.isRunning = false;
    clearInterval(this.intervalId);
    this.stopVinylHaze();
  }

  private startVinylHaze() {
    if (!this.ctx || this.vinylNoiseNode) return;
    try {
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        // Soft pink noise for warm tape/vinyl hiss
        const white = Math.random() * 2 - 1;
        data[i] = white * 0.015;
      }

      this.vinylNoiseNode = this.ctx.createBufferSource();
      this.vinylNoiseNode.buffer = buffer;
      this.vinylNoiseNode.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1800, this.ctx.currentTime);

      this.vinylGain = this.ctx.createGain();
      this.vinylGain.gain.setValueAtTime(0.08, this.ctx.currentTime);

      this.vinylNoiseNode.connect(filter);
      filter.connect(this.vinylGain);
      this.vinylGain.connect(this.ctx.destination);
      this.vinylNoiseNode.start();
    } catch {
      // Audio buffer fallback
    }
  }

  private stopVinylHaze() {
    if (this.vinylNoiseNode) {
      try {
        this.vinylNoiseNode.stop();
        this.vinylNoiseNode.disconnect();
      } catch {
        // ignore
      }
      this.vinylNoiseNode = null;
    }
  }

  private playPluckNote() {
    if (!this.ctx || !this.gainNode) return;
    const now = this.ctx.currentTime;

    const chords = [
      this.noteFrequencies.progression1,
      this.noteFrequencies.progression3,
      this.noteFrequencies.progression2,
      this.noteFrequencies.progression4,
    ];
    const currentChordIndex = Math.floor(this.step / 4) % 4;
    const currentChord = chords[currentChordIndex];
    const noteIndex = this.step % currentChord.length;
    const freq = currentChord[noteIndex];

    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    if (this.currentTone === 'flute') {
      osc.type = 'sine';
      noteGain.gain.setValueAtTime(0, now);
      noteGain.gain.linearRampToValueAtTime(0.2, now + 0.12);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    } else if (this.currentTone === 'piano') {
      osc.type = 'triangle';
      noteGain.gain.setValueAtTime(0.25, now);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    } else if (this.currentTone === 'synth') {
      osc.type = 'sawtooth';
      const biquad = this.ctx.createBiquadFilter();
      biquad.type = 'lowpass';
      biquad.frequency.setValueAtTime(1200, now);
      biquad.frequency.exponentialRampToValueAtTime(400, now + 0.6);
      osc.connect(biquad);
      biquad.connect(noteGain);
      noteGain.gain.setValueAtTime(0.18, now);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      noteGain.connect(this.gainNode);
      osc.start(now);
      osc.stop(now + 0.9);
      return;
    } else {
      // Warm acoustic guitar pluck
      osc.type = 'sine';
      noteGain.gain.setValueAtTime(0.28, now);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
    }

    osc.frequency.setValueAtTime(freq, now);
    osc.connect(noteGain);
    noteGain.connect(this.gainNode);

    osc.start(now);
    osc.stop(now + 1.1);
  }
}

export const audioEngine = new NostalgicAudioEngine();
