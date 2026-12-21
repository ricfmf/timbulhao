import type { RarityTierId } from './matcher';

class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  constructor() {
    try {
      const saved = localStorage.getItem('timbulhao_muted');
      if (saved === '1') this.muted = true;
    } catch {
      // ignore
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      localStorage.setItem('timbulhao_muted', this.muted ? '1' : '0');
    } catch {
      // ignore
    }
    if (!this.muted) {
      this.playUiClick();
    }
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType = 'square',
    peakGain = 0.12,
    endFreq?: number
  ) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, endFreq),
        startTime + duration
      );
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  /**
   * Ruído branco filtrado para simular o "SPLASH!" do mergulho na água
   */
  private playWaterSplash(
    ctx: AudioContext,
    startTime: number,
    duration: number,
    intensity = 0.22
  ) {
    const sampleRate = ctx.sampleRate;
    const frameCount = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < frameCount; i++) {
      // Envelope com decaimento natural de água
      const env = Math.pow(1 - i / frameCount, 1.45);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1450, startTime);
    filter.frequency.exponentialRampToValueAtTime(190, startTime + duration);
    filter.Q.setValueAtTime(1.4, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(intensity, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(startTime);
    noise.stop(startTime + duration + 0.02);
  }

  /**
   * Bolhas subaquáticas estilo 16-bit (chirps senoidais ascendentes rápidos)
   */
  private playBubbles(
    ctx: AudioContext,
    startTime: number,
    count: number,
    spreadSeconds: number
  ) {
    for (let i = 0; i < count; i++) {
      const t = startTime + (i / Math.max(1, count)) * spreadSeconds + Math.random() * 0.04;
      const baseFreq = 260 + Math.random() * 340;
      const endFreq = baseFreq * (1.75 + Math.random() * 0.45);
      this.playTone(ctx, baseFreq, t, 0.075, 'sine', 0.11, endFreq);
    }
  }

  public playUiClick() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(ctx, 580, now, 0.045, 'square', 0.07, 860);
  }

  public playTimerTick(isCritical: boolean) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (isCritical) {
      this.playTone(ctx, 880, now, 0.05, 'square', 0.08);
      this.playTone(ctx, 1174, now + 0.065, 0.055, 'square', 0.08);
    } else {
      this.playTone(ctx, 660, now, 0.04, 'triangle', 0.06);
    }
  }

  public playMissSound() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Buzzer 8-bit descendente ("fora dos Aflitos")
    this.playTone(ctx, 240, now, 0.14, 'sawtooth', 0.11, 195);
    this.playTone(ctx, 185, now + 0.15, 0.28, 'sawtooth', 0.12, 98);
  }

  public playDiveSound(tierId: RarityTierId, depthMeters: number) {
    if (tierId === 'miss' || depthMeters <= 0) {
      this.playMissSound();
      return;
    }

    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Splash inicial na água + bolhas proporcionais à profundidade
    const splashDuration = 0.28 + (depthMeters / 1000) * 0.45;
    const bubbleCount = Math.max(4, Math.round(4 + (depthMeters / 1000) * 12));
    this.playWaterSplash(ctx, now, splashDuration, 0.22);
    this.playBubbles(ctx, now + 0.12, bubbleCount, 0.35 + (depthMeters / 1000) * 0.55);

    // 2. Melodia chiptune específica para a faixa de raridade
    switch (tierId) {
      case 'obvious': {
        // Mergulho rasinho (100m)
        this.playTone(ctx, 523.25, now + 0.05, 0.1, 'triangle', 0.1); // C5
        this.playTone(ctx, 659.25, now + 0.15, 0.14, 'triangle', 0.1); // E5
        break;
      }
      case 'trap': {
        // Armadilha (150m): acorde meio maroto
        this.playTone(ctx, 523.25, now + 0.05, 0.09, 'square', 0.08); // C5
        this.playTone(ctx, 622.25, now + 0.14, 0.09, 'square', 0.08); // Eb5
        this.playTone(ctx, 587.33, now + 0.23, 0.16, 'square', 0.08); // D5
        break;
      }
      case 'starter': {
        // Titular (350m): tríade maior limpa
        const notes = [523.25, 659.25, 783.99];
        notes.forEach((n, idx) => {
          this.playTone(ctx, n, now + 0.06 + idx * 0.085, 0.14, 'square', 0.09);
        });
        break;
      }
      case 'memory': {
        // Memória Alvirrubra (650m): arpejo de 4 notas + grave de mergulho
        this.playTone(ctx, 196, now + 0.04, 0.45, 'triangle', 0.13, 98);
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((n, idx) => {
          this.playTone(ctx, n, now + 0.07 + idx * 0.08, 0.16, 'square', 0.095);
        });
        break;
      }
      case 'root': {
        // Raiz do Capibaribe (850m): sonar profundo + fanfarra forte
        this.playTone(ctx, 1100, now + 0.02, 0.18, 'sine', 0.1, 880); // Ping de sonar
        this.playTone(ctx, 220, now + 0.05, 0.6, 'triangle', 0.14, 73.4);
        const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
        notes.forEach((n, idx) => {
          this.playTone(ctx, n, now + 0.1 + idx * 0.075, 0.18, 'square', 0.1);
        });
        break;
      }
      case 'timbulhao': {
        // 1 EM UM TIMBULHÃO! (1000m): Fanfarra épica 16-bit + cascata de brilho!
        this.playTone(ctx, 261.63, now + 0.04, 0.85, 'triangle', 0.16, 65.4);
        const fanfare = [
          523.25, // C5
          659.25, // E5
          783.99, // G5
          1046.5, // C6
          987.77, // B5
          1046.5, // C6
          1318.5, // E6
          1567.98 // G6
        ];
        fanfare.forEach((n, idx) => {
          this.playTone(
            ctx,
            n,
            now + 0.08 + idx * 0.07,
            idx === fanfare.length - 1 ? 0.36 : 0.13,
            'square',
            0.105
          );
        });
        break;
      }
    }
  }

  public playSummaryFanfare() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(
        ctx,
        n,
        now + idx * 0.1,
        idx === 3 ? 0.32 : 0.12,
        'square',
        0.09
      );
    });
  }
}

export const soundEngine = new RetroSoundEngine();
