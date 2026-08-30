import { SimplexNoise } from '../utils/noise.js';

export class HeroCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.noise = new SimplexNoise(42);
    this.width = 0;
    this.height = 0;
    this.mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false, radius: 220 };
    this.time = 0;
    this.mode = 'all'; // all, data, electricity, sound, pollution, emotion
    this.motes = [];
    this.waveRipples = [];
    this.packets = [];

    this.initMotes(90);
    this.bindEvents();
    this.resize();
  }

  initMotes(count) {
    this.motes = [];
    for (let i = 0; i < count; i++) {
      this.motes.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0004,
        vy: (Math.random() - 0.5) * 0.0003 - 0.0001,
        size: Math.random() * 2.2 + 0.8,
        alpha: Math.random() * 0.6 + 0.2,
        phase: Math.random() * Math.PI * 2,
        forceType: ['data', 'elec', 'sound', 'poll', 'emo'][Math.floor(Math.random() * 5)]
      });
    }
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
      this.mouse.active = true;
    });

    this.canvas.parentElement.addEventListener('mouseleave', () => {
      this.mouse.targetX = this.width * 0.5;
      this.mouse.targetY = this.height * 0.5;
    });
  }

  setMode(mode) {
    this.mode = mode;
  }

  render(timestamp) {
    this.time += 0.015;
    // Smooth mouse interpolation
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.08;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.08;

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    // Layer 2: Atmospheric Volumetric Light Beams and Fog Drift
    this.renderAtmosphere(ctx, w, h);

    // Layer 3: Interactive Phenomenon Composite
    this.renderPhenomena(ctx, w, h);

    // Render Reveal Lens reticle & HUD tags
    this.renderLensReticle(ctx);
  }

  renderAtmosphere(ctx, w, h) {
    // Volumetric subtle green light cone from top right
    const grad = ctx.createRadialGradient(w * 0.7, h * 0.2, 50, w * 0.7, h * 0.2, w * 0.9);
    grad.addColorStop(0, 'rgba(30, 95, 65, 0.15)');
    grad.addColorStop(0.5, 'rgba(10, 40, 28, 0.08)');
    grad.addColorStop(1, 'rgba(3, 9, 6, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Drifting micro atmospheric dust motes
    for (let m of this.motes) {
      m.x += m.vx;
      m.y += m.vy;
      if (m.x < 0) m.x = 1;
      if (m.x > 1) m.x = 0;
      if (m.y < 0) m.y = 1;
      if (m.y > 1) m.y = 0;

      const px = m.x * w;
      const py = m.y * h;
      const pulse = Math.sin(this.time * 2 + m.phase);
      const alpha = m.alpha * (0.6 + 0.4 * pulse);

      ctx.beginPath();
      ctx.arc(px, py, m.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(130, 255, 185, ${alpha * 0.6})`;
      ctx.fill();
    }
  }

  renderPhenomena(ctx, w, h) {
    const mx = this.mouse.x;
    const my = this.mouse.y;
    const r = this.mouse.radius;

    // Reveal lens clipping / field
    ctx.save();

    // 1. Sound wave concentric circles emanating from center-right
    if (this.mode === 'all' || this.mode === 'sound') {
      ctx.strokeStyle = 'rgba(78, 204, 163, 0.25)';
      ctx.lineWidth = 1.5;
      const soundSourceX = w * 0.72;
      const soundSourceY = h * 0.42;

      for (let i = 0; i < 7; i++) {
        const radius = ((this.time * 45 + i * 55) % (w * 0.65));
        const fade = Math.max(0, 1 - radius / (w * 0.65));
        ctx.beginPath();
        ctx.arc(soundSourceX, soundSourceY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(78, 204, 163, ${fade * 0.35})`;
        ctx.stroke();
      }
    }

    // 2. Data flow vectors (Fiber optic pulsing conduits)
    if (this.mode === 'all' || this.mode === 'data') {
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      // Ceiling tray lines
      for (let j = 0; j < 3; j++) {
        const yOffset = h * 0.12 + j * 16;
        ctx.moveTo(0, yOffset);
        ctx.bezierCurveTo(w * 0.3, yOffset + 20, w * 0.6, yOffset - 10, w, yOffset + 30);
      }
      ctx.stroke();

      // Moving packets along the line
      for (let k = 0; k < 5; k++) {
        const t = ((this.time * 0.4 + k * 0.22) % 1);
        const px = t * w;
        const py = h * 0.12 + Math.sin(t * Math.PI * 2) * 15;

        const pGrad = ctx.createRadialGradient(px, py, 1, px, py, 14);
        pGrad.addColorStop(0, '#00e5ff');
        pGrad.addColorStop(1, 'rgba(0, 229, 255, 0)');
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, 14, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 3. Electrical sine current conduit on the left wall
    if (this.mode === 'all' || this.mode === 'electricity') {
      ctx.strokeStyle = 'rgba(255, 200, 80, 0.7)';
      ctx.lineWidth = 2.2;
      ctx.shadowColor = 'rgba(255, 180, 50, 0.8)';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      const startX = w * 0.08;
      ctx.moveTo(startX, 0);
      for (let y = 0; y < h; y += 4) {
        const curX = startX + Math.sin(y * 0.04 - this.time * 8) * 4;
        ctx.lineTo(curX, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // 4. Human Biometric Resonance (Aura near central silhouette)
    if (this.mode === 'all' || this.mode === 'emotion') {
      const silX = w * 0.70;
      const silY = h * 0.52;
      const heartPulse = Math.sin(this.time * 3.5) * 0.5 + 0.5;
      const auraGrad = ctx.createRadialGradient(silX, silY, 20, silX, silY, 180 + heartPulse * 40);
      auraGrad.addColorStop(0, `rgba(255, 80, 110, ${0.25 + heartPulse * 0.15})`);
      auraGrad.addColorStop(0.6, 'rgba(100, 240, 180, 0.08)');
      auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(silX, silY, 220, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  renderLensReticle(ctx) {
    const mx = this.mouse.x;
    const my = this.mouse.y;
    const r = this.mouse.radius;

    // Reticle boundary
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.35)';
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(mx, my, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Crosshairs
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.6)';
    ctx.beginPath();
    ctx.moveTo(mx - 15, my); ctx.lineTo(mx + 15, my);
    ctx.moveTo(mx, my - 15); ctx.lineTo(mx, my + 15);
    ctx.stroke();

    // HUD micro-labels
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00ff88';
    ctx.fillText(`REVEAL LENS // RAD:${r}px`, mx + r * 0.7 + 10, my - r * 0.7);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.fillText(`SPECTRAL_SCAN: ${this.mode.toUpperCase()}`, mx + r * 0.7 + 10, my - r * 0.7 + 14);

    ctx.restore();
  }
}
