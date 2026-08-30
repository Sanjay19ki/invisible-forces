import { soundEngine } from '../audio.js';
import { SimplexNoise } from '../utils/noise.js';

export class EmotionCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.noise = new SimplexNoise(777);
    this.width = 0;
    this.height = 0;
    this.time = 0;

    this.revealLevel = 0.5; // 0 (External Calm) to 1.0 (Full Internal Storm)
    this.state = 'anxiety'; // calm, anxiety, focus, euphoria
    this.bpm = 78;
    this.lastBeat = 0;

    this.fluidParticles = [];
    this.synapses = [];

    this.initFluidSystem();
    this.bindEvents();
    this.resize();
  }

  initFluidSystem() {
    this.fluidParticles = [];
    const count = 180;
    for (let i = 0; i < count; i++) {
      this.fluidParticles.push({
        x: 0.45 + (Math.random() - 0.5) * 0.25,
        y: 0.35 + (Math.random() - 0.5) * 0.45,
        vx: (Math.random() - 0.5) * 0.001,
        vy: (Math.random() - 0.5) * 0.001,
        size: Math.random() * 2.5 + 1.2,
        seed: Math.random() * 200,
        energy: Math.random()
      });
    }

    // Neural Synapse paths inside silhouette torso and head
    this.synapses = [
      // Brain core to Vagus nerve
      [{ x: 0.52, y: 0.24 }, { x: 0.50, y: 0.32 }, { x: 0.48, y: 0.45 }, { x: 0.48, y: 0.60 }],
      // Prefrontal cortex branch
      [{ x: 0.52, y: 0.24 }, { x: 0.56, y: 0.20 }, { x: 0.60, y: 0.22 }],
      // Cardiac plexus
      [{ x: 0.48, y: 0.45 }, { x: 0.44, y: 0.48 }, { x: 0.42, y: 0.52 }],
      [{ x: 0.48, y: 0.45 }, { x: 0.52, y: 0.49 }, { x: 0.54, y: 0.56 }]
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

  setReveal(val) {
    this.revealLevel = Number(val);
  }

  setState(stateName) {
    this.state = stateName;
    if (stateName === 'calm') this.bpm = 58;
    if (stateName === 'anxiety') this.bpm = 104;
    if (stateName === 'focus') this.bpm = 68;
    if (stateName === 'euphoria') this.bpm = 92;
  }

  render(timestamp) {
    this.time += 0.016;

    // Heartbeat timing
    const beatInterval = 60 / this.bpm;
    const beatPhase = (this.time % beatInterval) / beatInterval;
    const isBeat = beatPhase < 0.12;

    if (isBeat && this.time - this.lastBeat > beatInterval * 0.8) {
      this.lastBeat = this.time;
      if (this.revealLevel > 0.3) {
        soundEngine.triggerHeartbeat();
      }
    }

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    // Layer 1/2: Editorial Silhouette Render & Studio Rim Lighting
    this.renderSilhouetteEnvironment(ctx, w, h);

    // Layer 2: Emotional Aura & Heart Resonance
    this.renderAuraAtmosphere(ctx, w, h, beatPhase);

    // Layer 3: Internal Emotional Storm (Particles, Synapses, Turbulence)
    if (this.revealLevel > 0.05) {
      this.renderInternalStorm(ctx, w, h, beatPhase);
      this.renderSynapses(ctx, w, h);
    }

    // Telemetry Readout
    this.renderBiometricsHUD(ctx, w, h, beatPhase);
  }

  renderSilhouetteEnvironment(ctx, w, h) {
    // Elegant artistic human figure silhouette in profile
    const cx = w * 0.50;
    const cy = h * 0.50;

    // Atmospheric studio background vignette
    const bgGrad = ctx.createRadialGradient(cx, cy * 0.8, 80, cx, cy * 0.8, w * 0.6);
    bgGrad.addColorStop(0, 'rgba(14, 42, 28, 0.4)');
    bgGrad.addColorStop(0.7, 'rgba(6, 18, 12, 0.2)');
    bgGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Outer silhouette contour
    ctx.save();
    ctx.beginPath();
    // Head / Neck / Shoulder profile curve
    ctx.moveTo(cx + 80, cy + 240); // shoulder right
    ctx.bezierCurveTo(cx + 60, cy + 120, cx + 45, cy + 40, cx + 35, cy - 20); // neck/jaw
    ctx.bezierCurveTo(cx + 55, cy - 40, cx + 60, cy - 70, cx + 50, cy - 110); // nose/forehead
    ctx.bezierCurveTo(cx + 35, cy - 160, cx - 40, cy - 160, cx - 60, cy - 110); // crown/hair
    ctx.bezierCurveTo(cx - 75, cy - 50, cx - 60, cy + 30, cx - 45, cy + 80); // back of head/neck
    ctx.bezierCurveTo(cx - 70, cy + 140, cx - 120, cy + 180, cx - 140, cy + 240); // shoulder left
    ctx.closePath();

    // Exterior Calm Silhouette Fill
    ctx.fillStyle = `rgba(5, 16, 11, ${1 - this.revealLevel * 0.65})`;
    ctx.fill();

    // Editorial Rim Light on profile edge
    ctx.strokeStyle = 'rgba(78, 204, 163, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
  }

  renderAuraAtmosphere(ctx, w, h, beatPhase) {
    const cx = w * 0.50;
    const cy = h * 0.46;
    const heartExpand = Math.sin(beatPhase * Math.PI) * 20;

    let auraColor = 'rgba(78, 204, 163, 0.15)';
    if (this.state === 'anxiety') auraColor = 'rgba(255, 90, 95, 0.2)';
    if (this.state === 'euphoria') auraColor = 'rgba(0, 229, 255, 0.2)';
    if (this.state === 'focus') auraColor = 'rgba(255, 210, 70, 0.18)';

    const aura = ctx.createRadialGradient(cx, cy, 30, cx, cy, 180 + heartExpand);
    aura.addColorStop(0, auraColor);
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, 220, 0, Math.PI * 2);
    ctx.fill();
  }

  renderInternalStorm(ctx, w, h, beatPhase) {
    const alpha = this.revealLevel;
    const speed = this.state === 'anxiety' ? 0.003 : (this.state === 'calm' ? 0.0008 : 0.0018);

    for (let p of this.fluidParticles) {
      // Perlin noise turbulent flow
      const nX = this.noise.noise2D(p.x * 4 + this.time * speed * 20, p.seed);
      const nY = this.noise.noise2D(p.y * 4 + this.time * speed * 20, p.seed + 30);

      p.x += nX * speed;
      p.y += nY * speed;

      // Keep within torso bounds
      if (p.x < 0.38) p.x = 0.62;
      if (p.x > 0.62) p.x = 0.38;
      if (p.y < 0.18) p.y = 0.68;
      if (p.y > 0.68) p.y = 0.18;

      const px = p.x * w;
      const py = p.y * h;

      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);

      let color = `rgba(0, 255, 136, ${alpha * 0.8})`;
      if (this.state === 'anxiety') {
        color = `rgba(255, 75, 90, ${alpha * 0.85})`;
      } else if (this.state === 'euphoria') {
        color = `rgba(0, 229, 255, ${alpha * 0.85})`;
      } else if (this.state === 'focus') {
        color = `rgba(255, 220, 80, ${alpha * 0.85})`;
      }

      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  renderSynapses(ctx, w, h) {
    const alpha = this.revealLevel;
    ctx.save();
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.4})`;
    ctx.lineWidth = 1.2;

    for (let path of this.synapses) {
      ctx.beginPath();
      ctx.moveTo(path[0].x * w, path[0].y * h);
      for (let i = 1; i < path.length; i++) {
        ctx.lineTo(path[i].x * w, path[i].y * h);
      }
      ctx.stroke();

      // Synapse action potential pulse
      const t = ((this.time * 1.5) % 1);
      const seg = Math.min(Math.floor(t * (path.length - 1)), path.length - 2);
      const segT = (t * (path.length - 1)) - seg;
      const p1 = path[seg];
      const p2 = path[seg + 1];
      const px = (p1.x + (p2.x - p1.x) * segT) * w;
      const py = (p1.y + (p2.y - p1.y) * segT) * h;

      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#00ff88';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.restore();
  }

  renderBiometricsHUD(ctx, w, h, beatPhase) {
    const hudW = 200;
    const hudH = 90;
    const hudX = 24;
    const hudY = h - hudH - 24;

    ctx.save();
    ctx.fillStyle = 'rgba(4, 16, 10, 0.85)';
    ctx.strokeStyle = 'rgba(78, 204, 163, 0.3)';
    ctx.lineWidth = 1;
    ctx.fillRect(hudX, hudY, hudW, hudH);
    ctx.strokeRect(hudX, hudY, hudW, hudH);

    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00ff88';
    ctx.fillText(`BIOMETRIC STATE // ${this.state.toUpperCase()}`, hudX + 10, hudY + 16);

    ctx.fillStyle = '#ffffff';
    ctx.fillText(`HEART RATE: ${this.bpm} BPM`, hudX + 10, hudY + 36);
    ctx.fillText(`HRV (RMSSD): ${this.state === 'calm' ? '74 ms' : (this.state === 'anxiety' ? '28 ms' : '52 ms')}`, hudX + 10, hudY + 52);
    ctx.fillText(`CORTISOL / DOPAMINE: ${this.state === 'anxiety' ? 'HIGH / LOW' : 'OPTIMAL'}`, hudX + 10, hudY + 68);

    // Heartbeat indicator dot
    ctx.beginPath();
    ctx.arc(hudX + hudW - 18, hudY + 32, beatPhase < 0.15 ? 6 : 3, 0, Math.PI * 2);
    ctx.fillStyle = beatPhase < 0.15 ? '#ff4757' : '#555';
    ctx.fill();

    ctx.restore();
  }
}
