import { soundEngine } from '../audio.js';

export class SoundCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.time = 0;

    // Monolithic speaker location relative to image
    this.speaker = { x: 0.58, y: 0.65 };
    this.frequency = 440; // Hz
    this.waveType = 'sine'; // sine, harmonic, impulse, binaural
    this.reflectionType = 'diffuse'; // diffuse, hard, anechoic
    this.isMuted = false;

    this.wavefronts = [];
    this.particles = [];
    this.impulses = [];

    this.initAcousticAirfield();
    this.bindEvents();
    this.resize();
  }

  initAcousticAirfield() {
    // Air molecules for acoustic pressure displacement visualization
    this.particles = [];
    const count = 140;
    for (let i = 0; i < count; i++) {
      this.particles.push({
        baseX: Math.random(),
        baseY: Math.random(),
        x: 0,
        y: 0,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.3
      });
    }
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
      const clickX = (e.clientX - rect.left) / this.width;
      const clickY = (e.clientY - rect.top) / this.height;

      // Spawn acoustic impulse pulse
      this.triggerImpulse(clickX, clickY);
    });
  }

  triggerImpulse(x = this.speaker.x, y = this.speaker.y) {
    this.impulses.push({
      x: x * this.width,
      y: y * this.height,
      radius: 0,
      maxRadius: Math.max(this.width, this.height) * 0.9,
      intensity: 1.0,
      freq: this.frequency
    });
    soundEngine.setSoundFrequency(this.frequency);
  }

  setFrequency(freq) {
    this.frequency = freq;
    soundEngine.setSoundFrequency(freq);
  }

  setWaveType(type) {
    this.waveType = type;
  }

  setReflection(type) {
    this.reflectionType = type;
  }

  render(timestamp) {
    this.time += 0.02;

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    const sx = this.speaker.x * w;
    const sy = this.speaker.y * h;

    // Layer 2: Volumetric Acoustic Light Shafts & Studio Atmosphere
    this.renderAtmosphere(ctx, w, h);

    // Layer 3: Physical Sound Wavefronts, Wall Reflections & Particle Compression
    this.renderWavefronts(ctx, w, h, sx, sy);
    this.renderWallReflections(ctx, w, h, sx, sy);
    this.renderAirMolecules(ctx, w, h, sx, sy);
    this.renderImpulses(ctx);
    this.renderAcousticHUD(ctx, w, h);
  }

  renderAtmosphere(ctx, w, h) {
    // Light beam from top-left studio window cutting across room
    const beamGrad = ctx.createLinearGradient(w * 0.1, 0, w * 0.7, h * 0.8);
    beamGrad.addColorStop(0, 'rgba(120, 240, 180, 0.12)');
    beamGrad.addColorStop(0.4, 'rgba(40, 140, 90, 0.05)');
    beamGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(w * 0.05, 0);
    ctx.lineTo(w * 0.35, 0);
    ctx.lineTo(w * 0.85, h);
    ctx.lineTo(w * 0.45, h);
    ctx.closePath();
    ctx.fill();
  }

  renderWavefronts(ctx, w, h, sx, sy) {
    // Number of active concentric wavefronts
    const numWaves = 10;
    const waveSpeed = 80 + (this.frequency / 20); // Faster speed for higher pitch
    const waveSpacing = Math.max(25, 4000 / this.frequency);

    for (let i = 0; i < numWaves; i++) {
      const radius = ((this.time * waveSpeed + i * waveSpacing) % (w * 0.85));
      const distRatio = radius / (w * 0.85);
      const intensity = Math.max(0, 1 - Math.pow(distRatio, 1.4));

      // Wave distortion for harmonic vs pure sine
      ctx.save();
      ctx.beginPath();
      const segments = 60;
      for (let s = 0; s <= segments; s++) {
        const angle = (s / segments) * Math.PI * 2;
        let rOffset = 0;
        if (this.waveType === 'harmonic') {
          rOffset = Math.sin(angle * 6 + this.time * 4) * 6;
        } else if (this.waveType === 'binaural') {
          rOffset = Math.cos(angle * 2 + this.time * 2) * 12;
        }

        const r = radius + rOffset;
        const px = sx + Math.cos(angle) * r;
        const py = sy + Math.sin(angle) * r;

        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      // Atmospheric acoustic wavefront line
      ctx.strokeStyle = `rgba(78, 204, 163, ${intensity * 0.55})`;
      ctx.lineWidth = Math.max(1, 4 * (1 - distRatio));
      ctx.stroke();

      ctx.restore();
    }
  }

  renderWallReflections(ctx, w, h, sx, sy) {
    if (this.reflectionType === 'anechoic') return; // Absorbed

    // Wall reflection boundary: acoustic slats on wall (x: 0.45 to 0.9, y: 0.2 to 0.6)
    const wallX = w * 0.75;
    const wallY = h * 0.35;

    const reflectCount = this.reflectionType === 'diffuse' ? 7 : 4;
    for (let i = 0; i < reflectCount; i++) {
      const r = ((this.time * 60 + i * 40) % (w * 0.45));
      const fade = Math.max(0, 1 - r / (w * 0.45));

      ctx.beginPath();
      // Reflected arc facing back towards the room
      ctx.arc(wallX, wallY, r, Math.PI * 0.6, Math.PI * 1.4);
      ctx.strokeStyle = this.reflectionType === 'diffuse'
        ? `rgba(0, 229, 255, ${fade * 0.3})`
        : `rgba(255, 230, 120, ${fade * 0.45})`;
      ctx.lineWidth = 1.5;
      if (this.reflectionType === 'diffuse') {
        ctx.setLineDash([4, 4]);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  renderAirMolecules(ctx, w, h, sx, sy) {
    for (let p of this.particles) {
      const baseX = p.baseX * w;
      const baseY = p.baseY * h;

      // Distance to speaker
      const dx = baseX - sx;
      const dy = baseY - sy;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);

      // Acoustic pressure wave displacement
      const wavePhase = (dist - this.time * 120) / 30;
      const displacement = Math.sin(wavePhase) * Math.max(0, 12 * (1 - dist / (w * 0.8)));

      p.x = baseX + Math.cos(angle) * displacement;
      p.y = baseY + Math.sin(angle) * displacement;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(130, 255, 200, ${p.alpha * 0.5})`;
      ctx.fill();
    }
  }

  renderImpulses(ctx) {
    for (let i = this.impulses.length - 1; i >= 0; i--) {
      const imp = this.impulses[i];
      imp.radius += 8;
      imp.intensity = Math.max(0, 1 - imp.radius / imp.maxRadius);

      if (imp.intensity <= 0) {
        this.impulses.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(imp.x, imp.y, imp.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 255, 136, ${imp.intensity * 0.7})`;
      ctx.lineWidth = 3 * imp.intensity;
      ctx.stroke();
    }
  }

  renderAcousticHUD(ctx, w, h) {
    // Speaker source reticle
    const sx = this.speaker.x * w;
    const sy = this.speaker.y * h;

    ctx.save();
    ctx.strokeStyle = '#00ff88';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(sx, sy, 18, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00ff88';
    ctx.fillText('SPEAKER MONOLITH (POINT SOURCE)', sx + 24, sy - 4);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillText(`FREQ: ${this.frequency} Hz // \u03BB = ${(343 / this.frequency).toFixed(2)}m`, sx + 24, sy + 8);
    ctx.fillText(`WALL_DISPERSION: ${this.reflectionType.toUpperCase()}`, sx + 24, sy + 20);

    ctx.restore();
  }
}
