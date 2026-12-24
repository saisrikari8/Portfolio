/**
 * Optional, muted-by-default Web Audio nature soundscape generator:
 * Produces soft filtered daytime breeze + faint plaza fountain murmur without external files.
 */
export class CampusAmbientAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private sourceNode: AudioBufferSourceNode | null = null;
  private active = false;

  toggle(): boolean {
    if (this.active) {
      this.stop();
      return false;
    }
    this.start();
    return this.active;
  }

  private start() {
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Soft pink/brown noise for gentle leaf breeze & distant fountain water
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 420;
    filter.Q.value = 0.7;

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.12;
    lfoGain.gain.value = 160;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const master = this.ctx.createGain();
    master.gain.value = 0.06;

    src.connect(filter);
    filter.connect(master);
    master.connect(this.ctx.destination);

    src.start();
    lfo.start();

    this.sourceNode = src;
    this.lfoOsc = lfo;
    this.masterGain = master;
    this.active = true;
  }

  stop() {
    this.active = false;
    try {
      this.sourceNode?.stop();
      this.lfoOsc?.stop();
    } catch {
      // ignore stopped nodes
    }
    this.sourceNode = null;
    this.lfoOsc = null;
    if (this.masterGain) {
      this.masterGain.disconnect();
      this.masterGain = null;
    }
  }

  dispose() {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
