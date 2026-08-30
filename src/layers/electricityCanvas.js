import { soundEngine } from '../audio.js';

export class ElectricityCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.time = 0;

    this.mainBreaker = true;
    this.appliances = {
      hvac: { name: 'HVAC Heat Pump', watts: 3200, active: true },
      lights: { name: 'Pendant Luminaire', watts: 180, active: true },
      induction: { name: 'Induction Cooktop', watts: 2400, active: false },
      ev: { name: 'EV 32A Wallbox', watts: 7200, active: false }
    };

    this.conduitPaths = [];
    this.currentPulses = [];
    this.sparkParticles = [];

    this.initConduits();
    this.bindEvents();
    this.resize();
  }

  initConduits() {
    // Matched with the architectural cutaway image layout
    this.conduitPaths = [
      // Main service riser from ground to panel
      [
        { x: 0.78, y: 1.0 }, { x: 0.78, y: 0.58 }, { x: 0.78, y: 0.42 }
      ],
      // Upper ceiling ring feed to pendant lamp
      [
        { x: 0.78, y: 0.42 }, { x: 0.78, y: 0.08 }, { x: 0.38, y: 0.08 }, { x: 0.38, y: 0.35 }
      ],
      // Mid-level wall conduit to switch & living room outlet
      [
        { x: 0.78, y: 0.58 }, { x: 0.71, y: 0.58 }, { x: 0.71, y: 0.74 }, { x: 0.85, y: 0.74 }
      ],
      // Floor channel running to lower living area
      [
        { x: 0.78, y: 0.85 }, { x: 0.08, y: 0.85 }, { x: 0.08, y: 0.30 }
      ],
      // Left wall vertical riser
      [
        { x: 0.08, y: 0.30 }, { x: 0.08, y: 0.04 }, { x: 0.34, y: 0.04 }
      ]
    ];
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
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
    // Spawn spark particles near breaker box
    const bx = 0.78 * this.width;
    const by = 0.48 * this.height;
    for (let i = 0; i < 25; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      this.sparkParticles.push({
        x: bx,
        y: by,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        decay: Math.random() * 0.06 + 0.03,
        size: Math.random() * 2.5 + 1
      });
    }
  }

  getTotalWatts() {
    if (!this.mainBreaker) return 0;
    let total = 0;
    Object.values(this.appliances).forEach(app => {
      if (app.active) total += app.watts;
    });
    return total;
  }

  render(timestamp) {
    this.time += 0.018;

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    const totalWatts = this.getTotalWatts();
    const currentAmps = (totalWatts / 240).toFixed(1);

    // Layer 2: Atmospheric EMF Glow & Breaker Box Ambient Heat
    this.renderAtmosphere(ctx, w, h, totalWatts);

    // Layer 3: Conduit Current Flow & Sinusoidal Electron Motion
    if (this.mainBreaker && totalWatts > 0) {
      this.renderConduits(ctx, w, h, totalWatts);
      this.renderCurrentPulses(ctx, w, h);
    }

    // Render Sparks
    this.renderSparks(ctx);

    // Render Oscilloscope in corner
    this.renderOscilloscope(ctx, w, h, totalWatts);
  }

  renderAtmosphere(ctx, w, h, totalWatts) {
    if (!this.mainBreaker) return;
    const intensity = Math.min(totalWatts / 12000, 1.0);

    // Warm electrical conduit aura along the wall
    const bx = 0.78 * w;
    const by = 0.48 * h;
    const glowGrad = ctx.createRadialGradient(bx, by, 10, bx, by, 260);
    glowGrad.addColorStop(0, `rgba(255, 170, 40, ${0.18 * intensity})`);
    glowGrad.addColorStop(0.6, `rgba(255, 110, 20, ${0.05 * intensity})`);
    glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, w, h);
  }

  renderConduits(ctx, w, h, totalWatts) {
    const flowSpeed = (totalWatts / 2000) * 0.05 + 0.02;

    for (let path of this.conduitPaths) {
      ctx.beginPath();
      ctx.moveTo(path[0].x * w, path[0].y * h);
      for (let i = 1; i < path.length; i++) {
        ctx.lineTo(path[i].x * w, path[i].y * h);
      }

      // Outer copper glow
      ctx.strokeStyle = 'rgba(255, 140, 30, 0.35)';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Sharp glowing current core
      ctx.strokeStyle = 'rgba(255, 230, 150, 0.9)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Flowing AC electron pulses
      const numPulses = 4;
      for (let p = 0; p < numPulses; p++) {
        const t = ((this.time * flowSpeed + p / numPulses) % 1);
        const pt = this.getPointOnPath(path, t, w, h);
        if (pt) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = '#ffb300';
          ctx.shadowBlur = 12;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
    }
  }

  getPointOnPath(path, t, w, h) {
    // Simple segmented interpolation
    const totalSegments = path.length - 1;
    const seg = Math.min(Math.floor(t * totalSegments), totalSegments - 1);
    const segT = (t * totalSegments) - seg;
    const p1 = path[seg];
    const p2 = path[seg + 1];
    return {
      x: (p1.x + (p2.x - p1.x) * segT) * w,
      y: (p1.y + (p2.y - p1.y) * segT) * h
    };
  }

  renderCurrentPulses(ctx, w, h) {
    // Automatic micro bursts
    if (Math.random() < 0.08) {
      const pathIdx = Math.floor(Math.random() * this.conduitPaths.length);
      this.currentPulses.push({ path: this.conduitPaths[pathIdx], t: 0 });
    }

    for (let i = this.currentPulses.length - 1; i >= 0; i--) {
      const pulse = this.currentPulses[i];
      pulse.t += 0.02;
      const pt = this.getPointOnPath(pulse.path, pulse.t, w, h);
      if (pt) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#ffeaa7';
        ctx.fill();
      }
      if (pulse.t >= 1) {
        this.currentPulses.splice(i, 1);
      }
    }
  }

  renderSparks(ctx) {
    for (let i = this.sparkParticles.length - 1; i >= 0; i--) {
      const sp = this.sparkParticles[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.15; // Gravity
      sp.life -= sp.decay;

      if (sp.life <= 0) {
        this.sparkParticles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 235, 120, ${sp.life})`;
      ctx.shadowColor = '#ff9f43';
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  renderOscilloscope(ctx, w, h, totalWatts) {
    // HUD Live Oscilloscope in bottom-right corner
    const oscW = 220;
    const oscH = 90;
    const oscX = w - oscW - 24;
    const oscY = h - oscH - 24;

    ctx.save();
    ctx.fillStyle = 'rgba(3, 14, 9, 0.85)';
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.4)';
    ctx.lineWidth = 1;
    ctx.fillRect(oscX, oscY, oscW, oscH);
    ctx.strokeRect(oscX, oscY, oscW, oscH);

    // Grid lines
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.1)';
    ctx.beginPath();
    ctx.moveTo(oscX, oscY + oscH / 2);
    ctx.lineTo(oscX + oscW, oscY + oscH / 2);
    ctx.stroke();

    // Waveform
    ctx.strokeStyle = this.mainBreaker ? '#00ff88' : '#ff4757';
    ctx.lineWidth = 1.8;
    ctx.beginPath();

    const amplitude = this.mainBreaker ? Math.min(25, 6 + (totalWatts / 400)) : 0;
    const freq = 0.08;

    for (let x = 0; x < oscW; x++) {
      const y = oscY + oscH / 2 + Math.sin((x + this.time * 90) * freq) * amplitude;
      if (x === 0) ctx.moveTo(oscX + x, y);
      else ctx.lineTo(oscX + x, y);
    }
    ctx.stroke();

    // Text metrics
    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00ff88';
    ctx.fillText('AC WAVEFORM // 60.00 Hz', oscX + 8, oscY + 14);

    ctx.fillStyle = '#ffffff';
    ctx.fillText(`VOLTS: ${this.mainBreaker ? '120.4 V' : '0.0 V'}`, oscX + 8, oscY + oscH - 18);
    ctx.fillText(`LOAD: ${totalWatts} W`, oscX + 8, oscY + oscH - 6);

    const amps = (totalWatts / 120).toFixed(1);
    ctx.fillText(`AMPS: ${amps} A`, oscX + 130, oscY + oscH - 6);

    ctx.restore();
  }
}
