import { soundEngine } from '../audio.js';

export class DataCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.time = 0;

    this.nodes = [];
    this.links = [];
    this.packets = [];
    this.routingMode = 'BGP_ANYCAST';
    this.packetRate = 1; // 1 to 5
    this.totalTransferred = 1428.4; // GB

    this.initNetworkTopology();
    this.bindEvents();
    this.resize();
  }

  initNetworkTopology() {
    this.nodes = [
      { id: 'CORE_01', x: 0.18, y: 0.35, label: 'TIER-1 IXP (LONDON)', type: 'core', load: 0.4 },
      { id: 'CORE_02', x: 0.36, y: 0.22, label: 'SUBSEA OPTICAL HUB', type: 'core', load: 0.7 },
      { id: 'RACK_A',   x: 0.28, y: 0.68, label: 'RACK 42-A (NEURAL CLUSTER)', type: 'rack', load: 0.85 },
      { id: 'CORE_03', x: 0.52, y: 0.30, label: 'TRANS-ATLANTIC FIBER 14.4Tbps', type: 'subsea', load: 0.6 },
      { id: 'RACK_B',   x: 0.68, y: 0.72, label: 'EDGE CACHE 08 (MEMDB)', type: 'rack', load: 0.5 },
      { id: 'CORE_04', x: 0.82, y: 0.26, label: 'TIER-1 IXP (VIRGINIA)', type: 'core', load: 0.3 },
      { id: 'CORE_05', x: 0.76, y: 0.55, label: 'BACKBONE SWITCH 100G', type: 'core', load: 0.9 }
    ];

    this.links = [
      [0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [1, 5]
    ];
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

      // Find closest node or spawn packet burst
      let closest = null;
      let minD = 999;
      this.nodes.forEach((n, idx) => {
        const d = Math.hypot(n.x - clickX, n.y - clickY);
        if (d < minD) { minD = d; closest = idx; }
      });

      if (closest !== null && minD < 0.15) {
        this.spawnPacketBurst(closest);
      } else {
        this.spawnPacketBurst(0);
      }
      soundEngine.playDataPacket();
    });
  }

  spawnPacketBurst(sourceIdx) {
    for (let i = 0; i < 6 * this.packetRate; i++) {
      const targetLinks = this.links.filter(l => l[0] === sourceIdx || l[1] === sourceIdx);
      if (targetLinks.length === 0) continue;
      const link = targetLinks[Math.floor(Math.random() * targetLinks.length)];
      const start = link[0] === sourceIdx ? link[0] : link[1];
      const end = link[0] === sourceIdx ? link[1] : link[0];

      this.packets.push({
        from: start,
        to: end,
        progress: 0,
        speed: 0.008 + Math.random() * 0.012,
        size: Math.random() * 3 + 2,
        color: Math.random() > 0.3 ? '#00ff88' : '#00e5ff',
        hops: 0
      });
    }
  }

  setRoutingMode(mode) {
    this.routingMode = mode;
  }

  setRate(rate) {
    this.packetRate = rate;
  }

  render(timestamp) {
    this.time += 0.016;
    this.totalTransferred += 0.02 * this.packetRate;

    // Automatic packet trickle
    if (Math.random() < 0.25 * this.packetRate) {
      const rLink = this.links[Math.floor(Math.random() * this.links.length)];
      this.packets.push({
        from: rLink[0],
        to: rLink[1],
        progress: 0,
        speed: 0.006 + Math.random() * 0.008,
        size: 3,
        color: '#00ff88',
        hops: 0
      });
    }

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    // Layer 2: Atmospheric Server Rack LED Glows & Cooling Mist
    this.renderAtmosphere(ctx, w, h);

    // Layer 3: Physical Fiber-Optic Cables & Packet Pulse Stream
    this.renderNetworkGrid(ctx, w, h);
    this.renderPackets(ctx, w, h);
    this.renderNodes(ctx, w, h);
  }

  renderAtmosphere(ctx, w, h) {
    // Blinking LED light pulses on server racks in the background
    const blinkCount = 24;
    for (let i = 0; i < blinkCount; i++) {
      const bx = (0.75 + (i % 6) * 0.035) * w;
      const by = (0.35 + Math.floor(i / 6) * 0.09) * h;
      const isLit = Math.sin(this.time * 8 + i * 2.3) > 0.1;

      if (isLit) {
        ctx.beginPath();
        ctx.arc(bx, by, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(0, 255, 136, 0.85)' : 'rgba(0, 229, 255, 0.85)';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
  }

  renderNetworkGrid(ctx, w, h) {
    // Physical fiber conduits
    for (let link of this.links) {
      const n1 = this.nodes[link[0]];
      const n2 = this.nodes[link[1]];
      const x1 = n1.x * w;
      const y1 = n1.y * h;
      const x2 = n2.x * w;
      const y2 = n2.y * h;

      // Glow line
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.15)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Sharp core fiber line
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(0, 255, 136, 0.4)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  renderPackets(ctx, w, h) {
    for (let i = this.packets.length - 1; i >= 0; i--) {
      const p = this.packets[i];
      p.progress += p.speed;

      const n1 = this.nodes[p.from];
      const n2 = this.nodes[p.to];
      const px = (n1.x + (n2.x - n1.x) * p.progress) * w;
      const py = (n1.y + (n2.y - n1.y) * p.progress) * h;

      // Draw packet with photon tail
      ctx.save();
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 12;

      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Outer glow
      ctx.beginPath();
      ctx.arc(px, py, p.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.6;
      ctx.fill();

      ctx.restore();

      // When packet arrives, route to next hop if hops < 2
      if (p.progress >= 1) {
        if (p.hops < 2) {
          const nextLinks = this.links.filter(l => (l[0] === p.to && l[1] !== p.from) || (l[1] === p.to && l[0] !== p.from));
          if (nextLinks.length > 0) {
            const nextL = nextLinks[Math.floor(Math.random() * nextLinks.length)];
            p.from = p.to;
            p.to = nextL[0] === p.to ? nextL[1] : nextL[0];
            p.progress = 0;
            p.hops++;
            continue;
          }
        }
        this.packets.splice(i, 1);
      }
    }
  }

  renderNodes(ctx, w, h) {
    for (let node of this.nodes) {
      const nx = node.x * w;
      const ny = node.y * h;

      // Halo pulse
      const pulse = Math.sin(this.time * 3 + node.x * 10) * 4;
      ctx.beginPath();
      ctx.arc(nx, ny, 16 + pulse, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 255, 136, 0.25)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Solid Node core
      ctx.beginPath();
      ctx.arc(nx, ny, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#05140e';
      ctx.fill();
      ctx.strokeStyle = '#00ff88';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Node label and HUD
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(node.id, nx + 12, ny - 6);

      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(0, 255, 136, 0.7)';
      ctx.fillText(node.label, nx + 12, ny + 7);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.fillText(`LOAD: ${(node.load * 100).toFixed(0)}%`, nx + 12, ny + 19);
    }
  }
}
