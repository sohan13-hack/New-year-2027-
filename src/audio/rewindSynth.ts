/**
 * Procedural Web Audio API synthesizer for "2026 Funny Rewind".
 * Original synthesized groove, slide pops, countdown chimes, and firework sparkles.
 * Sound is OFF by default until explicitly toggled on by the user.
 */

class RewindAudioSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private stepIndex = 0;
  private isEnabled = false;
  private lastBurstAt = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-14, ctx.currentTime);
      compressor.ratio.setValueAtTime(4, ctx.currentTime);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);

      masterGain.connect(compressor);
      compressor.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = masterGain;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
    if (enabled) {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.5, now + 0.35);
      this.startGrooveLoop();
    } else {
      this.stopGrooveLoop();
    }
  }

  public getEnabled(): boolean {
    return this.isEnabled;
  }

  private playSynthNote(
    freq: number,
    duration: number,
    peakGain: number,
    type: OscillatorType = 'triangle',
    startOffset = 0
  ): void {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + startOffset;

    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, t0);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(peakGain, t0 + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(t0);
    osc.stop(t0 + duration + 0.04);
  }

  private startGrooveLoop(): void {
    if (this.loopTimer !== null) return;
    // Playful upbeat original synth pattern (C major pentatonic / bounce groove)
    const bassPattern = [130.81, 0, 146.83, 0, 164.81, 0, 196.0, 146.83];
    const pluckPattern = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33];

    const tick = () => {
      if (!this.isEnabled) return;
      const idx = this.stepIndex % 8;
      const bass = bassPattern[idx];
      const pluck = pluckPattern[idx];

      if (bass > 0) {
        this.playSynthNote(bass, 0.24, 0.14, 'sine');
      }
      if (idx % 2 === 0 || idx === 5) {
        this.playSynthNote(pluck, 0.28, 0.065, 'triangle');
      }

      this.stepIndex += 1;
      this.loopTimer = window.setTimeout(tick, 240);
    };

    tick();
  }

  private stopGrooveLoop(): void {
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
    }
  }

  public playGiftOpen(): void {
    if (!this.isEnabled) return;
    this.ensureContext();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playSynthNote(f, 0.45, 0.13, 'triangle', i * 0.065);
    });
  }

  public playSlidePop(): void {
    if (!this.isEnabled) return;
    this.ensureContext();
    this.playSynthNote(587.33, 0.14, 0.08, 'sine', 0);
    this.playSynthNote(880.0, 0.18, 0.07, 'triangle', 0.04);
  }

  public playCountdownTick(secondsLeft: number): void {
    if (!this.isEnabled) return;
    this.ensureContext();
    const freq = secondsLeft <= 3 ? 1174.66 : 880.0;
    this.playSynthNote(freq, 0.35, 0.15, 'sine', 0);
  }

  public playMidnightFanfare(): void {
    if (!this.isEnabled) return;
    this.ensureContext();
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    notes.forEach((f, i) => {
      this.playSynthNote(f, 0.9, 0.14, 'triangle', i * 0.075);
    });
  }

  public playFireworkBurst(): void {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;
    const nowMs = performance.now();
    if (nowMs - this.lastBurstAt < 450) return;
    this.lastBurstAt = nowMs;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.22);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.045));
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(750, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now);

    const sparkles = [1046.5, 1318.51, 1567.98, 1760.0];
    this.playSynthNote(
      sparkles[Math.floor(Math.random() * sparkles.length)],
      0.55,
      0.08,
      'sine',
      0.03
    );
  }

  public dispose(): void {
    this.stopGrooveLoop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const rewindSynth = new RewindAudioSynth();
