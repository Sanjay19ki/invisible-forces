import { soundEngine } from './audio.js';
import { TelemetryHUD } from './utils/hud.js';
import { HeroCanvas } from './layers/heroCanvas.js';
import { DataCanvas } from './layers/dataCanvas.js';
import { ElectricityCanvas } from './layers/electricityCanvas.js';
import { SoundCanvas } from './layers/soundCanvas.js';
import { PollutionCanvas } from './layers/pollutionCanvas.js';
import { EmotionCanvas } from './layers/emotionCanvas.js';
import { ClosingCanvas } from './layers/closingCanvas.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Canvas Instances
  const heroCanvas = new HeroCanvas(document.getElementById('hero-canvas'));
  const dataCanvas = new DataCanvas(document.getElementById('data-canvas'));
  const electricityCanvas = new ElectricityCanvas(document.getElementById('electricity-canvas'));
  const soundCanvas = new SoundCanvas(document.getElementById('sound-canvas'));
  const pollutionCanvas = new PollutionCanvas(document.getElementById('pollution-canvas'));
  const emotionCanvas = new EmotionCanvas(document.getElementById('emotion-canvas'));
  const closingCanvas = new ClosingCanvas(document.getElementById('closing-canvas'));

  // 2. Audio Engine Button Toggle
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

  // 3. Hero Section Controls
  const heroModeBtns = document.querySelectorAll('#hero-mode-group .btn-force');
  heroModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      heroModeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      heroCanvas.setMode(btn.dataset.mode);
    });
  });

  const heroCoords = document.getElementById('hero-coords');
  TelemetryHUD.attachLiveCoords(document.getElementById('hero'), heroCoords);

  // 4. Data Section Controls
  const dataRateSlider = document.getElementById('data-rate-slider');
  const dataRateVal = document.getElementById('data-rate-val');
  if (dataRateSlider) {
    dataRateSlider.addEventListener('input', (e) => {
      const rate = Number(e.target.value);
      dataRateVal.textContent = `${rate * 100} Gbps`;
      dataCanvas.setRate(rate);
    });
  }

  const btnBurst = document.getElementById('btn-burst');
  if (btnBurst) {
    btnBurst.addEventListener('click', () => {
      dataCanvas.spawnPacketBurst(0);
      soundEngine.playDataPacket();
    });
  }

  // 5. Electricity Section Controls
  const appBtns = document.querySelectorAll('#elec-appliances-group .btn-force');
  appBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      electricityCanvas.toggleAppliance(btn.dataset.app);
    });
  });

  const btnBreaker = document.getElementById('btn-toggle-breaker');
  const breakerStatus = document.getElementById('breaker-status');
  if (btnBreaker) {
    btnBreaker.addEventListener('click', () => {
      electricityCanvas.toggleBreaker();
      if (electricityCanvas.mainBreaker) {
        btnBreaker.textContent = 'TRIP MAIN BREAKER';
        btnBreaker.style.color = '#ff4757';
        btnBreaker.style.borderColor = '#ff4757';
        breakerStatus.textContent = 'GRID SYNCHRONIZED';
        breakerStatus.style.color = '#00ff88';
      } else {
        btnBreaker.textContent = 'RESET BREAKER';
        btnBreaker.style.color = '#00ff88';
        btnBreaker.style.borderColor = '#00ff88';
        breakerStatus.textContent = 'CIRCUIT OPEN / DE-ENERGIZED';
        breakerStatus.style.color = '#ff4757';
      }
    });
  }

  const btnElecSurge = document.getElementById('btn-elec-surge');
  if (btnElecSurge) {
    btnElecSurge.addEventListener('click', () => {
      electricityCanvas.triggerArc();
    });
  }

  // 6. Sound Section Controls
  const soundFreqSlider = document.getElementById('sound-freq-slider');
  const soundFreqVal = document.getElementById('sound-freq-val');
  if (soundFreqSlider) {
    soundFreqSlider.addEventListener('input', (e) => {
      const freq = Number(e.target.value);
      soundFreqVal.textContent = `${freq} Hz`;
      soundCanvas.setFrequency(freq);
    });
  }

  const waveBtns = document.querySelectorAll('#sound-wave-group .btn-force');
  waveBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      waveBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      soundCanvas.setWaveType(btn.dataset.wave);
    });
  });

  const reflectBtns = document.querySelectorAll('#sound-reflect-group .btn-force');
  reflectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      reflectBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      soundCanvas.setReflection(btn.dataset.ref);
    });
  });

  const btnSoundImpulse = document.getElementById('btn-sound-impulse');
  if (btnSoundImpulse) {
    btnSoundImpulse.addEventListener('click', () => {
      soundCanvas.triggerImpulse();
    });
  }

  // 7. Pollution Section Controls
  const aqiSlider = document.getElementById('aqi-slider');
  const aqiVal = document.getElementById('aqi-val');
  const aqiChip = document.getElementById('aqi-chip');
  const pm25Val = document.getElementById('pm25-val');
  const pm10Val = document.getElementById('pm10-val');

  if (aqiSlider) {
    aqiSlider.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      aqiVal.textContent = `${val} AQI`;
      pollutionCanvas.setAqi(val);

      const pm25 = (val * 0.42).toFixed(1);
      const pm10 = (val * 0.78).toFixed(1);
      pm25Val.innerHTML = `${pm25} &mu;g/m&sup3;`;
      pm10Val.innerHTML = `${pm10} &mu;g/m&sup3;`;

      if (val < 50) {
        aqiChip.textContent = `AQI ${val} (GOOD // ALPINE)`;
        aqiChip.style.color = '#00ff88';
      } else if (val < 150) {
        aqiChip.textContent = `AQI ${val} (MODERATE // URBAN)`;
        aqiChip.style.color = '#ffb300';
      } else {
        aqiChip.textContent = `AQI ${val} (HAZARDOUS // SMOG)`;
        aqiChip.style.color = '#ff4757';
      }
    });
  }

  const btnHepa = document.getElementById('btn-hepa-toggle');
  if (btnHepa) {
    btnHepa.addEventListener('click', () => {
      pollutionCanvas.toggleHepa();
      btnHepa.classList.toggle('active');
      btnHepa.textContent = pollutionCanvas.hepaActive ? 'HEPA FIELD: ENGAGED' : 'DEPLOY HEPA VORTEX FIELD';
    });
  }

  // 8. Emotion Section Controls
  const revealSlider = document.getElementById('reveal-slider');
  const revealVal = document.getElementById('reveal-val');
  if (revealSlider) {
    revealSlider.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      revealVal.textContent = `${Math.round(val * 100)}% REVEAL`;
      emotionCanvas.setReveal(val);
    });
  }

  const emoStateBtns = document.querySelectorAll('#emotion-state-group .btn-force');
  emoStateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      emoStateBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      emotionCanvas.setState(btn.dataset.state);
    });
  });

  // 9. Closing Section Controls
  const closingToggles = document.querySelectorAll('#closing-toggles .btn-force');
  closingToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      closingCanvas.toggleForce(btn.dataset.force);
    });
  });

  const closingSlider = document.getElementById('closing-intensity-slider');
  const closingVal = document.getElementById('closing-intensity-val');
  if (closingSlider) {
    closingSlider.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      closingVal.textContent = `${Math.round(val * 100)}%`;
      closingCanvas.setIntensity(val);
    });
  }

  // 10. Scroll & Navigation Intersection Observer
  const sections = document.querySelectorAll('.section-world');
  const navLinks = document.querySelectorAll('.nav-item a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const secId = entry.target.getAttribute('id');
        const secData = entry.target.dataset.section;

        soundEngine.setSection(secData);

        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${secId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(sec => observer.observe(sec));

  // 11. Subtle Parallax Mouse Motion on Environment Layer
  window.addEventListener('mousemove', (e) => {
    const normX = (e.clientX / window.innerWidth - 0.5) * 20;
    const normY = (e.clientY / window.innerHeight - 0.5) * 20;

    document.querySelectorAll('.layer-environment').forEach(env => {
      env.style.transform = `scale(1.05) translate(${normX}px, ${normY}px)`;
    });
  });

  // 12. Main Unified Animation Loop
  function animate(timestamp) {
    heroCanvas.render(timestamp);
    dataCanvas.render(timestamp);
    electricityCanvas.render(timestamp);
    soundCanvas.render(timestamp);
    pollutionCanvas.render(timestamp);
    emotionCanvas.render(timestamp);
    closingCanvas.render(timestamp);

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
});
