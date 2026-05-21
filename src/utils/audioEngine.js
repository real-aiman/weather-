class AtmosphericSoundEngine {
  constructor() {
    this.ctx = null;
    this.rainVolumeNode = null;
    this.windVolumeNode = null;
    this.thunderVolumeNode = null;
    this.rainNoiseSource = null;
    this.windNoiseSource = null;
    this.isEnabled = false;
  }

  start() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();

    this.rainVolumeNode = this.ctx.createGain();
    this.windVolumeNode = this.ctx.createGain();
    this.thunderVolumeNode = this.ctx.createGain();

    this.rainVolumeNode.gain.setValueAtTime(0, this.ctx.currentTime);
    this.windVolumeNode.gain.setValueAtTime(0, this.ctx.currentTime);
    this.thunderVolumeNode.gain.setValueAtTime(0, this.ctx.currentTime);

    this.rainVolumeNode.connect(this.ctx.destination);
    this.windVolumeNode.connect(this.ctx.destination);
    this.thunderVolumeNode.connect(this.ctx.destination);

    this._buildRain();
    this._buildWind();
    this.isEnabled = true;
  }

  _buildRain() {
    const duration = 2 * this.ctx.sampleRate;
    const buffer = this.ctx.createBuffer(1, duration, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < duration; i++) data[i] = Math.random() * 2 - 1;

    this.rainNoiseSource = this.ctx.createBufferSource();
    this.rainNoiseSource.buffer = buffer;
    this.rainNoiseSource.loop = true;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1100;
    bp.Q.value = 1.0;

    this.rainNoiseSource.connect(bp);
    bp.connect(this.rainVolumeNode);
    this.rainNoiseSource.start();
  }

  _buildWind() {
    const duration = 4 * this.ctx.sampleRate;
    const buffer = this.ctx.createBuffer(1, duration, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < duration; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.96900 * b2 + w * 0.1538520;
      b3 = 0.86650 * b3 + w * 0.3104856;
      b4 = 0.55000 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
      b6 = w * 0.115926;
    }

    this.windNoiseSource = this.ctx.createBufferSource();
    this.windNoiseSource.buffer = buffer;
    this.windNoiseSource.loop = true;

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 350;

    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.08;

    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 160;

    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);
    lfo.start();

    this.windNoiseSource.connect(lp);
    lp.connect(this.windVolumeNode);
    this.windNoiseSource.start();
  }

  triggerThunder() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const duration = 3 * this.ctx.sampleRate;
    const buffer = this.ctx.createBuffer(1, duration, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < duration; i++) data[i] = Math.random() * 2 - 1;

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(130, now);
    lp.frequency.exponentialRampToValueAtTime(30, now + 2.5);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0, now);
    env.gain.linearRampToValueAtTime(0.7, now + 0.1);
    env.gain.exponentialRampToValueAtTime(0.005, now + 2.8);

    source.connect(lp);
    lp.connect(env);
    env.connect(this.thunderVolumeNode);
    source.start();
  }

  setAcousticLevel(condition, enabled) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const fade = 1.5;

    if (!enabled) {
      this.rainVolumeNode.gain.linearRampToValueAtTime(0, now + fade);
      this.windVolumeNode.gain.linearRampToValueAtTime(0, now + fade);
      return;
    }

    const levels = {
      Rain:         [0.4, 0.1],
      Thunderstorm: [0.55, 0.35],
      Clouds:       [0, 0.2],
      Snow:         [0, 0.06],
    };

    const [rain, wind] = levels[condition] || [0, 0.02];
    this.rainVolumeNode.gain.linearRampToValueAtTime(rain, now + fade);
    this.windVolumeNode.gain.linearRampToValueAtTime(wind, now + fade);
  }
}

// Singleton export
export const audioController = new AtmosphericSoundEngine();