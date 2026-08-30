// Web Audio API Sound Synthesizer for Invisible Forces
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.nodes = {};
    this.activeSection = 'hero';
    this.volume = 0.35;
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContext();

    // Master bus
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.volume;
    this.masterGain.connect(this.ctx.destination);

    // Reverb / Convolver simulation
    this.convolver = this.ctx.createConvolver();
    this.buildImpulse(2.5, 2.0);
    this.convolver.connect(this.masterGain);

    this.setupForceSynths();
  }

  buildImpulse(duration, decay) {
    const rate = this.ctx.sampleRate;
    const length = rate * duration;
    const impulse = this.ctx.createBuffer(2, length, rate);
    const left = impulse.getChannelData(0);
    const right = impulse.getChannelData(1);

    for (let i = 0; i < length; i++) {
      const n = (1 - i / length) ** decay;
      left[i] = (Math.random() * 2 - 1) * n;
      right[i] = (Math.random() * 2 - 1) * n;
    }
    this.convolver.buffer = impulse;
  }

  setupForceSynths() {
    // 1. Data Synth (Server hum + high frequency packet chirp)
    const dataGain = this.ctx.createGain();
    dataGain.gain.value = 0;
    dataGain.connect(this.masterGain);

    const serverHum = this.ctx.createOscillator();
    serverHum.type = 'sawtooth';
    serverHum.frequency.value = 110; // Low fan droning

    const humFilter = this.ctx.createBiquadFilter();
    humFilter.type = 'lowpass';
    humFilter.frequency.value = 240;

    serverHum.connect(humFilter);
    humFilter.connect(dataGain);
    serverHum.start();

    this.nodes.data = { gain: dataGain, hum: serverHum, filter: humFilter };

    // 2. Electricity Synth (50/60Hz AC Hum + Sub Harmonics)
    const elecGain = this.ctx.createGain();
    elecGain.gain.value = 0;
    elecGain.connect(this.masterGain);

    const acOsc1 = this.ctx.createOscillator();
    acOsc1.type = 'sawtooth';
    acOsc1.frequency.value = 60; // 60Hz mains

    const acOsc2 = this.ctx.createOscillator();
    acOsc2.type = 'sine';
    acOsc2.frequency.value = 120; // 2nd harmonic

    const acFilter = this.ctx.createBiquadFilter();
    acFilter.type = 'bandpass';
    acFilter.frequency.value = 180;
    acFilter.Q.value = 4;

    acOsc1.connect(acFilter);
    acOsc2.connect(acFilter);
    acFilter.connect(elecGain);
    acOsc1.start();
    acOsc2.start();

    this.nodes.electricity = { gain: elecGain, osc1: acOsc1, osc2: acOsc2, filter: acFilter };

    // 3. Sound Wave Synth (Interactive pure tone + room acoustic resonance)
    const soundGain = this.ctx.createGain();
    soundGain.gain.value = 0;
    soundGain.connect(this.masterGain);
    soundGain.connect(this.convolver);

    const toneOsc = this.ctx.createOscillator();
    toneOsc.type = 'sine';
    toneOsc.frequency.value = 440;

    toneOsc.connect(soundGain);
    toneOsc.start();

    this.nodes.sound = { gain: soundGain, osc: toneOsc };

    // 4. Pollution Synth (Atmospheric wind / white noise filtration)
    const pollGain = this.ctx.createGain();
    pollGain.gain.value = 0;
    pollGain.connect(this.masterGain);

    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = 400;

    whiteNoise.connect(noiseFilter);
    noiseFilter.connect(pollGain);
    whiteNoise.start();

    this.nodes.pollution = { gain: pollGain, filter: noiseFilter };

    // 5. Emotion Synth (Binaural heartbeat pulse + resonant warmth)
    const emoGain = this.ctx.createGain();
    emoGain.gain.value = 0;
    emoGain.connect(this.masterGain);

    const heartOsc = this.ctx.createOscillator();
    heartOsc.type = 'sine';
    heartOsc.frequency.value = 55;

    heartOsc.connect(emoGain);
    heartOsc.start();

    this.nodes.emotion = { gain: emoGain, osc: heartOsc };
  }

  toggle() {
    if (!this.ctx) this.init();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
    } else {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.1);
      this.setSection(this.activeSection);
    }
    return this.enabled;
  }

  setSection(sectionKey) {
    this.activeSection = sectionKey;
    if (!this.enabled || !this.ctx) return;

    const now = this.ctx.currentTime;
    const t = 0.4;

    // Cross-fade sections
    Object.keys(this.nodes).forEach(key => {
      const node = this.nodes[key];
      if (key === sectionKey) {
        node.gain.gain.setTargetAtTime(0.18, now, t);
      } else {
        node.gain.gain.setTargetAtTime(0.015, now, t); // faint subtle bleed
      }
    });

    if (sectionKey === 'hero') {
      // Subtle all-force drone
      Object.keys(this.nodes).forEach(key => {
        this.nodes[key].gain.gain.setTargetAtTime(0.04, now, t);
      });
    } else if (sectionKey === 'closing') {
      Object.keys(this.nodes).forEach(key => {
        this.nodes[key].gain.gain.setTargetAtTime(0.06, now, t);
      });
    }
  }

  // Trigger one-off SFX on interaction
  playDataPacket() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1200 + Math.random() * 800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.08);
    g.gain.setValueAtTime(0.12, this.ctx.currentTime);
    g.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.08);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.09);
  }

  playElecArc() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(240, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(120, this.ctx.currentTime + 0.15);
    g.gain.setValueAtTime(0.2, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.16);
  }

  setSoundFrequency(freq) {
    if (this.nodes.sound && this.nodes.sound.osc) {
      this.nodes.sound.osc.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.05);
    }
  }

  setPollutionIntensity(aqi) {
    if (this.nodes.pollution && this.nodes.pollution.filter) {
      const freq = 200 + (aqi / 500) * 1200;
      this.nodes.pollution.filter.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.1);
    }
  }

  triggerHeartbeat() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(80, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.12);
    g.gain.setValueAtTime(0.3, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.14);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }
}

export const soundEngine = new SoundEngine();
