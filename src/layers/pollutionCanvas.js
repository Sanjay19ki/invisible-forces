import { soundEngine } from '../audio.js';
import { SimplexNoise } from '../utils/noise.js';

export class PollutionCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.noise = new SimplexNoise(1337);
    this.width = 0;
    this.height = 0;
    this.time = 0;

    this.aqi = 65; // Initial AQI
    this.targetAqi = 65;
    this.hepaActive = false;
    this.cursor = { x: -1000, y: -1000, active: false };

    this.particles = [];
    this.maxParticles = 600;

    this.initParticles();
    this.bindEvents();
    this.resize();
  }

  initParticles() {
    this.particles = [];
    for (let i = 0; i < this.maxParticles; i++) {
      const type = Math.random() > 0.35 ? 'pm25' : (Math.random() > 0.5 ? 'pm10' : 'voc');
      this.particles.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0006,
        vy: (Math.random() - 0.5) * 0.0004 + 0.0001,
        type: type,
        size: type === 'pm25' ? (Math.random() * 1.5 + 0.8) : (type === 'pm10' ? (Math.random() * 3.5 + 2.5) : 0.9),
        alpha: Math.random() * 0.7 + 0.3,
        seed: Math.random() * 100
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
    this.canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.cursor.x = e.clientX - rect.left;
      this.cursor.y = e.clientY - rect.top;
      this.cursor.active = true;
    });

    this.canvas.parentElement.addEventListener('mouseleave', () => {
      this.cursor.active = false;
    });
  }

  setAqi(val) {
    this.targetAqi = Number(val);
    soundEngine.setPollutionIntensity(this.targetAqi);
  }

  toggleHepa() {
    this.hepaActive = !this.hepaActive;
  }

  render(timestamp) {
    this.time += 0.016;
    // Smooth AQI transition
    this.aqi += (this.targetAqi - this.aqi) * 0.05;

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    // Layer 2: Dynamic Atmospheric Smog Haze & Contrast Attenuation
    this.renderSmogAtmosphere(ctx, w, h);

    // Layer 3: Brownian Motion Particulate Matter (PM2.5 & PM10)
    this.renderParticles(ctx, w, h);

    // Render HEPA Purifier vortex field if active or near cursor
    if (this.hepaActive) {
      this.renderHepaField(ctx, w, h);
    }
  }

  renderSmogAtmosphere(ctx, w, h) {
    const normAqi = Math.min(this.aqi / 500, 1.0);
    if (normAqi < 0.05) return;

    // Atmospheric Smog Layer
    // As AQI rises, color shifts from transparent misty green to dense ochre/brown smog
    const hazeGrad = ctx.createLinearGradient(0, 0, 0, h);

    // Color interpolation
    const r = Math.round(15 + normAqi * 130);
    const g = Math.round(35 + normAqi * 95);
    const b = Math.round(25 + normAqi * 15);
    const alpha = normAqi * 0.75;

    hazeGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha * 0.6})`);
    hazeGrad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${alpha * 0.85})`);
    hazeGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${alpha})`);

    ctx.fillStyle = hazeGrad;
    ctx.fillRect(0, 0, w, h);

    // Street level heavy particulate blanket
    if (normAqi > 0.4) {
      const blanketGrad = ctx.createRadialGradient(w * 0.5, h * 0.7, 50, w * 0.5, h * 0.7, w * 0.8);
      blanketGrad.addColorStop(0, `rgba(160, 120, 50, ${(normAqi - 0.4) * 0.5})`);
      blanketGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = blanketGrad;
      ctx.fillRect(0, 0, w, h);
    }
  }

  renderParticles(ctx, w, h) {
    const normAqi = Math.min(this.aqi / 500, 1.0);
    const activeCount = Math.floor(normAqi * this.maxParticles) + 15;

    for (let i = 0; i < activeCount; i++) {
      const p = this.particles[i];

      // Brownian noise velocity
      const nX = this.noise.noise2D(p.x * 3 + this.time * 0.2, p.seed);
      const nY = this.noise.noise2D(p.y * 3 + this.time * 0.2, p.seed + 50);

      p.x += p.vx + nX * 0.0004;
      p.y += p.vy + nY * 0.0004;

      if (p.x < 0) p.x = 1;
      if (p.x > 1) p.x = 0;
      if (p.y < 0) p.y = 1;
      if (p.y > 1) p.y = 0;

      let px = p.x * w;
      let py = p.y * h;

      // Repulsion from HEPA purifier
      if (this.hepaActive && this.cursor.active) {
        const dx = px - this.cursor.x;
        const dy = py - this.cursor.y;
        const dist = Math.hypot(dx, dy);
        const hepaRadius = 180;
        if (dist < hepaRadius) {
          const push = (1 - dist / hepaRadius) * 6;
          px += (dx / dist) * push;
          py += (dy / dist) * push;
        }
      }

      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);

      if (p.type === 'pm25') {
        // Ultra-fine toxic particulate
        ctx.fillStyle = normAqi > 0.5
          ? `rgba(255, 165, 50, ${p.alpha * 0.85})`
          : `rgba(180, 220, 190, ${p.alpha * 0.6})`;
      } else if (p.type === 'pm10') {
        // Coarse dust
        ctx.fillStyle = `rgba(140, 130, 100, ${p.alpha * 0.75})`;
      } else {
        // Gaseous VOC cluster
        ctx.fillStyle = `rgba(100, 255, 200, ${p.alpha * 0.4})`;
      }

      ctx.fill();
    }
  }

  renderHepaField(ctx, w, h) {
    if (!this.cursor.active) return;
    const cx = this.cursor.x;
    const cy = this.cursor.y;
    const r = 180;

    ctx.save();
    // Clean vortex boundary
    ctx.strokeStyle = '#00ff88';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // Clean air bloom
    const cleanGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    cleanGrad.addColorStop(0, 'rgba(0, 255, 136, 0.12)');
    cleanGrad.addColorStop(1, 'rgba(0, 255, 136, 0)');
    ctx.fillStyle = cleanGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00ff88';
    ctx.fillText('HEPA H14 MICRO-CLEAN ZONE', cx - 75, cy - r - 10);
    ctx.fillText('EFFICIENCY: 99.97% @ 0.3\u03BCm', cx - 75, cy + r + 20);

    ctx.restore();
  }
}
