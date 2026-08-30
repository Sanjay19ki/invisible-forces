export class ClosingCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.time = 0;

    this.forces = {
      data: true,
      electricity: true,
      sound: true,
      pollution: true,
      emotion: true
    };
    this.masterIntensity = 0.85;

    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
  }

  toggleForce(forceName) {
    if (this.forces[forceName] !== undefined) {
      this.forces[forceName] = !this.forces[forceName];
    }
  }

  setIntensity(val) {
    this.masterIntensity = Number(val);
  }

  render(timestamp) {
    this.time += 0.015;

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    const alpha = this.masterIntensity;

    // Atmospheric composite void
    const voidGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.7);
    voidGrad.addColorStop(0, `rgba(10, 32, 22, ${alpha * 0.6})`);
    voidGrad.addColorStop(0.7, `rgba(4, 14, 9, ${alpha * 0.85})`);
    voidGrad.addColorStop(1, 'rgba(1, 4, 3, 0.98)');
    ctx.fillStyle = voidGrad;
    ctx.fillRect(0, 0, w, h);

    // 1. Data Network lines converging to center
    if (this.forces.data) {
      ctx.strokeStyle = `rgba(0, 229, 255, ${alpha * 0.35})`;
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const x1 = w * 0.5 + Math.cos(angle) * (w * 0.6);
        const y1 = h * 0.5 + Math.sin(angle) * (h * 0.6);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(
          w * 0.5 + Math.cos(angle + 0.3) * (w * 0.2),
          h * 0.5 + Math.sin(angle + 0.3) * (h * 0.2),
          w * 0.5, h * 0.5,
          w * 0.5, h * 0.5
        );
        ctx.stroke();

        // Moving data packets
        const t = (this.time * 0.5 + i * 0.12) % 1;
        const px = x1 + (w * 0.5 - x1) * t;
        const py = y1 + (h * 0.5 - y1) * t;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#00e5ff';
        ctx.fill();
      }
    }

    // 2. Electrical Conduit Arcs
    if (this.forces.electricity) {
      ctx.strokeStyle = `rgba(255, 180, 50, ${alpha * 0.45})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let step = 0; step < 50; step++) {
        const t = step / 50;
        const x = t * w;
        const y = h * 0.82 + Math.sin(t * 18 - this.time * 6) * 12;
        if (step === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // 3. Sound Wave Concentric Ripples
    if (this.forces.sound) {
      ctx.strokeStyle = `rgba(78, 204, 163, ${alpha * 0.3})`;
      ctx.lineWidth = 1;
      for (let r = 0; r < 5; r++) {
        const rad = ((this.time * 40 + r * 60) % (w * 0.45));
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 4. Airborne Particles
    if (this.forces.pollution) {
      ctx.fillStyle = `rgba(220, 245, 230, ${alpha * 0.4})`;
      for (let p = 0; p < 45; p++) {
        const px = ((p * 97 + this.time * 15) % w);
        const py = ((p * 61 + Math.sin(this.time + p) * 20) % h);
        ctx.beginPath();
        ctx.arc(px, py, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5. Human Silhouette & Emotional Heart Pulse in Center
    if (this.forces.emotion) {
      const heartPulse = Math.sin(this.time * 3) * 0.5 + 0.5;
      const coreGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 5, w * 0.5, h * 0.5, 90 + heartPulse * 30);
      coreGrad.addColorStop(0, `rgba(255, 80, 110, ${alpha * 0.4})`);
      coreGrad.addColorStop(0.5, `rgba(0, 255, 136, ${alpha * 0.15})`);
      coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, 120, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
