// ============================================================================
// INVISIBLE FORCES — COMPREHENSIVE BUNDLE WITH SCIENTIFIC MICRO-CARDS
// ============================================================================

// --- 1. SCIENTIFIC DATABASE FOR MICRO-CARDS ---
const SCIENTIFIC_DATA = {
  // DATA SECTION
  wifi: {
    tag: 'WIRELESS ELECTROMAGNETIC SPECTRUM',
    title: 'Microwaves / Wi-Fi',
    spec1Label: 'FREQUENCY',
    spec1Val: '2.4 GHz - 5 GHz',
    spec2Label: 'WAVELENGTH',
    spec2Val: '6 cm - 12 cm',
    desc: 'High-frequency electromagnetic waves propagating data wirelessly through interior space to device antennae.'
  },
  fiber: {
    tag: 'OPTICAL INFRARED SPECTRUM',
    title: 'Fiber-Optic Light',
    spec1Label: 'FREQUENCY',
    spec1Val: '193 THz (Infrared)',
    spec2Label: 'SPEED IN SILICA',
    spec2Val: '~200,000 km/s',
    desc: 'Pulses of laser light undergoing total internal reflection inside silica glass threads to transport global data streams.'
  },
  '5g': {
    tag: 'CELLULAR CARRIER SPECTRUM',
    title: 'Radio Waves / 5G',
    spec1Label: 'FREQUENCY',
    spec1Val: '600 MHz - 39 GHz',
    spec2Label: 'BANDWIDTH',
    spec2Val: 'Up to 10 Gbps',
    desc: 'Sub-6 GHz and millimeter waves carrying low-latency cellular signals between network arrays and mobile receivers.'
  },

  // ELECTRICITY SECTION
  ac: {
    tag: 'POWER GRID OSCILLATION',
    title: 'AC Alternating Current',
    spec1Label: 'FREQUENCY',
    spec1Val: '50 Hz / 60 Hz',
    spec2Label: 'VOLTAGE',
    spec2Val: '120V - 230V RMS',
    desc: 'Continuous directional reversal of electric charge allowing efficient high-voltage transmission over municipal grids into wall outlets.'
  },
  dc: {
    tag: 'SOLID-STATE POWER',
    title: 'DC Direct Current',
    spec1Label: 'FREQUENCY',
    spec1Val: '0 Hz (Constant)',
    spec2Label: 'VOLTAGE',
    spec2Val: '5V - 20V USB-PD',
    desc: 'Unidirectional electrical flow supplied by batteries and transformer bricks to run solid-state microelectronics.'
  },
  emf: {
    tag: 'ELECTROMAGNETIC FIELD',
    title: 'Electromagnetic Field (EMF)',
    spec1Label: 'INTENSITY',
    spec1Val: '0.1 \u03BCT - 100 \u03BCT',
    spec2Label: 'FIELD TYPE',
    spec2Val: 'B-Field Flux Density',
    desc: 'Invisible magnetic flux generated around active conductors and inductive appliance motors during power consumption.'
  },

  // SOUND SECTION
  microaudio: {
    tag: 'HIGH-FREQUENCY ACOUSTIC DATA',
    title: 'High-Frequency Audio Signals',
    spec1Label: 'FREQUENCY',
    spec1Val: '8 kHz - 24 kHz',
    spec2Label: 'WAVELENGTH',
    spec2Val: '1.4 cm - 4.2 cm',
    desc: 'Electromagnetic and acoustic wave parameters carrying high-speed audio data or acoustic resonance.'
  },
  infrasound: {
    tag: 'LOW-FREQUENCY SEISMIC FIELD',
    title: 'Infrasound Waves',
    spec1Label: 'FREQUENCY',
    spec1Val: '< 20 Hz (Sub-Audible)',
    spec2Label: 'WAVELENGTH',
    spec2Val: '> 17 meters',
    desc: 'Deep acoustic pressure vibrations below human audition, propagating through room structures and subwoofers.'
  },
  audible: {
    tag: 'LONGITUDINAL PRESSURE FIELD',
    title: 'Audible Acoustic Waves',
    spec1Label: 'FREQUENCY',
    spec1Val: '20 Hz - 20,000 Hz',
    spec2Label: 'SPEED IN AIR',
    spec2Val: '~343 m/s',
    desc: 'Longitudinal pressure waves moving air molecules to bounce off walls and vibrate the human eardrum.'
  },
  ultrasound: {
    tag: 'HIGH-FREQUENCY SPATIAL MAPPING',
    title: 'Ultrasound Waves',
    spec1Label: 'FREQUENCY',
    spec1Val: '> 20 kHz',
    spec2Label: 'WAVELENGTH',
    spec2Val: '< 1.7 cm',
    desc: 'High-frequency sound vibrations that bounce sharply off solid surfaces for spatial mapping.'
  },

  // POLLUTION SECTION
  pm25: {
    tag: 'RESPIRABLE PARTICULATE',
    title: 'PM2.5 Micro-Particles',
    spec1Label: 'PARTICLE SIZE',
    spec1Val: '\u2264 2.5 \u03BCm',
    spec2Label: 'BEHAVIOR',
    spec2Val: 'Suspended Aerosol',
    desc: 'Fine combustion particulates from vehicles and industrial sources that remain suspended in atmospheric air columns.'
  },
  pm10: {
    tag: 'INHALABLE COARSE DUST',
    title: 'PM10 Particulates',
    spec1Label: 'PARTICLE SIZE',
    spec1Val: '\u2264 10 \u03BCm',
    spec2Label: 'COMPOSITION',
    spec2Val: 'Dust, Pollen, Silica',
    desc: 'Coarser atmospheric dust and organic matter that scatter light beams inside interior spaces.'
  },
  voc: {
    tag: 'GASEOUS CHEMICAL VAPOR',
    title: 'Volatile Organic Compounds',
    spec1Label: 'PHYSICAL STATE',
    spec1Val: 'Gaseous Vapor',
    spec2Label: 'TOXICITY',
    spec2Val: 'Formaldehyde, Benzene',
    desc: 'Invisible chemical emissions off-gassing from paints, furnishings, and fuels into indoor air.'
  },

  // EMOTIONS SECTION
  alpha: {
    tag: 'SYNCHRONIZED NEURAL OSCILLATION',
    title: 'Neural Alpha Waves',
    spec1Label: 'FREQUENCY',
    spec1Val: '8 Hz - 12 Hz',
    spec2Label: 'STATE',
    spec2Val: 'Relaxed Presence',
    desc: 'Synchronized electrical brainwave oscillations associated with calm, conscious presence and relaxed focus.'
  },
  beta: {
    tag: 'HIGH-FREQUENCY NEURAL FIRING',
    title: 'Neural Beta Waves',
    spec1Label: 'FREQUENCY',
    spec1Val: '13 Hz - 30 Hz',
    spec2Label: 'STATE',
    spec2Val: 'Active Processing',
    desc: 'Rapid brainwave patterns associated with active analytical processing, heightened focus, or stress responses.'
  },
  vagus: {
    tag: 'AUTONOMIC CARDIOVASCULAR TONE',
    title: 'Vagal Heart Rate Pulses',
    spec1Label: 'SIGNAL TYPE',
    spec1Val: 'HRV / RMSSD Micro-Wave',
    spec2Label: 'ORIGIN',
    spec2Val: 'Vagus Nerve Cranial X',
    desc: 'Autonomic physiological micro-fluctuations governing emotional regulation, stress responses, and internal calm.'
  }
};

function showMicroCard(key) {
  const data = SCIENTIFIC_DATA[key];
  if (!data) return;

  const card = document.getElementById('micro-card');
  document.getElementById('micro-card-tag').textContent = data.tag;
  document.getElementById('micro-card-title').textContent = data.title;
  document.getElementById('micro-spec-1-label').textContent = data.spec1Label;
  document.getElementById('micro-spec-1-val').textContent = data.spec1Val;
  document.getElementById('micro-spec-2-label').textContent = data.spec2Label;
  document.getElementById('micro-spec-2-val').textContent = data.spec2Val;
  document.getElementById('micro-card-desc').textContent = data.desc;

  card.classList.add('active');
  soundEngine.playDataPacket();
}

function hideMicroCard() {
  const card = document.getElementById('micro-card');
  if (card) card.classList.remove('active');
}

// --- 2. SIMPLEX NOISE UTILITY ---
class SimplexNoise {
  constructor(seed = 42) {
    this.p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) this.p[i] = i;
    for (let i = 255; i > 0; i--) {
      const n = Math.floor((seed = (seed * 9301 + 49297) % 233280) / 233280 * (i + 1));
      const q = this.p[i];
      this.p[i] = this.p[n];
      this.p[n] = q;
    }
    this.perm = new Uint8Array(512);
    this.permMod12 = new Uint8Array(512);
    for (let i = 0; i < 512; i++) {
      this.perm[i] = this.p[i & 255];
      this.permMod12[i] = this.perm[i] % 12;
    }
  }

  noise2D(xin, yin) {
    const F2 = 0.5 * (Math.sqrt(3.0) - 1.0);
    const G2 = (3.0 - Math.sqrt(3.0)) / 6.0;
    let n0 = 0, n1 = 0, n2 = 0;

    const s = (xin + yin) * F2;
    const i = Math.floor(xin + s);
    const j = Math.floor(yin + s);
    const t = (i + j) * G2;
    const X0 = i - t, Y0 = j - t;
    const x0 = xin - X0, y0 = yin - Y0;

    let i1 = x0 > y0 ? 1 : 0;
    let j1 = x0 > y0 ? 0 : 1;

    const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2;
    const x2 = x0 - 1.0 + 2.0 * G2, y2 = y0 - 1.0 + 2.0 * G2;

    const ii = i & 255, jj = j & 255;
    const gi0 = this.permMod12[ii + this.perm[jj]];
    const gi1 = this.permMod12[ii + i1 + this.perm[jj + j1]];
    const gi2 = this.permMod12[ii + 1 + this.perm[jj + 1]];

    const grad3 = [
      [1,1],[-1,1],[1,-1],[-1,-1],
      [1,0],[-1,0],[1,0],[-1,0],
      [0,1],[0,-1],[0,1],[0,-1]
    ];

    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 >= 0) { t0 *= t0; n0 = t0 * t0 * (grad3[gi0][0] * x0 + grad3[gi0][1] * y0); }
    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 >= 0) { t1 *= t1; n1 = t1 * t1 * (grad3[gi1][0] * x1 + grad3[gi1][1] * y1); }
    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 >= 0) { t2 *= t2; n2 = t2 * t2 * (grad3[gi2][0] * x2 + grad3[gi2][1] * y2); }
    return 70.0 * (n0 + n1 + n2);
  }
}

// --- 3. WEB AUDIO ENGINE ---
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.nodes = {};
    this.activeSection = 'hero';
    this.volume = 0.3;
  }

  init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
      this.setupForceSynths();
    } catch (e) {
      console.warn("Audio context not supported", e);
    }
  }

  setupForceSynths() {
    if (!this.ctx) return;
    // Data Synth
    const dataGain = this.ctx.createGain();
    dataGain.gain.value = 0;
    dataGain.connect(this.masterGain);
    const serverHum = this.ctx.createOscillator();
    serverHum.type = 'sawtooth';
    serverHum.frequency.value = 110;
    const humFilter = this.ctx.createBiquadFilter();
    humFilter.type = 'lowpass';
    humFilter.frequency.value = 240;
    serverHum.connect(humFilter);
    humFilter.connect(dataGain);
    serverHum.start();
    this.nodes.data = { gain: dataGain };

    // Electricity Synth (60Hz Mains)
    const elecGain = this.ctx.createGain();
    elecGain.gain.value = 0;
    elecGain.connect(this.masterGain);
    const acOsc = this.ctx.createOscillator();
    acOsc.type = 'sawtooth';
    acOsc.frequency.value = 60;
    const acFilter = this.ctx.createBiquadFilter();
    acFilter.type = 'bandpass';
    acFilter.frequency.value = 180;
    acOsc.connect(acFilter);
    acFilter.connect(elecGain);
    acOsc.start();
    this.nodes.electricity = { gain: elecGain };

    // Sound Synth
    const soundGain = this.ctx.createGain();
    soundGain.gain.value = 0;
    soundGain.connect(this.masterGain);
    const toneOsc = this.ctx.createOscillator();
    toneOsc.type = 'sine';
    toneOsc.frequency.value = 440;
    toneOsc.connect(soundGain);
    toneOsc.start();
    this.nodes.sound = { gain: soundGain, osc: toneOsc };

    // Pollution Air Synth
    const pollGain = this.ctx.createGain();
    pollGain.gain.value = 0;
    pollGain.connect(this.masterGain);
    const bufLen = this.ctx.sampleRate * 2;
    const noiseBuf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const out = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) out[i] = Math.random() * 2 - 1;
    const whiteSrc = this.ctx.createBufferSource();
    whiteSrc.buffer = noiseBuf;
    whiteSrc.loop = true;
    const pFilter = this.ctx.createBiquadFilter();
    pFilter.type = 'lowpass';
    pFilter.frequency.value = 350;
    whiteSrc.connect(pFilter);
    pFilter.connect(pollGain);
    whiteSrc.start();
    this.nodes.pollution = { gain: pollGain, filter: pFilter };

    // Emotion Heartbeat Synth
    const emoGain = this.ctx.createGain();
    emoGain.gain.value = 0;
    emoGain.connect(this.masterGain);
    const heartOsc = this.ctx.createOscillator();
    heartOsc.type = 'sine';
    heartOsc.frequency.value = 55;
    heartOsc.connect(emoGain);
    heartOsc.start();
    this.nodes.emotion = { gain: emoGain };
  }

  toggle() {
    if (!this.ctx) this.init();
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    this.enabled = !this.enabled;
    if (!this.ctx) return false;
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
    Object.keys(this.nodes).forEach(key => {
      const n = this.nodes[key];
      if (n && n.gain) {
        if (key === sectionKey || sectionKey === 'hero' || sectionKey === 'closing') {
          n.gain.gain.setTargetAtTime(0.12, now, 0.3);
        } else {
          n.gain.gain.setTargetAtTime(0.01, now, 0.3);
        }
      }
    });
  }

  playDataPacket() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1400, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(350, this.ctx.currentTime + 0.08);
    g.gain.setValueAtTime(0.1, this.ctx.currentTime);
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
    osc.frequency.setValueAtTime(220, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + 0.15);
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
    osc.frequency.setValueAtTime(75, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(35, this.ctx.currentTime + 0.12);
    g.gain.setValueAtTime(0.25, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.14);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }
}

const soundEngine = new SoundEngine();

// --- 4. HUD UTILITY ---
class TelemetryHUD {
  static attachLiveCoords(container, displayEl) {
    if (!container || !displayEl) return;
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = Math.round(e.clientX - rect.left);
      const y = Math.round(e.clientY - rect.top);
      const normX = (x / rect.width).toFixed(3);
      const normY = (y / rect.height).toFixed(3);
      displayEl.innerHTML = `LOC: [${x}px, ${y}px] &middot; NORM: [${normX}, ${normY}] &middot; LATENCY: ${(Math.random() * 1.2 + 2.0).toFixed(1)}ms`;
    });
  }
}

// --- 5. HERO CANVAS ---
class HeroCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0; this.height = 0;
    this.mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000, radius: 210 };
    this.time = 0; this.mode = 'all';
    this.motes = [];

    for (let i = 0; i < 75; i++) {
      this.motes.push({
        x: Math.random(), y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0004, vy: (Math.random() - 0.5) * 0.0003 - 0.0001,
        size: Math.random() * 2 + 0.8, alpha: Math.random() * 0.6 + 0.2
      });
    }

    this.bindEvents();
    this.resize();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
    if (this.mouse.x === -1000) {
      this.mouse.x = this.mouse.targetX = this.width * 0.5;
      this.mouse.y = this.mouse.targetY = this.height * 0.5;
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    this.canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.targetX = e.clientX - rect.left;
      this.mouse.targetY = e.clientY - rect.top;
    });
  }

  setMode(mode) { this.mode = mode; }

  render() {
    this.time += 0.015;
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.08;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.08;

    const ctx = this.ctx, w = this.width, h = this.height;
    ctx.clearRect(0, 0, w, h);

    // Light cone
    const grad = ctx.createRadialGradient(w * 0.7, h * 0.2, 50, w * 0.7, h * 0.2, w * 0.9);
    grad.addColorStop(0, 'rgba(30, 95, 65, 0.15)');
    grad.addColorStop(1, 'rgba(3, 9, 6, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Drifting motes
    for (let m of this.motes) {
      m.x += m.vx; m.y += m.vy;
      if (m.x < 0) m.x = 1; if (m.x > 1) m.x = 0;
      if (m.y < 0) m.y = 1; if (m.y > 1) m.y = 0;
      ctx.beginPath();
      ctx.arc(m.x * w, m.y * h, m.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(130, 255, 185, ${m.alpha * 0.6})`;
      ctx.fill();
    }

    // Phenomenon overlay
    if (this.mode === 'all' || this.mode === 'sound') {
      const sx = w * 0.72, sy = h * 0.42;
      for (let i = 0; i < 6; i++) {
        const radius = ((this.time * 45 + i * 55) % (w * 0.65));
        const fade = Math.max(0, 1 - radius / (w * 0.65));
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(78, 204, 163, ${fade * 0.35})`;
        ctx.stroke();
      }
    }

    if (this.mode === 'all' || this.mode === 'data') {
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.45)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.14);
      ctx.bezierCurveTo(w * 0.3, h * 0.18, w * 0.6, h * 0.10, w, h * 0.16);
      ctx.stroke();
    }

    if (this.mode === 'all' || this.mode === 'electricity') {
      ctx.strokeStyle = 'rgba(255, 200, 80, 0.7)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let y = 0; y < h; y += 4) {
        const curX = w * 0.08 + Math.sin(y * 0.04 - this.time * 8) * 4;
        if (y === 0) ctx.moveTo(curX, y); else ctx.lineTo(curX, y);
      }
      ctx.stroke();
    }

    // Reticle
    const mx = this.mouse.x, my = this.mouse.y, r = this.mouse.radius;
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.35)';
    ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.arc(mx, my, r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
}

// --- 6. DATA CANVAS (CLICK FOR SPEC MICRO-CARDS) ---
class DataCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0; this.height = 0; this.time = 0;
    this.packets = []; this.packetRate = 2;
    this.nodes = [
      { id: 'CORE_01', x: 0.18, y: 0.35, label: 'TIER-1 IXP (LONDON)', specKey: 'fiber' },
      { id: 'CORE_02', x: 0.36, y: 0.22, label: 'SUBSEA OPTICAL HUB', specKey: 'fiber' },
      { id: 'RACK_A',   x: 0.28, y: 0.68, label: 'RACK 42-A (WI-FI GATE)', specKey: 'wifi' },
      { id: 'CORE_03', x: 0.52, y: 0.30, label: 'TRANS-ATLANTIC FIBER', specKey: 'fiber' },
      { id: 'RACK_B',   x: 0.68, y: 0.72, label: 'EDGE 5G CELLULAR CACHE', specKey: '5g' },
      { id: 'CORE_04', x: 0.82, y: 0.26, label: 'TIER-1 IXP (VIRGINIA)', specKey: 'fiber' }
    ];
    this.links = [[0,1], [0,2], [1,3], [2,3], [3,4], [3,5], [1,5]];
    this.bindEvents();
    this.resize();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    this.canvas.parentElement.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const cx = (e.clientX - rect.left) / this.width;
      const cy = (e.clientY - rect.top) / this.height;

      // Check if clicked close to a node
      let clickedNode = null;
      this.nodes.forEach(n => {
        if (Math.hypot(n.x - cx, n.y - cy) < 0.1) clickedNode = n;
      });

      if (clickedNode) {
        showMicroCard(clickedNode.specKey);
      } else {
        const specKeys = ['wifi', 'fiber', '5g'];
        showMicroCard(specKeys[Math.floor(Math.random() * specKeys.length)]);
      }

      this.spawnPacketBurst(0);
    });
  }

  spawnPacketBurst(sourceIdx) {
    for (let i = 0; i < 6 * this.packetRate; i++) {
      const targetLinks = this.links.filter(l => l[0] === sourceIdx || l[1] === sourceIdx);
      if (targetLinks.length === 0) continue;
      const link = targetLinks[Math.floor(Math.random() * targetLinks.length)];
      this.packets.push({
        from: link[0] === sourceIdx ? link[0] : link[1],
        to: link[0] === sourceIdx ? link[1] : link[0],
        progress: 0,
        speed: 0.009 + Math.random() * 0.012,
        color: Math.random() > 0.3 ? '#00ff88' : '#00e5ff'
      });
    }
  }

  setRate(r) { this.packetRate = r; }

  render() {
    this.time += 0.016;
    const ctx = this.ctx, w = this.width, h = this.height;
    ctx.clearRect(0, 0, w, h);

    if (Math.random() < 0.2 * this.packetRate) {
      const rL = this.links[Math.floor(Math.random() * this.links.length)];
      this.packets.push({ from: rL[0], to: rL[1], progress: 0, speed: 0.007, color: '#00ff88' });
    }

    // Fiber conduits
    for (let l of this.links) {
      const n1 = this.nodes[l[0]], n2 = this.nodes[l[1]];
      ctx.beginPath();
      ctx.moveTo(n1.x * w, n1.y * h);
      ctx.lineTo(n2.x * w, n2.y * h);
      ctx.strokeStyle = 'rgba(0, 255, 136, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Packets
    for (let i = this.packets.length - 1; i >= 0; i--) {
      const p = this.packets[i];
      p.progress += p.speed;
      const n1 = this.nodes[p.from], n2 = this.nodes[p.to];
      const px = (n1.x + (n2.x - n1.x) * p.progress) * w;
      const py = (n1.y + (n2.y - n1.y) * p.progress) * h;

      ctx.beginPath();
      ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      if (p.progress >= 1) this.packets.splice(i, 1);
    }

    // Nodes
    for (let n of this.nodes) {
      const nx = n.x * w, ny = n.y * h;
      const pulse = Math.sin(this.time * 3 + n.x * 10) * 3;
      ctx.beginPath();
      ctx.arc(nx, ny, 12 + pulse, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 255, 136, 0.3)';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(nx, ny, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#00ff88';
      ctx.fill();

      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(n.id, nx + 10, ny - 3);
    }
  }
}

// --- 7. ELECTRICITY CANVAS (CLICK FOR AC/DC/EMF SPECS) ---
class ElectricityCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0; this.height = 0; this.time = 0;
    this.mainBreaker = true;
    this.appliances = {
      hvac: { watts: 3200, active: true },
      lights: { watts: 180, active: true },
      induction: { watts: 2400, active: false },
      ev: { watts: 7200, active: false }
    };
    this.conduitPaths = [
      [{ x: 0.78, y: 1.0 }, { x: 0.78, y: 0.42 }],
      [{ x: 0.78, y: 0.42 }, { x: 0.78, y: 0.08 }, { x: 0.38, y: 0.08 }, { x: 0.38, y: 0.35 }],
      [{ x: 0.78, y: 0.58 }, { x: 0.71, y: 0.58 }, { x: 0.71, y: 0.74 }, { x: 0.85, y: 0.74 }],
      [{ x: 0.78, y: 0.85 }, { x: 0.08, y: 0.85 }, { x: 0.08, y: 0.30 }]
    ];
    this.sparks = [];
    this.resize();
    this.bindEvents();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    this.canvas.parentElement.addEventListener('click', (e) => {
      const keys = ['ac', 'dc', 'emf'];
      showMicroCard(keys[Math.floor(Math.random() * keys.length)]);
      this.triggerArc();
    });
  }

  toggleAppliance(key) {
    if (this.appliances[key]) {
      this.appliances[key].active = !this.appliances[key].active;
      this.triggerArc();
    }
  }

  toggleBreaker() {
    this.mainBreaker = !this.mainBreaker;
    this.triggerArc();
  }

  triggerArc() {
    soundEngine.playElecArc();
    const bx = 0.78 * this.width, by = 0.48 * this.height;
    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2;
      const sp = Math.random() * 5 + 2;
      this.sparks.push({
        x: bx, y: by,
        vx: Math.cos(angle) * sp, vy: Math.sin(angle) * sp,
        life: 1.0, decay: Math.random() * 0.08 + 0.04
      });
    }
  }

  getTotalWatts() {
    if (!this.mainBreaker) return 0;
    let t = 0;
    Object.values(this.appliances).forEach(a => { if (a.active) t += a.watts; });
    return t;
  }

  render() {
    this.time += 0.018;
    const ctx = this.ctx, w = this.width, h = this.height;
    ctx.clearRect(0, 0, w, h);
    const watts = this.getTotalWatts();

    if (this.mainBreaker && watts > 0) {
      for (let p of this.conduitPaths) {
        ctx.beginPath();
        ctx.moveTo(p[0].x * w, p[0].y * h);
        for (let i = 1; i < p.length; i++) ctx.lineTo(p[i].x * w, p[i].y * h);
        ctx.strokeStyle = 'rgba(255, 170, 50, 0.8)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx; s.y += s.vy; s.life -= s.decay;
      if (s.life <= 0) { this.sparks.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2 * s.life, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 235, 120, ${s.life})`;
      ctx.fill();
    }

    // Oscilloscope
    const oscW = 200, oscH = 80, oscX = w - oscW - 24, oscY = h - oscH - 24;
    ctx.fillStyle = 'rgba(3, 14, 9, 0.85)';
    ctx.fillRect(oscX, oscY, oscW, oscH);
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.3)';
    ctx.strokeRect(oscX, oscY, oscW, oscH);

    ctx.strokeStyle = this.mainBreaker ? '#00ff88' : '#ff4757';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const amp = this.mainBreaker ? Math.min(22, 6 + (watts / 500)) : 0;
    for (let x = 0; x < oscW; x++) {
      const y = oscY + oscH / 2 + Math.sin((x + this.time * 80) * 0.08) * amp;
      if (x === 0) ctx.moveTo(oscX + x, y); else ctx.lineTo(oscX + x, y);
    }
    ctx.stroke();
  }
}

// --- 8. SOUND CANVAS (CLICK FOR ACOUSTIC SPECS) ---
class SoundCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0; this.height = 0; this.time = 0;
    this.frequency = 440;
    this.speaker = { x: 0.58, y: 0.65 };
    this.reflectionType = 'diffuse';
    this.impulses = [];
    this.resize();
    this.bindEvents();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    this.canvas.parentElement.addEventListener('click', (e) => {
      const keys = ['audible', 'infrasound', 'ultrasound', 'microaudio'];
      showMicroCard(keys[Math.floor(Math.random() * keys.length)]);
      this.triggerImpulse();
    });
  }

  triggerImpulse() {
    this.impulses.push({ x: this.speaker.x * this.width, y: this.speaker.y * this.height, r: 0 });
    soundEngine.setSoundFrequency(this.frequency);
  }

  setFrequency(f) { this.frequency = f; soundEngine.setSoundFrequency(f); }
  setReflection(r) { this.reflectionType = r; }

  render() {
    this.time += 0.02;
    const ctx = this.ctx, w = this.width, h = this.height;
    ctx.clearRect(0, 0, w, h);
    const sx = this.speaker.x * w, sy = this.speaker.y * h;

    for (let i = 0; i < 7; i++) {
      const radius = ((this.time * 90 + i * 45) % (w * 0.8));
      const fade = Math.max(0, 1 - radius / (w * 0.8));
      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(78, 204, 163, ${fade * 0.45})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    for (let i = this.impulses.length - 1; i >= 0; i--) {
      const imp = this.impulses[i];
      imp.r += 8;
      const fade = Math.max(0, 1 - imp.r / (w * 0.8));
      if (fade <= 0) { this.impulses.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(imp.x, imp.y, imp.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 255, 136, ${fade * 0.8})`;
      ctx.stroke();
    }
  }
}

// --- 9. POLLUTION CANVAS (CLICK FOR PM2.5/PM10/VOC SPECS) ---
class PollutionCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.noise = new SimplexNoise(1337);
    this.width = 0; this.height = 0; this.time = 0;
    this.aqi = 65; this.targetAqi = 65;
    this.hepaActive = false;
    this.cursor = { x: -1000, y: -1000, active: false };
    this.particles = [];

    for (let i = 0; i < 400; i++) {
      this.particles.push({
        x: Math.random(), y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0006, vy: (Math.random() - 0.5) * 0.0004 + 0.0001,
        size: Math.random() * 2 + 1, alpha: Math.random() * 0.7 + 0.3,
        seed: Math.random() * 100
      });
    }

    this.resize();
    this.bindEvents();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    this.canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.cursor.x = e.clientX - rect.left;
      this.cursor.y = e.clientY - rect.top;
      this.cursor.active = true;
    });
    this.canvas.parentElement.addEventListener('click', () => {
      const keys = ['pm25', 'pm10', 'voc'];
      showMicroCard(keys[Math.floor(Math.random() * keys.length)]);
    });
  }

  setAqi(v) { this.targetAqi = Number(v); soundEngine.setPollutionIntensity(v); }
  toggleHepa() { this.hepaActive = !this.hepaActive; }

  render() {
    this.time += 0.016;
    this.aqi += (this.targetAqi - this.aqi) * 0.05;
    const ctx = this.ctx, w = this.width, h = this.height;
    ctx.clearRect(0, 0, w, h);

    const norm = Math.min(this.aqi / 500, 1.0);
    if (norm > 0.05) {
      const r = Math.round(15 + norm * 120);
      const g = Math.round(35 + norm * 90);
      const b = Math.round(25 + norm * 15);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${norm * 0.65})`;
      ctx.fillRect(0, 0, w, h);
    }

    const count = Math.floor(norm * 350) + 20;
    for (let i = 0; i < count; i++) {
      const p = this.particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0;
      if (p.y < 0) p.y = 1; if (p.y > 1) p.y = 0;

      let px = p.x * w, py = p.y * h;
      if (this.hepaActive && this.cursor.active) {
        const dx = px - this.cursor.x, dy = py - this.cursor.y;
        const d = Math.hypot(dx, dy);
        if (d < 160) {
          px += (dx / d) * (1 - d / 160) * 10;
          py += (dy / d) * (1 - d / 160) * 10;
        }
      }

      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.fillStyle = norm > 0.4 ? `rgba(255, 175, 60, ${p.alpha * 0.8})` : `rgba(180, 220, 190, ${p.alpha * 0.6})`;
      ctx.fill();
    }
  }
}

// --- 10. EMOTION CANVAS (CLICK FOR ALPHA/BETA/VAGUS SPECS) ---
class EmotionCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.noise = new SimplexNoise(777);
    this.width = 0; this.height = 0; this.time = 0;
    this.revealLevel = 0.5; this.state = 'anxiety'; this.bpm = 78;
    this.particles = [];

    for (let i = 0; i < 140; i++) {
      this.particles.push({
        x: 0.45 + (Math.random() - 0.5) * 0.25,
        y: 0.35 + (Math.random() - 0.5) * 0.45,
        size: Math.random() * 2.5 + 1.2,
        seed: Math.random() * 100
      });
    }

    this.resize();
    this.bindEvents();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    this.canvas.parentElement.addEventListener('click', () => {
      const keys = ['alpha', 'beta', 'vagus'];
      showMicroCard(keys[Math.floor(Math.random() * keys.length)]);
    });
  }

  setReveal(v) { this.revealLevel = Number(v); }
  setState(s) {
    this.state = s;
    if (s === 'calm') this.bpm = 58;
    if (s === 'anxiety') this.bpm = 104;
    if (s === 'focus') this.bpm = 68;
    if (s === 'euphoria') this.bpm = 92;
  }

  render() {
    this.time += 0.016;
    const ctx = this.ctx, w = this.width, h = this.height;
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.50, cy = h * 0.50;

    // Silhouette contour
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx + 80, cy + 240);
    ctx.bezierCurveTo(cx + 60, cy + 120, cx + 45, cy + 40, cx + 35, cy - 20);
    ctx.bezierCurveTo(cx + 55, cy - 40, cx + 60, cy - 70, cx + 50, cy - 110);
    ctx.bezierCurveTo(cx + 35, cy - 160, cx - 40, cy - 160, cx - 60, cy - 110);
    ctx.bezierCurveTo(cx - 75, cy - 50, cx - 60, cy + 30, cx - 45, cy + 80);
    ctx.bezierCurveTo(cx - 70, cy + 140, cx - 120, cy + 180, cx - 140, cy + 240);
    ctx.closePath();
    ctx.fillStyle = `rgba(5, 16, 11, ${1 - this.revealLevel * 0.65})`;
    ctx.fill();
    ctx.strokeStyle = 'rgba(78, 204, 163, 0.4)';
    ctx.stroke();
    ctx.restore();

    if (this.revealLevel > 0.05) {
      for (let p of this.particles) {
        const nX = this.noise.noise2D(p.x * 4 + this.time * 0.1, p.seed);
        const nY = this.noise.noise2D(p.y * 4 + this.time * 0.1, p.seed + 30);
        p.x += nX * 0.001; p.y += nY * 0.001;
        if (p.x < 0.38) p.x = 0.62; if (p.x > 0.62) p.x = 0.38;
        if (p.y < 0.18) p.y = 0.68; if (p.y > 0.68) p.y = 0.18;

        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2);
        ctx.fillStyle = this.state === 'anxiety'
          ? `rgba(255, 75, 90, ${this.revealLevel * 0.8})`
          : `rgba(0, 255, 136, ${this.revealLevel * 0.8})`;
        ctx.fill();
      }
    }
  }
}

// --- 11. CLOSING CANVAS ---
class ClosingCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0; this.height = 0; this.time = 0;
    this.forces = { data: true, electricity: true, sound: true, pollution: true, emotion: true };
    this.masterIntensity = 0.85;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
  }

  toggleForce(f) { if (this.forces[f] !== undefined) this.forces[f] = !this.forces[f]; }
  setIntensity(v) { this.masterIntensity = Number(v); }

  render() {
    this.time += 0.015;
    const ctx = this.ctx, w = this.width, h = this.height;
    ctx.clearRect(0, 0, w, h);
    const alpha = this.masterIntensity;

    if (this.forces.data) {
      ctx.strokeStyle = `rgba(0, 229, 255, ${alpha * 0.35})`;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + Math.cos(a) * (w * 0.5), h * 0.5 + Math.sin(a) * (h * 0.5));
        ctx.lineTo(w * 0.5, h * 0.5);
        ctx.stroke();
      }
    }

    if (this.forces.sound) {
      ctx.strokeStyle = `rgba(78, 204, 163, ${alpha * 0.3})`;
      for (let r = 0; r < 4; r++) {
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, (this.time * 40 + r * 50) % (w * 0.4), 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
}

// ============================================================================
// BOOTSTRAP & EVENT WIRING
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  const heroCanvas = new HeroCanvas(document.getElementById('hero-canvas'));
  const dataCanvas = new DataCanvas(document.getElementById('data-canvas'));
  const electricityCanvas = new ElectricityCanvas(document.getElementById('electricity-canvas'));
  const soundCanvas = new SoundCanvas(document.getElementById('sound-canvas'));
  const pollutionCanvas = new PollutionCanvas(document.getElementById('pollution-canvas'));
  const emotionCanvas = new EmotionCanvas(document.getElementById('emotion-canvas'));
  const closingCanvas = new ClosingCanvas(document.getElementById('closing-canvas'));

  // Micro-Card Close Button
  const closeBtn = document.getElementById('micro-card-close');
  if (closeBtn) closeBtn.addEventListener('click', hideMicroCard);

  // Inspect Chips in all sections
  document.querySelectorAll('.chip-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      showMicroCard(btn.dataset.inspect);
    });
  });

  // Audio Toggle
  const audioBtn = document.getElementById('audio-toggle');
  const audioStatus = document.getElementById('audio-status');
  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      const isEnabled = soundEngine.toggle();
      audioStatus.textContent = isEnabled ? 'AUDIO: SYNTHESIZING' : 'AUDIO: MUTED';
      audioBtn.style.borderColor = isEnabled ? '#00ff88' : 'rgba(0, 255, 136, 0.2)';
      audioBtn.style.color = isEnabled ? '#00ff88' : '#81a894';
    });
  }

  // Hero controls
  document.querySelectorAll('#hero-mode-group .btn-force').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#hero-mode-group .btn-force').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      heroCanvas.setMode(btn.dataset.mode);
    });
  });
  TelemetryHUD.attachLiveCoords(document.getElementById('hero'), document.getElementById('hero-coords'));

  // Data controls
  const dataSlider = document.getElementById('data-rate-slider');
  if (dataSlider) {
    dataSlider.addEventListener('input', (e) => {
      document.getElementById('data-rate-val').textContent = `${e.target.value * 100} Gbps`;
      dataCanvas.setRate(Number(e.target.value));
    });
  }
  const btnBurst = document.getElementById('btn-burst');
  if (btnBurst) btnBurst.addEventListener('click', () => { dataCanvas.spawnPacketBurst(0); soundEngine.playDataPacket(); });

  // Electricity controls
  document.querySelectorAll('#elec-appliances-group .btn-force').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      electricityCanvas.toggleAppliance(btn.dataset.app);
    });
  });
  const btnBreaker = document.getElementById('btn-toggle-breaker');
  if (btnBreaker) {
    btnBreaker.addEventListener('click', () => {
      electricityCanvas.toggleBreaker();
      btnBreaker.textContent = electricityCanvas.mainBreaker ? 'TRIP MAIN BREAKER' : 'RESET BREAKER';
    });
  }
  const btnSurge = document.getElementById('btn-elec-surge');
  if (btnSurge) btnSurge.addEventListener('click', () => electricityCanvas.triggerArc());

  // Sound controls
  const soundSlider = document.getElementById('sound-freq-slider');
  if (soundSlider) {
    soundSlider.addEventListener('input', (e) => {
      document.getElementById('sound-freq-val').textContent = `${e.target.value} Hz`;
      soundCanvas.setFrequency(Number(e.target.value));
    });
  }
  document.querySelectorAll('#sound-reflect-group .btn-force').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#sound-reflect-group .btn-force').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      soundCanvas.setReflection(btn.dataset.ref);
    });
  });
  const btnImpulse = document.getElementById('btn-sound-impulse');
  if (btnImpulse) btnImpulse.addEventListener('click', () => soundCanvas.triggerImpulse());

  // Pollution controls
  const aqiSlider = document.getElementById('aqi-slider');
  if (aqiSlider) {
    aqiSlider.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('aqi-val').textContent = `${v} AQI`;
      pollutionCanvas.setAqi(v);
    });
  }
  const btnHepa = document.getElementById('btn-hepa-toggle');
  if (btnHepa) {
    btnHepa.addEventListener('click', () => {
      pollutionCanvas.toggleHepa();
      btnHepa.classList.toggle('active');
    });
  }

  // Emotion controls
  const revealSlider = document.getElementById('reveal-slider');
  if (revealSlider) {
    revealSlider.addEventListener('input', (e) => {
      document.getElementById('reveal-val').textContent = `${Math.round(e.target.value * 100)}% REVEAL`;
      emotionCanvas.setReveal(e.target.value);
    });
  }
  document.querySelectorAll('#emotion-state-group .btn-force').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#emotion-state-group .btn-force').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      emotionCanvas.setState(btn.dataset.state);
    });
  });

  // Closing controls
  document.querySelectorAll('#closing-toggles .btn-force').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      closingCanvas.toggleForce(btn.dataset.force);
    });
  });
  const closingSlider = document.getElementById('closing-intensity-slider');
  if (closingSlider) {
    closingSlider.addEventListener('input', (e) => {
      document.getElementById('closing-intensity-val').textContent = `${Math.round(e.target.value * 100)}%`;
      closingCanvas.setIntensity(e.target.value);
    });
  }

  // Scroll section detector for spatial sound
  const sections = document.querySelectorAll('.section-world');
  const navLinks = document.querySelectorAll('.nav-item a');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        soundEngine.setSection(entry.target.dataset.section);
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${entry.target.id}`) link.classList.add('active');
          else link.classList.remove('active');
        });
      }
    });
  }, { threshold: 0.45 });
  sections.forEach(sec => observer.observe(sec));

  // Animation Loop
  function animate() {
    heroCanvas.render();
    dataCanvas.render();
    electricityCanvas.render();
    soundCanvas.render();
    pollutionCanvas.render();
    emotionCanvas.render();
    closingCanvas.render();
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
});
