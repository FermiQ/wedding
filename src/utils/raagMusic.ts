/**
 * Generative Raag Bhupali (Sa Re Ga Pa Dha) Web Audio synthesizer
 * playing hammered santoor melodies over a warm tanpura drone.
 */

interface ExtendedGainNode extends GainNode {
  send?: ConvolverNode;
}

class RaagBhupaliEngine {
  private ac: AudioContext | null = null;
  private master: GainNode | null = null;
  private dry: ExtendedGainNode | null = null;
  private timer: number | null = null;
  private playing = false;
  private muted = false;
  private nextNote = 0;
  private nextDrone = 0;
  private droneStep = 0;
  private deg = 0;
  private phrase = 0;

  private readonly SA = 146.83; // D3
  private readonly SCALE = [0, 2, 4, 7, 9];

  private hz(semi: number): number {
    return this.SA * Math.pow(2, semi / 12);
  }

  private init(): void {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ac = new AudioCtx();
    this.master = this.ac.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ac.destination);

    const comp = this.ac.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.connect(this.master);

    this.dry = this.ac.createGain() as ExtendedGainNode;
    this.dry.gain.value = 0.8;
    this.dry.connect(comp);

    const conv = this.ac.createConvolver();
    const len = Math.floor(this.ac.sampleRate * 3.0);
    const ir = this.ac.createBuffer(2, len, this.ac.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = ir.getChannelData(c);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      }
    }
    conv.buffer = ir;
    const wet = this.ac.createGain();
    wet.gain.value = 0.55;
    conv.connect(wet);
    wet.connect(comp);
    this.dry.send = conv;
  }

  private routeOut(node: AudioNode): void {
    if (!this.dry) return;
    node.connect(this.dry);
    if (this.dry.send) node.connect(this.dry.send);
  }

  private tanpura(freq: number, startTime: number): void {
    if (!this.ac) return;
    const g = this.ac.createGain();
    g.gain.setValueAtTime(0, startTime);
    g.gain.linearRampToValueAtTime(0.05, startTime + 0.08);
    g.gain.exponentialRampToValueAtTime(0.022, startTime + 1.6);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 5.5);

    const lp = this.ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(2600, startTime);
    lp.frequency.exponentialRampToValueAtTime(700, startTime + 4);
    lp.Q.value = 2;

    [1, 1.003, 2.001].forEach((m, i) => {
      if (!this.ac) return;
      const osc = this.ac.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = freq * m;
      const og = this.ac.createGain();
      og.gain.value = i === 2 ? 0.3 : 0.5;
      osc.connect(og);
      og.connect(lp);
      osc.start(startTime);
      osc.stop(startTime + 5.6);
    });
    lp.connect(g);
    this.routeOut(g);
  }

  private santoor(freq: number, startTime: number, velocity = 1): void {
    if (!this.ac) return;
    const g = this.ac.createGain();
    g.gain.setValueAtTime(0, startTime);
    g.gain.linearRampToValueAtTime(0.09 * velocity, startTime + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.4);

    const partials: Array<[number, OscillatorType, number]> = [
      [1, 'triangle', 0.7],
      [2.005, 'sine', 0.25],
      [3.01, 'sine', 0.1],
      [1.004, 'sine', 0.4],
    ];

    partials.forEach(([m, type, amp]) => {
      if (!this.ac) return;
      const osc = this.ac.createOscillator();
      osc.type = type;
      osc.frequency.value = freq * m;
      const og = this.ac.createGain();
      og.gain.value = amp;
      osc.connect(og);
      og.connect(g);
      osc.start(startTime);
      osc.stop(startTime + 2.5);
    });
    this.routeOut(g);
  }

  private schedule = (): void => {
    if (!this.ac) return;
    const now = this.ac.currentTime;
    while (this.nextDrone < now + 0.6) {
      const pat = [this.hz(-5), this.hz(12), this.hz(12), this.hz(0)];
      this.tanpura(pat[this.droneStep % 4], this.nextDrone);
      this.droneStep++;
      this.nextDrone += 1.25;
    }
    while (this.nextNote < now + 0.6) {
      this.phrase++;
      if (this.phrase % 14 === 0) {
        this.nextNote += 1.8;
        continue;
      }
      this.deg += Math.random() < 0.5 ? -1 : 1;
      if (Math.random() < 0.15) this.deg += Math.random() < 0.5 ? -2 : 2;
      this.deg = Math.max(0, Math.min(11, this.deg));
      const oct = Math.floor(this.deg / 5);
      const semi = this.SCALE[this.deg % 5] + 12 * oct + 12;
      const f = this.hz(semi);
      this.santoor(f, this.nextNote, 0.8 + Math.random() * 0.4);
      if (Math.random() < 0.22) {
        this.santoor(f, this.nextNote + 0.09, 0.45);
        this.santoor(f, this.nextNote + 0.18, 0.3);
      }
      const steps = [0.42, 0.42, 0.63, 0.84, 0.21];
      this.nextNote += steps[(Math.random() * steps.length) | 0];
    }
  };

  play(): boolean {
    try {
      if (!this.ac) this.init();
      if (!this.ac || !this.master) return false;
      void this.ac.resume();
      const t = this.ac.currentTime;
      if (this.nextNote < t) {
        this.nextNote = t + 0.3;
        this.nextDrone = t + 0.05;
      }
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(this.master.gain.value, t);
      this.master.gain.linearRampToValueAtTime(this.muted ? 0 : 0.75, t + 1.8);
      if (this.timer !== null) window.clearInterval(this.timer);
      this.timer = window.setInterval(this.schedule, 200);
      this.schedule();
      this.playing = true;
      return true;
    } catch {
      return false;
    }
  }

  pause(): void {
    if (!this.ac || !this.master) return;
    const t = this.ac.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(0, t + 0.6);
    this.playing = false;
    window.setTimeout(() => {
      if (this.timer !== null) {
        window.clearInterval(this.timer);
        this.timer = null;
      }
      if (!this.playing && this.ac) {
        void this.ac.suspend();
      }
    }, 650);
  }

  toggle(): boolean {
    if (this.playing) {
      this.pause();
      return false;
    }
    return this.play();
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.ac && this.master) {
      const t = this.ac.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(this.master.gain.value, t);
      this.master.gain.linearRampToValueAtTime(this.muted || !this.playing ? 0 : 0.75, t + 0.35);
    }
    return this.muted;
  }

  get isPlaying(): boolean {
    return this.playing;
  }

  get isMuted(): boolean {
    return this.muted;
  }
}

export const raagMusic = new RaagBhupaliEngine();
