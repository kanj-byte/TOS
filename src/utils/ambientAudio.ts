/**
 * Procedural Web Audio API generative soundscape for Wonder Room.
 * Strictly initialized on user gesture and muted by default.
 */
class WonderAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscA: OscillatorNode | null = null;
  private oscB: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private enabled = false;

  public toggle(): boolean {
    if (!this.ctx) {
      this.init();
    }
    if (!this.ctx || !this.masterGain) return false;

    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    if (this.enabled) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.065, now, 0.45);
    } else {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
    return this.enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  /**
   * Shifts harmonic timbre gently across the 8 cinematic scenes (progress 0..1).
   */
  public setSceneProgress(progress: number): void {
    if (!this.enabled || !this.ctx || !this.oscA || !this.oscB || !this.filter) return;
    const now = this.ctx.currentTime;
    // Warm architectural fifths shifting subtly from deep D2 toward luminous A3
    const baseFreq = 73.42 + progress * 36.6;
    const harmonicFreq = baseFreq * (1.498 + Math.sin(progress * Math.PI * 2) * 0.08);
    const cutoff = 280 + progress * 580;

    this.oscA.frequency.setTargetAtTime(baseFreq, now, 0.35);
    this.oscB.frequency.setTargetAtTime(harmonicFreq, now, 0.35);
    this.filter.frequency.setTargetAtTime(cutoff, now, 0.35);
  }

  public playSubtleChime(freq = 392): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.03, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.95);
  }

  private init(): void {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 340;
      this.filter.Q.value = 1.2;

      this.oscA = this.ctx.createOscillator();
      this.oscA.type = 'sine';
      this.oscA.frequency.value = 73.42;

      this.oscB = this.ctx.createOscillator();
      this.oscB.type = 'triangle';
      this.oscB.frequency.value = 110.0;

      const oscBGain = this.ctx.createGain();
      oscBGain.gain.value = 0.28;

      this.oscA.connect(this.filter);
      this.oscB.connect(oscBGain);
      oscBGain.connect(this.filter);
      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.oscA.start();
      this.oscB.start();
    } catch {
      this.ctx = null;
    }
  }
}

export const wonderAudio = new WonderAudioEngine();
