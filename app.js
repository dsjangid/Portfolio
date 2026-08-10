/* ==========================================================================
   Portfolio Application Logic - Divyansh Jangid
   ========================================================================== */

let portfolioData = null;
let telemetryInterval = null;
let sampleRateMs = 3000;
let relayState = true;
let canvasPoints = [24, 25, 26, 27.4, 26.8, 27.2, 28.0, 27.4];

document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  initThemeToggle();
  initRoleSwitcher();
  initSkillsFilter();
  initProjectsFilter();
  initProjectModal();
  initTelemetrySimulator();
  initEstimator();
  initContactForm();
});

// Fetch data from portfolio_data.json
async function loadData() {
  try {
    const res = await fetch('portfolio_data.json');
    portfolioData = await res.json();
  } catch (e) {
    console.warn('Using inline fallback data as fetch failed:', e);
    portfolioData = getFallbackData();
  }

  renderMetrics();
  renderSkills('all');
  renderProjects('all');
  renderServices();
  renderExperience();
}

function renderMetrics() {
  const container = document.getElementById('metrics-grid');
  if (!container || !portfolioData.metrics) return;
  container.innerHTML = portfolioData.metrics.map(m => `
    <div class="metric-card">
      <div class="metric-val">${m.value}</div>
      <div class="metric-lbl">${m.label}</div>
      <div class="metric-sub">${m.subtext}</div>
    </div>
  `).join('');
}

function renderSkills(category) {
  const container = document.getElementById('skills-grid');
  if (!container || !portfolioData.skills) return;

  const filtered = category === 'all' 
    ? portfolioData.skills 
    : portfolioData.skills.filter(s => s.category === category);

  container.innerHTML = filtered.map(s => `
    <div class="skill-card">
      <div class="skill-top">
        <span class="skill-icon">${s.icon}</span>
        <span class="skill-title">${s.name}</span>
        <span class="skill-tag">${s.tag}</span>
      </div>
      <div class="progress-bar-container" title="Proficiency: ${s.level}%">
        <div class="progress-bar-fill" style="width: ${s.level}%"></div>
      </div>
    </div>
  `).join('');
}

function initSkillsFilter() {
  const btns = document.querySelectorAll('#skills-filter .filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSkills(btn.dataset.filter);
    });
  });
}

function renderProjects(category) {
  const container = document.getElementById('projects-grid');
  if (!container || !portfolioData.projects) return;

  const filtered = category === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.category === category);

  container.innerHTML = filtered.map(p => `
    <div class="project-card">
      <div class="project-img-wrapper">
        <img src="${p.image}" alt="${p.title}" class="project-img" />
        <span class="project-badge">${p.metric}</span>
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-summary">${p.summary}</p>
        <div class="project-tech-chips">
          ${p.tech.map(t => `<span class="chip">${t}</span>`).join('')}
        </div>
        <div class="project-footer">
          <div class="project-links">
            <a href="${p.github}" target="_blank" class="link-btn">GitHub</a>
            <a href="${p.demo}" target="_blank" class="link-btn">Demo</a>
          </div>
          <button class="btn btn-secondary btn-sm view-details-btn" data-id="${p.id}">Details →</button>
        </div>
      </div>
    </div>
  `).join('');

  // Attach modal triggers
  document.querySelectorAll('.view-details-btn').forEach(b => {
    b.addEventListener('click', () => openModal(b.dataset.id));
  });
}

function initProjectsFilter() {
  const btns = document.querySelectorAll('#projects-filter .filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });
}

function initProjectModal() {
  const overlay = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
}

function openModal(id) {
  const project = portfolioData.projects.find(p => p.id === id);
  if (!project) return;

  document.getElementById('modal-category').innerText = project.category;
  document.getElementById('modal-title').innerText = project.title;
  document.getElementById('modal-image').src = project.image;
  document.getElementById('modal-details').innerText = project.details;
  document.getElementById('modal-github').href = project.github;
  document.getElementById('modal-demo').href = project.demo;

  document.getElementById('modal-tech').innerHTML = project.tech.map(t => `<span class="chip">${t}</span>`).join('');

  document.getElementById('project-modal').classList.add('active');
}

function closeModal() {
  document.getElementById('project-modal').classList.remove('active');
}

// Hardware Telemetry Simulator
function initTelemetrySimulator() {
  const canvas = document.getElementById('telemetry-canvas');
  if (!canvas) return;

  startTelemetryLoop();

  document.getElementById('btn-toggle-relay').addEventListener('click', () => {
    relayState = !relayState;
    document.getElementById('val-relay').innerText = relayState ? 'ACTIVE' : 'OFF';
    document.getElementById('val-relay').className = relayState ? 'metric-value status-active' : 'metric-value';
    updateTelemetryConsole();
  });

  document.getElementById('btn-sample-fast').addEventListener('click', () => {
    sampleRateMs = 1000;
    startTelemetryLoop();
  });

  document.getElementById('btn-sample-slow').addEventListener('click', () => {
    sampleRateMs = 3000;
    startTelemetryLoop();
  });

  document.getElementById('btn-trigger-alarm').addEventListener('click', () => {
    document.getElementById('val-temp').innerText = '42.8 °C (OVERHEAT)';
    updateTelemetryConsole(true);
  });
}

function startTelemetryLoop() {
  if (telemetryInterval) clearInterval(telemetryInterval);
  telemetryInterval = setInterval(() => {
    const newTemp = +(26 + Math.random() * 3).toFixed(1);
    const newHum = +(55 + Math.random() * 5).toFixed(1);
    const newVolt = +(7.3 + Math.random() * 0.3).toFixed(2);

    document.getElementById('val-temp').innerText = `${newTemp} °C`;
    document.getElementById('val-humidity').innerText = `${newHum} %`;
    document.getElementById('val-voltage').innerText = `${newVolt} V`;

    canvasPoints.push(newTemp);
    if (canvasPoints.length > 12) canvasPoints.shift();

    drawTelemetryCanvas();
    updateTelemetryConsole();
  }, sampleRateMs);
}

function drawTelemetryCanvas() {
  const canvas = document.getElementById('telemetry-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width = canvas.parentElement.clientWidth - 40;
  const h = canvas.height = 120;

  ctx.clearRect(0, 0, w, h);
  
  // Grid lines
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 1;
  for (let i = 0; i < h; i += 30) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(w, i);
    ctx.stroke();
  }

  // Draw smooth wave
  ctx.beginPath();
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 3;

  const step = w / (canvasPoints.length - 1);
  canvasPoints.forEach((val, i) => {
    const y = h - ((val - 20) / 25) * h;
    const x = i * step;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
}

function updateTelemetryConsole(alarm = false) {
  const code = document.getElementById('telemetry-json');
  if (!code) return;
  const data = {
    device_id: "esp32-node-01",
    temperature: parseFloat(document.getElementById('val-temp').innerText),
    humidity: parseFloat(document.getElementById('val-humidity').innerText),
    voltage: parseFloat(document.getElementById('val-voltage').innerText),
    relay_status: relayState,
    alarm_trigger: alarm,
    timestamp: new Date().toISOString()
  };
  code.innerText = JSON.stringify(data, null, 2);
}

// Services & Pricing Estimator
function renderServices() {
  const container = document.getElementById('services-grid');
  if (!container || !portfolioData.services) return;
  container.innerHTML = portfolioData.services.map(s => `
    <div class="service-card">
      <h3>${s.title}</h3>
      <div class="service-price">${s.priceRange}</div>
      <span class="service-time">⏱️ Estimated Delivery: ${s.timeframe}</span>
      <p class="service-desc">${s.description}</p>
    </div>
  `).join('');
}

function initEstimator() {
  const cat = document.getElementById('est-category');
  const addons = document.querySelectorAll('.est-addon');
  const priceDisplay = document.getElementById('est-price');
  const timeDisplay = document.getElementById('est-time');
  const quoteBtn = document.getElementById('est-quote-btn');

  function calculate() {
    let basePrice = parseInt(cat.value, 10);
    let total = basePrice;
    let selectedAddons = [];

    addons.forEach(a => {
      if (a.checked) {
        total += parseInt(a.value, 10);
        selectedAddons.push(a.dataset.addon);
      }
    });

    const opt = cat.options[cat.selectedIndex];
    const timeStr = opt.dataset.time || '5-7 Days';

    priceDisplay.innerText = `₹${total.toLocaleString('en-IN')} INR`;
    timeDisplay.innerText = timeStr;

    const msg = `Hi Divyansh! I used your portfolio project estimator:
Category: ${opt.text}
Add-ons: ${selectedAddons.join(', ') || 'None'}
Estimated Total: ₹${total.toLocaleString('en-IN')} INR (${timeStr})
Let's discuss!`;

    quoteBtn.href = `https://wa.me/919828284838?text=${encodeURIComponent(msg)}`;
  }

  if (cat) cat.addEventListener('change', calculate);
  addons.forEach(a => a.addEventListener('change', calculate));
  calculate();
}

function renderExperience() {
  const container = document.getElementById('experience-timeline');
  if (!container || !portfolioData.experience) return;
  container.innerHTML = portfolioData.experience.map(e => `
    <div class="timeline-item">
      <span class="timeline-period">${e.period}</span>
      <h3 class="timeline-title">${e.title}</h3>
      <div class="timeline-org">${e.organization}</div>
      <p class="timeline-desc">${e.description}</p>
    </div>
  `).join('');
}

// Interactive Role Text Auto-Switcher
function initRoleSwitcher() {
  const roleText = document.getElementById('role-text');
  if (!roleText) return;
  const roles = [
    'Full-Stack Systems Developer',
    'Embedded Firmware Developer',
    'ESP32 & STM32 Developer',
    'AI-Powered Software Engineer'
  ];
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % roles.length;
    roleText.style.opacity = 0;
    setTimeout(() => {
      roleText.innerText = roles[idx];
      roleText.style.opacity = 1;
    }, 200);
  }, 3500);
}

// Light / Dark Theme Switcher
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    btn.querySelector('.theme-icon').innerText = isDark ? '🌙' : '☀️';
  });
}

// Contact Form WhatsApp Dispatch
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const subject = document.getElementById('form-subject').value;
    const message = document.getElementById('form-message').value;

    const text = `Hi Divyansh!
Name: ${name}
Email: ${email}
Purpose: ${subject}
Message: ${message}`;

    window.open(`https://wa.me/919828284838?text=${encodeURIComponent(text)}`, '_blank');
  });
}

function getFallbackData() {
  return {
    metrics: [
      { label: "Verified Repos", value: "6+", subtext: "Public on GitHub" },
      { label: "Academic Standing", value: "8.4 CGPA", subtext: "ECE Dept @ JECRC" }
    ],
    skills: [],
    projects: [],
    experience: [],
    services: []
  };
}
