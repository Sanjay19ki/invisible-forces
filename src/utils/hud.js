// HUD and Telemetry Utilities for Scientific / Editorial Overlays
export class TelemetryHUD {
  static formatNumber(val, decimals = 1) {
    return Number(val).toFixed(decimals);
  }

  static generateHexId(len = 6) {
    const chars = '0123456789ABCDEF';
    let res = '0x';
    for (let i = 0; i < len; i++) {
      res += chars[Math.floor(Math.random() * chars.length)];
    }
    return res;
  }

  static attachLiveCoords(container, displayEl) {
    if (!container || !displayEl) return;
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = Math.round(e.clientX - rect.left);
      const y = Math.round(e.clientY - rect.top);
      const normX = (x / rect.width).toFixed(3);
      const normY = (y / rect.height).toFixed(3);
      displayEl.innerHTML = `LOC: [${x}px, ${y}px] &middot; NORM: [${normX}, ${normY}] &middot; LATENCY: ${(Math.random() * 1.4 + 2.1).toFixed(1)}ms`;
    });
  }

  static animateCounter(el, start, end, duration, suffix = '') {
    if (!el) return;
    const startTime = performance.now();
    function update(time) {
      const progress = Math.min((time - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * ease;
      el.textContent = Math.round(current) + suffix;
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    requestAnimationFrame(update);
  }
}
