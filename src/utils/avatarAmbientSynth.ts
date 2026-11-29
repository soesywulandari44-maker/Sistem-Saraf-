/**
 * Web Audio API Pentatonic Ambient Synthesizer
 * Inspired by the peaceful kalimba & bamboo flute atmosphere of Avatar: The Last Airbender.
 * Zero external audio files required — works offline in any modern browser.
 */

const TEMPO_MS = 460;

// D minor / F major pentatonic frequencies (Hz)
const NOTE: Record<string, number> = {
  A2: 110.0,
  Bb2: 116.54,
  C3: 130.81,
  D3: 146.83,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  A5: 880.0,
};

interface MelodyStep {
  kalimba?: string;
  bass?: string;
  flute?: string;
  fluteDur?: number;
}

// 32-step serene looping progression inspired by Avatar's Love / Peaceful Nation motifs
const SEQUENCE: MelodyStep[] = [
  { kalimba: 'D5', bass: 'D3', flute: 'A4', fluteDur: 3.2 },
  { kalimba: 'A4' },
  { kalimba: 'F4' },
  { kalimba: 'A4' },
  { kalimba: 'C5' },
  { kalimba: 'A4' },
  { kalimba: 'F4' },
  { kalimba: 'E4' },

  { kalimba: 'D5', bass: 'Bb2', flute: 'F4', fluteDur: 3.2 },
  { kalimba: 'Bb4' },
  { kalimba: 'F4' },
  { kalimba: 'Bb4' },
  { kalimba: 'D5' },
  { kalimba: 'C5' },
  { kalimba: 'Bb4' },
  { kalimba: 'A4' },

  { kalimba: 'C5', bass: 'C3', flute: 'G4', fluteDur: 3.2 },
  { kalimba: 'G4' },
  { kalimba: 'E4' },
  { kalimba: 'G4' },
  { kalimba: 'E5' },
  { kalimba: 'C5' },
  { kalimba: 'G4' },
  { kalimba: 'E4' },

  { kalimba: 'A4', bass: 'A2', flute: 'D5', fluteDur: 3.2 },
  { kalimba: 'F4' },
  { kalimba: 'D4' },
  { kalimba: 'F4' },
  { kalimba: 'A4' },
  { kalimba: 'G4' },
  { kalimba: 'F4' },
  { kalimba: 'E4' },
];

class AvatarAmbientSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private playing = false;
  private volume = 0.45;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      // Gentle ambient delay (echo)
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.36;

      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.24;

      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1450;

      this.delayNode.connect(delayFilter);
      delayFilter.connect(feedback);
      feedback.connect(this.delayNode);

      delayFilter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
  }

  private playKalimba(freq: number, time: number) {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, time);

    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(0.12, time);
    harmGain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.24, time + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0008, time + 1.15);

    osc.connect(env);
    harmonic.connect(harmGain);
    harmGain.connect(env);

    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc.start(time);
    harmonic.start(time);
    osc.stop(time + 1.25);
    harmonic.stop(time + 1.25);
  }

  private playBassPad(freq: number, time: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.14, time + 0.4);
    env.gain.exponentialRampToValueAtTime(0.0008, time + 3.4);

    osc.connect(env);
    env.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + 3.5);
  }

  private playFlute(freq: number, time: number, duration: number) {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    // Subtle vibrato like bamboo flute / erhu
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(4.6, time);
    lfoGain.gain.setValueAtTime(2.8, time);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, time);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.09, time + 0.45);
    env.gain.setValueAtTime(0.08, time + duration - 0.6);
    env.gain.exponentialRampToValueAtTime(0.0008, time + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc.start(time);
    lfo.start(time);
    osc.stop(time + duration + 0.05);
    lfo.stop(time + duration + 0.05);
  }

  private tick = () => {
    if (!this.playing || !this.ctx) return;
    const step = SEQUENCE[this.stepIndex % SEQUENCE.length];
    const now = this.ctx.currentTime + 0.02;

    if (step.kalimba && NOTE[step.kalimba]) {
      this.playKalimba(NOTE[step.kalimba], now);
    }
    if (step.bass && NOTE[step.bass]) {
      this.playBassPad(NOTE[step.bass], now);
    }
    if (step.flute && NOTE[step.flute]) {
      this.playFlute(NOTE[step.flute], now, step.fluteDur ?? 2.8);
    }

    this.stepIndex = (this.stepIndex + 1) % SEQUENCE.length;
  };

  public async start(): Promise<boolean> {
    this.ensureContext();
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        // Browser autoplay policy blocked resume before user gesture
      }
    }
    if (!this.ctx || this.ctx.state !== 'running') {
      return false;
    }
    if (this.playing) return true;
    this.playing = true;
    this.tick();
    this.timerId = window.setInterval(this.tick, TEMPO_MS);
    return true;
  }

  public stop(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public setVolume(val: number): void {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const avatarAmbientSynth = new AvatarAmbientSynth();
