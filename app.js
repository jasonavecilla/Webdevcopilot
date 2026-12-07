// ============================================================================
// J.A.R.V.I.S. // ZERO-API TRAINABLE LOCAL NEURAL ENGINE & WEB DEV CO-PILOT
// ============================================================================

const STORAGE_KEY_BRAIN = 'jarvis_offline_neural_brain_v1';
const STORAGE_KEY_FILES = 'jarvis_offline_workspace_files_v1';

// Default Starter Project Files
const DEFAULT_FILES = {
  html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Portfolio // Minimalist Architecture</title>
</head>
<body>
  <header class="site-header">
    <div class="logo">DEV.PORTFOLIO</div>
    <nav class="nav-links">
      <a href="#projects">Projects</a>
      <a href="#systems">Systems</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main class="container">
    <section class="hero">
      <h1>Engineering &amp; Minimalist Web Architecture</h1>
      <p>Built with J.A.R.V.I.S. Offline Neural Co-Pilot. Drag modules here or run prompts.</p>
    </section>
  </main>
</body>
</html>`,
  css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #0a0f18;
  color: #e6f1ff;
  line-height: 1.6;
}
.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 2rem;
  border-bottom: 1px solid #1e2d42;
}
.logo { font-weight: 700; letter-spacing: 1.5px; color: #38bdf8; }
.nav-links { display: flex; gap: 1.5rem; }
.nav-links a { color: #94a3b8; text-decoration: none; font-size: 0.9rem; }
.nav-links a:hover { color: #38bdf8; }
.container { max-width: 1000px; margin: 0 auto; padding: 3rem 2rem; }
.hero h1 { font-size: 2.2rem; margin-bottom: 0.75rem; }
.hero p { color: #94a3b8; }`,
  js: `// Interactive Workspace Script
console.log("J.A.R.V.I.S. Local Sandbox Initialized.");`
};

// Pre-trained Baseline Web Dev Synapses (100% Local, Zero API)
const BASELINE_SYNAPSES = [
  {
    id: 'sys-navbar',
    category: 'layout',
    title: 'Responsive Minimalist Navbar',
    triggers: ['navbar', 'navigation', 'menu bar', 'header nav', 'gawa ng navbar'],
    target: 'html',
    desc: 'Clean flex navigation header with mobile-ready structure.',
    response: 'Deploying minimalist responsive navigation bar to index.html, Sir.',
    code: `<nav class="minimal-nav" style="display:flex;justify-content:space-between;align-items:center;padding:1rem 2rem;background:#0f172a;border-bottom:1px solid #1e293b;">
  <strong style="color:#38bdf8;letter-spacing:1px;">BRAND.SYS</strong>
  <div style="display:flex;gap:1.25rem;">
    <a href="#work" style="color:#cbd5e1;text-decoration:none;">Work</a>
    <a href="#about" style="color:#cbd5e1;text-decoration:none;">About</a>
    <a href="#contact" style="color:#38bdf8;text-decoration:none;">Contact</a>
  </div>
</nav>`
  },
  {
    id: 'sys-pricing',
    category: 'layout',
    title: 'Minimalist 3-Tier Pricing Grid',
    triggers: ['pricing', 'pricing layout', 'rates', 'packages', 'minimalist pricing'],
    target: 'html',
    desc: 'Static, clean 3-column pricing table without clutter or animations.',
    response: 'Injecting minimalist 3-tier pricing layout into index.html.',
    code: `<section id="pricing" style="padding:3rem 1.5rem;max-width:960px;margin:auto;">
  <h2 style="margin-bottom:1.5rem;font-size:1.5rem;color:#f8fafc;">Service Tiers</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.25rem;">
    <div style="border:1px solid #1e293b;padding:1.5rem;border-radius:6px;background:#0f172a;">
      <h3 style="color:#38bdf8;">Starter</h3>
      <p style="font-size:1.75rem;font-weight:700;margin:0.5rem 0;">$150</p>
      <p style="color:#94a3b8;font-size:0.9rem;">Single-page responsive build + GitHub Pages deploy.</p>
    </div>
    <div style="border:1px solid #38bdf8;padding:1.5rem;border-radius:6px;background:#0f172a;">
      <h3 style="color:#38bdf8;">Professional</h3>
      <p style="font-size:1.75rem;font-weight:700;margin:0.5rem 0;">$350</p>
      <p style="color:#94a3b8;font-size:0.9rem;">Multi-section UI/UX architecture + custom telemetry.</p>
    </div>
    <div style="border:1px solid #1e293b;padding:1.5rem;border-radius:6px;background:#0f172a;">
      <h3 style="color:#38bdf8;">Systems</h3>
      <p style="font-size:1.75rem;font-weight:700;margin:0.5rem 0;">$600</p>
      <p style="color:#94a3b8;font-size:0.9rem;">Full frontend web app + local storage data engine.</p>
    </div>
  </div>
</section>`
  },
  {
    id: 'sys-telemetry',
    category: 'ui',
    title: 'Static System Telemetry Grid',
    triggers: ['telemetry', 'static telemetry', 'stats', 'metrics', 'system status'],
    target: 'html',
    desc: 'Zero-animation static telemetry cards for clean technical portfolios.',
    response: 'Generating static telemetry grid with zero skeleton animations.',
    code: `<section id="telemetry" style="padding:2rem;max-width:960px;margin:auto;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1rem;">
    <div style="border:1px solid #1e293b;padding:1rem;background:#09111e;">
      <span style="font-size:0.75rem;color:#64748b;display:block;">SYSTEM UPTIME</span>
      <strong style="font-size:1.25rem;color:#38bdf8;">99.98%</strong>
    </div>
    <div style="border:1px solid #1e293b;padding:1rem;background:#09111e;">
      <span style="font-size:0.75rem;color:#64748b;display:block;">ARCHITECTURE</span>
      <strong style="font-size:1.25rem;color:#e2e8f0;">HTML / CSS / JS</strong>
    </div>
    <div style="border:1px solid #1e293b;padding:1rem;background:#09111e;">
      <span style="font-size:0.75rem;color:#64748b;display:block;">DEPLOYMENT</span>
      <strong style="font-size:1.25rem;color:#34d399;">GITHUB PAGES</strong>
    </div>
  </div>
</section>`
  },
  {
    id: 'sys-theme-js',
    category: 'logic',
    title: 'LocalStorage Theme & State Controller',
    triggers: ['dark mode', 'theme toggle', 'localstorage', 'state script', 'javascript toggle'],
    target: 'js',
    desc: 'Client-side state persistence without external dependencies.',
    response: 'Appending offline LocalStorage state controller to app.js.',
    code: `// Offline LocalStorage State Controller
function toggleThemeState() {
  const current = localStorage.getItem('site_theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem('site_theme', next);
  document.body.dataset.theme = next;
  console.log('Theme switched to:', next);
}`
  }
];

// State
let brainSynapses = [];
let projectFiles = { ...DEFAULT_FILES };
let activeFile = 'html';
let activeCategory = 'all';
let voiceEnabled = true;

// DOM Elements
const chatFeed = document.getElementById('chatFeed');
const chatForm = document.getElementById('chatForm');
const userPromptInput = document.getElementById('userPrompt');
const suggestionsContainer = document.getElementById('suggestionsContainer');
const codeEditor = document.getElementById('codeEditor');
const editorWrapper = document.getElementById('editorWrapper');
const previewWrapper = document.getElementById('previewWrapper');
const livePreviewFrame = document.getElementById('livePreviewFrame');
const viewportControls = document.getElementById('viewportControls');
const previewStage = document.getElementById('previewDropZone');
const editorDropZone = document.getElementById('editorDropZone');
const cursorStatus = document.getElementById('cursorStatus');
const synapseCountEl = document.getElementById('synapseCount');
const modalSynapseCountEl = document.getElementById('modalSynapseCount');
const trainedSynapsesList = document.getElementById('trainedSynapsesList');
const confScoreEl = document.getElementById('confScore');
const confRingEl = document.getElementById('confRing');
const memUsageEl = document.getElementById('memUsage');
const memRingEl = document.getElementById('memRing');

// ============================================================================
// 1. INITIALIZATION & LOCAL STORAGE PERSISTENCE
// ============================================================================
function init() {
  loadBrain();
  loadFiles();
  renderSuggestions();
  switchTab('html');
  updateTelemetry();
  startClock();

  appendMessage('jarvis', 'Online and operating in 100% Zero-API Offline Mode, Sir. My local neural weights are loaded. Ask for a web component, drag cards into your code, or click "+ TRAIN AI BRAIN" to teach me new patterns.');
}

function loadBrain() {
  const saved = localStorage.getItem(STORAGE_KEY_BRAIN);
  if (saved) {
    try {
      brainSynapses = JSON.parse(saved);
    } catch {
      brainSynapses = [...BASELINE_SYNAPSES];
    }
  } else {
    brainSynapses = [...BASELINE_SYNAPSES];
    saveBrain();
  }
}

function saveBrain() {
  localStorage.setItem(STORAGE_KEY_BRAIN, JSON.stringify(brainSynapses));
  updateTelemetry();
  renderTrainedList();
}

function loadFiles() {
  const saved = localStorage.getItem(STORAGE_KEY_FILES);
  if (saved) {
    try {
      projectFiles = JSON.parse(saved);
    } catch {
      projectFiles = { ...DEFAULT_FILES };
    }
  }
}

function saveFiles() {
  localStorage.setItem(STORAGE_KEY_FILES, JSON.stringify(projectFiles));
}

// ============================================================================
// 2. LOCAL TF-IDF / TOKEN SIMILARITY ENGINE (ZERO EXTERNAL API)
// ============================================================================
const WEB_DEV_GUARDRAIL_TERMS = [
  'html', 'css', 'js', 'javascript', 'web', 'page', 'site', 'ui', 'ux',
  'navbar', 'nav', 'header', 'footer', 'hero', 'grid', 'flex', 'card',
  'button', 'form', 'modal', 'pricing', 'portfolio', 'telemetry', 'layout',
  'responsive', 'color', 'font', 'div', 'section', 'code', 'deploy', 'git',
  'gawa', 'website', 'design', 'component', 'script', 'style', 'dark', 'theme'
];

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 1);
}

function isWebDevQuery(query) {
  const qTokens = tokenize(query);
  // Check against baseline web dev vocabulary OR user-trained triggers
  const trainedTokens = brainSynapses.flatMap(s => s.triggers.flatMap(t => tokenize(t)));
  const allowedVocab = new Set([...WEB_DEV_GUARDRAIL_TERMS, ...trainedTokens]);
  return qTokens.some(t => allowedVocab.has(t));
}

function queryLocalNeuralEngine(query) {
  const qTokens = tokenize(query);
  if (qTokens.length === 0) return null;

  let bestMatch = null;
  let bestScore = 0;

  brainSynapses.forEach(synapse => {
    let score = 0;
    const triggerPhrases = synapse.triggers.map(t => t.toLowerCase());

    // Exact phrase boost
    triggerPhrases.forEach(phrase => {
      if (query.toLowerCase().includes(phrase)) {
        score += 3.0;
      }
    });

    // Token overlap weighting (IDF-inspired)
    const synapseTokens = new Set([
      ...tokenize(synapse.title),
      ...tokenize(synapse.desc),
      ...synapse.triggers.flatMap(t => tokenize(t))
    ]);

    qTokens.forEach(qt => {
      if (synapseTokens.has(qt)) {
        score += 1.0;
      }
    });

    const normalized = score / Math.sqrt(qTokens.length + synapseTokens.size * 0.25);
    if (normalized > bestScore) {
      bestScore = normalized;
      bestMatch = synapse;
    }
  });

  const confidence = Math.min(99, Math.round(bestScore * 42));
  return bestScore >= 0.45 ? { synapse: bestMatch, confidence } : null;
}

// ============================================================================
// 3. CHAT & VOICE SYNTHESIS / RECOGNITION (WEB SPEECH API)
// ============================================================================
function speakJarvis(text) {
  if (!voiceEnabled || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 1.05;
  utter.pitch = 0.92;
  window.speechSynthesis.speak(utter);
}

function appendMessage(sender, text) {
  const div = document.createElement('div');
  div.className = `msg ${sender}`;
  const label = sender === 'jarvis' ? 'J.A.R.V.I.S. // LOCAL CORE' : 'OPERATOR';
  div.innerHTML = `<div class="msg-meta">${label}</div><div>${escapeHtml(text)}</div>`;
  chatFeed.appendChild(div);
  chatFeed.scrollTop = chatFeed.scrollHeight;
  if (sender === 'jarvis') speakJarvis(text);
}

chatForm.addEventListener('submit', e => {
  e.preventDefault();
  const prompt = userPromptInput.value.trim();
  if (!prompt) return;

  appendMessage('user', prompt);
  userPromptInput.value = '';

  // Web Dev Guardrail Check
  if (!isWebDevQuery(prompt)) {
    updateConfidenceGauge(18);
    appendMessage('jarvis', 'Guardrail Alert: My architecture is locked strictly to Web Development, UI/UX, and Frontend Engineering. Please ask about HTML/CSS/JS modules or train a new web pattern.');
    return;
  }

  const result = queryLocalNeuralEngine(prompt);
  if (result) {
    updateConfidenceGauge(result.confidence);
    appendMessage('jarvis', `[Match: ${result.confidence}%] ${result.synapse.response}`);
    injectCodeIntoFile(result.synapse.target, result.synapse.code, result.synapse.title);
  } else {
    updateConfidenceGauge(32);
    appendMessage('jarvis', 'No high-confidence local synapse matched that exact request yet, Sir. Click "+ TRAIN AI BRAIN" at the top to teach me this prompt and its code snippet permanently.');
  }
});

// Voice Dictation (Offline Browser SpeechRecognition if supported)
const micBtn = document.getElementById('micBtn');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;

  micBtn.addEventListener('click', () => {
    micBtn.classList.add('recording');
    recognition.start();
  });

  recognition.onresult = event => {
    const transcript = event.results[0][0].transcript;
    userPromptInput.value = transcript;
    micBtn.classList.remove('recording');
    chatForm.dispatchEvent(new Event('submit'));
  };

  recognition.onerror = () => micBtn.classList.remove('recording');
  recognition.onend = () => micBtn.classList.remove('recording');
} else {
  micBtn.title = 'Speech recognition not supported in this browser';
  micBtn.style.opacity = '0.45';
}

document.getElementById('voiceToggleBtn').addEventListener('click', function () {
  voiceEnabled = !voiceEnabled;
  this.textContent = `VOICE: ${voiceEnabled ? 'ON' : 'OFF'}`;
});

// ============================================================================
// 4. DRAGGABLE MODULE CARDS & CODE INJECTION
// ============================================================================
function renderSuggestions() {
  suggestionsContainer.innerHTML = '';
  const filtered = brainSynapses.filter(s => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'custom') return !s.id.startsWith('sys-');
    return s.category === activeCategory;
  });

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'mod-card';
    card.draggable = true;
    card.innerHTML = `
      <div class="mod-card-top">
        <span class="mod-title">${escapeHtml(item.title)}</span>
        <span class="mod-badge">${item.target.toUpperCase()}</span>
      </div>
      <div class="mod-desc">${escapeHtml(item.desc)}</div>
      <div class="mod-actions">
        <span style="font-size:0.65rem;color:#6ea8b8;">Triggers: ${escapeHtml(item.triggers[0])}</span>
        <button class="mini-btn accent" type="button">+ INJECT</button>
      </div>
    `;

    card.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/plain', JSON.stringify(item));
    });

    card.querySelector('button').addEventListener('click', () => {
      injectCodeIntoFile(item.target, item.code, item.title);
      appendMessage('jarvis', `Injected "${item.title}" into ${item.target === 'html' ? 'index.html' : item.target === 'css' ? 'styles.css' : 'app.js'}.`);
    });

    suggestionsContainer.appendChild(card);
  });
}

document.getElementById('categoryTabs').addEventListener('click', e => {
  if (!e.target.classList.contains('tab-btn')) return;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  activeCategory = e.target.dataset.cat;
  renderSuggestions();
});

function injectCodeIntoFile(targetFile, snippet, moduleTitle) {
  if (targetFile === 'html') {
    if (projectFiles.html.includes('</main>')) {
      projectFiles.html = projectFiles.html.replace('</main>', `
    <!-- ${moduleTitle} -->
    ${snippet}
  </main>`);
    } else if (projectFiles.html.includes('</body>')) {
      projectFiles.html = projectFiles.html.replace('</body>', `
  <!-- ${moduleTitle} -->
  ${snippet}
</body>`);
    } else {
      projectFiles.html += `
${snippet}`;
    }
  } else if (targetFile === 'css') {
    projectFiles.css += `

/* ${moduleTitle} */
${snippet}`;
  } else if (targetFile === 'js') {
    projectFiles.js += `

// ${moduleTitle}
${snippet}`;
  }

  saveFiles();
  updateGitCli(moduleTitle);

  if (activeFile === 'preview') {
    renderLivePreview();
  } else {
    switchTab(targetFile);
  }
}

// Drag-and-Drop Handlers for Editor & Live View
[editorDropZone, previewStage].forEach(zone => {
  zone.addEventListener('dragover', e => {
    e.preventDefault();
    zone.classList.add('drag-over');
  });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('drag-over');
    try {
      const data = JSON.parse(e.dataTransfer.getData('text/plain'));
      if (data && data.code) {
        injectCodeIntoFile(data.target, data.code, data.title);
        appendMessage('jarvis', `Module "${data.title}" dropped and compiled into workspace.`);
      }
    } catch (err) {
      console.error('Drop parse error:', err);
    }
  });
});

// ============================================================================
// 5. MULTI-FILE EDITOR, LIVE SANDBOX & EXPORT
// ============================================================================
function switchTab(fileKey) {
  activeFile = fileKey;
  document.querySelectorAll('.file-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.file === fileKey);
  });

  if (fileKey === 'preview') {
    editorWrapper.style.display = 'none';
    previewWrapper.style.display = 'flex';
    viewportControls.style.display = 'flex';
    renderLivePreview();
  } else {
    previewWrapper.style.display = 'none';
    viewportControls.style.display = 'none';
    editorWrapper.style.display = 'flex';
    codeEditor.value = projectFiles[fileKey] || '';
    const fileLabel = fileKey === 'html' ? 'index.html' : fileKey === 'css' ? 'styles.css' : 'app.js';
    cursorStatus.textContent = `TARGET: ${fileLabel} • READY FOR DRAG-DROP`;
  }
}

document.getElementById('fileTabs').addEventListener('click', e => {
  if (e.target.classList.contains('file-tab')) {
    switchTab(e.target.dataset.file);
  }
});

codeEditor.addEventListener('input', () => {
  if (activeFile !== 'preview') {
    projectFiles[activeFile] = codeEditor.value;
    saveFiles();
  }
});

function renderLivePreview() {
  const combinedDoc = projectFiles.html
    .replace('</head>', `<style>${projectFiles.css}</style></head>`)
    .replace('</body>', `<script>${projectFiles.js}<\/script></body>`);
  livePreviewFrame.srcdoc = combinedDoc;
}

document.getElementById('viewportControls').addEventListener('click', e => {
  if (!e.target.classList.contains('vp-btn')) return;
  document.querySelectorAll('.vp-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  previewStage.style.width = e.target.dataset.vp;
});

document.getElementById('resetProjectBtn').addEventListener('click', () => {
  projectFiles = { ...DEFAULT_FILES };
  saveFiles();
  switchTab(activeFile === 'preview' ? 'preview' : activeFile);
  appendMessage('jarvis', 'Workspace files restored to clean starter template.');
});

document.getElementById('downloadProjectBtn').addEventListener('click', () => {
  const bundle = projectFiles.html
    .replace('</head>', `<style>
${projectFiles.css}
</style>
</head>`)
    .replace('</body>', `<script>
${projectFiles.js}
</script>
</body>`);
  downloadBlob(bundle, 'jarvis-built-project.html', 'text/html');
});

function updateGitCli(moduleTitle) {
  const slug = moduleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  document.getElementById('gitCliOutput').textContent =
`git add index.html styles.css app.js
git commit -m "feat: add ${slug} via JARVIS Offline Co-Pilot"
git push -u origin main`;
}

document.getElementById('copyCliBtn').addEventListener('click', () => {
  navigator.clipboard.writeText(document.getElementById('gitCliOutput').textContent);
  appendMessage('jarvis', 'GitHub CLI deployment commands copied to clipboard.');
});

// ============================================================================
// 6. TRAINABLE AI BRAIN MODAL (ADD, DELETE, EXPORT JSON, IMPORT JSON)
// ============================================================================
const trainModal = document.getElementById('trainModal');
document.getElementById('openTrainModalBtn').addEventListener('click', () => {
  renderTrainedList();
  trainModal.style.display = 'flex';
});
document.getElementById('closeTrainModalBtn').addEventListener('click', () => {
  trainModal.style.display = 'none';
});

document.getElementById('trainForm').addEventListener('submit', e => {
  e.preventDefault();
  const triggers = document.getElementById('trainTriggers').value
    .split(',')
    .map(t => t.trim())
    .filter(Boolean);
  const title = document.getElementById('trainTitle').value.trim();
  const target = document.getElementById('trainTarget').value;
  const response = document.getElementById('trainResponse').value.trim();
  const code = document.getElementById('trainCode').value;

  const newSynapse = {
    id: 'usr-' + Date.now(),
    category: 'custom',
    title,
    triggers,
    target,
    desc: `Custom trained module (${triggers.join(', ')})`,
    response,
    code
  };

  brainSynapses.unshift(newSynapse);
  saveBrain();
  renderSuggestions();
  e.target.reset();
  appendMessage('jarvis', `New neural pathway "${title}" trained and stored in local memory, Sir.`);
});

function renderTrainedList() {
  modalSynapseCountEl.textContent = brainSynapses.length;
  trainedSynapsesList.innerHTML = '';
  brainSynapses.forEach(s => {
    const row = document.createElement('div');
    row.className = 'synapse-item';
    row.innerHTML = `
      <div>
        <strong style="color:#00f0ff;">${escapeHtml(s.title)}</strong>
        <span style="color:#6ea8b8;"> [${s.target.toUpperCase()}]</span>
        <div style="font-size:0.68rem;color:#94a3b8;">Triggers: ${escapeHtml(s.triggers.join(', '))}</div>
      </div>
      ${s.id.startsWith('usr-') ? `<button class="mini-btn" data-del="${s.id}">DEL</button>` : `<span style="font-size:0.65rem;color:#39ff9c;">CORE</span>`}
    `;
    const delBtn = row.querySelector('[data-del]');
    if (delBtn) {
      delBtn.addEventListener('click', () => {
        brainSynapses = brainSynapses.filter(item => item.id !== s.id);
        saveBrain();
        renderSuggestions();
      });
    }
    trainedSynapsesList.appendChild(row);
  });
}

document.getElementById('exportBrainBtn').addEventListener('click', () => {
  downloadBlob(JSON.stringify(brainSynapses, null, 2), 'jarvis-neural-brain.json', 'application/json');
});

document.getElementById('importBrainInput').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const imported = JSON.parse(ev.target.result);
      if (Array.isArray(imported)) {
        brainSynapses = imported;
        saveBrain();
        renderSuggestions();
        appendMessage('jarvis', `Imported ${imported.length} neural synapses into local memory.`);
      }
    } catch {
      alert('Invalid JSON brain file.');
    }
  };
  reader.readAsText(file);
});

// ============================================================================
// 7. TELEMETRY & UTILITIES
// ============================================================================
function updateTelemetry() {
  synapseCountEl.textContent = brainSynapses.length;
  const bytes = new Blob([JSON.stringify(brainSynapses)]).size;
  const kb = (bytes / 1024).toFixed(1);
  memUsageEl.textContent = `${kb}KB`;
  const offset = Math.max(20, 251.2 - Math.min(220, bytes / 40));
  memRingEl.style.strokeDashoffset = offset;
}

function updateConfidenceGauge(pct) {
  confScoreEl.textContent = `${pct}%`;
  const offset = 251.2 - (251.2 * pct) / 100;
  confRingEl.style.strokeDashoffset = offset;
}

function startClock() {
  const clockEl = document.getElementById('hudClock');
  setInterval(() => {
    clockEl.textContent = new Date().toLocaleTimeString('en-GB');
  }, 1000);
}

document.getElementById('arcCore').addEventListener('click', () => {
  appendMessage('jarvis', `Diagnostic Complete: 0 external API connections active. ${brainSynapses.length} local neural pathways online and ready.`);
});

function downloadBlob(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

init();
