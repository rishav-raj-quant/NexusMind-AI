/**
 * NexusMind AI - Main Application Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Spatial Canvas
  const viewportEl = document.getElementById('viewport');
  const containerEl = document.getElementById('canvas-container');
  const svgEl = document.getElementById('svg-connections');

  const canvas = new SpatialCanvas(viewportEl, containerEl, svgEl);

  // Initialize Sandbox
  const sandbox = new SandboxManager('sandbox-iframe', 'code-output');

  // Initialize Storage & Settings
  const settings = NexusStorage.getSettings();
  const engine = new AIEngine(canvas, settings);

  // Particle background animation
  initParticles();

  // Load default preset workflow on start
  loadPresetWorkflow('web-app');

  // Setup UI Event Handlers
  setupNavbarHandlers();
  setupSidebarHandlers();
  setupWorkbenchHandlers();
  setupSettingsModalHandlers();

  // Helper Functions
  function setupNavbarHandlers() {
    // Load Preset Button
    document.getElementById('btn-load-preset').addEventListener('click', () => {
      const selected = document.getElementById('workflow-select').value;
      loadPresetWorkflow(selected);
    });

    // Clear Canvas
    document.getElementById('btn-clear').addEventListener('click', () => {
      if (confirm('Clear all agent nodes from canvas?')) {
        canvas.clear();
        appendLog('system', '[System] Canvas cleared.');
      }
    });

    // Export JSON
    document.getElementById('btn-export').addEventListener('click', () => {
      NexusStorage.exportJSON(canvas);
      appendLog('system', '[System] Workflow graph exported as JSON file.');
    });

    // Run Pipeline
    document.getElementById('btn-run').addEventListener('click', () => {
      engine.runPipeline(
        (type, msg) => appendLog(type, msg),
        (result) => {
          if (result.code) {
            sandbox.renderCode(result.code);
            // Switch to preview tab automatically
            switchTab('preview');
          }
        }
      );
    });
  }

  function setupSidebarHandlers() {
    // Draggable card setup
    document.querySelectorAll('.agent-card-item').forEach(card => {
      card.addEventListener('dragstart', (e) => {
        const type = card.getAttribute('data-type');
        e.dataTransfer.setData('agent-type', type);
      });

      // Also support direct click to spawn
      card.addEventListener('click', () => {
        const type = card.getAttribute('data-type');
        const x = 100 + canvas.nodes.length * 280;
        const y = 140;
        canvas.addNode(type, x, y);
      });
    });

    // Canvas tools
    document.getElementById('btn-zoom-in').addEventListener('click', () => {
      canvas.scale = Math.min(2.2, canvas.scale + 0.15);
      canvas.applyTransform();
    });

    document.getElementById('btn-zoom-out').addEventListener('click', () => {
      canvas.scale = Math.max(0.4, canvas.scale - 0.15);
      canvas.applyTransform();
    });

    document.getElementById('btn-reset-view').addEventListener('click', () => {
      canvas.scale = 1;
      canvas.panX = 0;
      canvas.panY = 0;
      canvas.applyTransform();
    });

    document.getElementById('btn-auto-layout').addEventListener('click', () => {
      canvas.autoLayout();
      appendLog('system', '[Canvas] Nodes aligned automatically.');
    });
  }

  function setupWorkbenchHandlers() {
    // Workbench tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        switchTab(tab);
      });
    });

    // Toggle collapse workbench
    const workbench = document.getElementById('workbench');
    document.getElementById('btn-toggle-workbench').addEventListener('click', () => {
      workbench.classList.toggle('collapsed');
    });

    // Sandbox toolbar actions
    document.getElementById('btn-refresh-sandbox').addEventListener('click', () => {
      sandbox.reloadFrame();
    });

    document.getElementById('btn-open-newtab').addEventListener('click', () => {
      sandbox.openNewTab();
    });

    document.getElementById('btn-copy-code').addEventListener('click', () => {
      if (sandbox.copyCode()) {
        const btn = document.getElementById('btn-copy-code');
        const orig = btn.textContent;
        btn.textContent = 'Copied! ✓';
        setTimeout(() => { btn.textContent = orig; }, 1800);
      }
    });
  }

  function setupSettingsModalHandlers() {
    const modal = document.getElementById('settings-modal');
    const modeSelect = document.getElementById('input-mode');
    const apiGroup = document.getElementById('api-key-group');
    const apiKeyInput = document.getElementById('input-api-key');
    const speedInput = document.getElementById('input-speed');

    document.getElementById('btn-settings').addEventListener('click', () => {
      const s = NexusStorage.getSettings();
      modeSelect.value = s.mode;
      apiKeyInput.value = s.apiKey || '';
      speedInput.value = s.speed || 800;
      apiGroup.style.display = s.mode === 'gemini' ? 'flex' : 'none';
      modal.classList.add('show');
    });

    document.getElementById('btn-close-modal').addEventListener('click', () => {
      modal.classList.remove('show');
    });

    modeSelect.addEventListener('change', () => {
      apiGroup.style.display = modeSelect.value === 'gemini' ? 'flex' : 'none';
    });

    document.getElementById('btn-save-settings').addEventListener('click', () => {
      const newSettings = {
        mode: modeSelect.value,
        apiKey: apiKeyInput.value.trim(),
        speed: parseInt(speedInput.value) || 800
      };
      NexusStorage.saveSettings(newSettings);
      engine.mode = newSettings.mode;
      engine.apiKey = newSettings.apiKey;
      engine.speed = newSettings.speed;
      modal.classList.remove('show');
      appendLog('system', `[Config] Saved settings. Mode: ${newSettings.mode.toUpperCase()}`);
    });
  }

  function loadPresetWorkflow(presetKey) {
    const preset = window.NexusAgents.presets[presetKey];
    if (!preset) return;

    canvas.clear();
    const nodeMap = {};

    preset.nodes.forEach(n => {
      const node = canvas.addNode(n.type, n.x, n.y, n.prompt, n.id);
      nodeMap[n.id] = node;
    });

    preset.connections.forEach(c => {
      canvas.addConnection(c.from, c.to);
    });

    appendLog('system', `[Preset] Loaded pipeline template: "${preset.title}"`);
  }

  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.tab-pane').forEach(p => {
      p.classList.toggle('active', p.id === `tab-${tabName}`);
    });
  }

  let logCount = 0;
  function appendLog(type, msg) {
    const stream = document.getElementById('log-stream');
    if (!stream) return;

    logCount++;
    const badge = document.getElementById('log-count-badge');
    if (badge) badge.textContent = logCount;

    const entry = document.createElement('div');
    entry.className = `log-entry ${type}`;

    const timeStr = new Date().toLocaleTimeString();
    entry.innerHTML = `<span class="time">[${timeStr}]</span><span class="msg">${escapeHTML(msg)}</span>`;
    
    stream.appendChild(entry);
    stream.scrollTop = stream.scrollHeight;
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag));
  }

  function initParticles() {
    const cvs = document.getElementById('particle-canvas');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');

    let width = cvs.width = window.innerWidth;
    let height = cvs.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = cvs.width = window.innerWidth;
      height = cvs.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.8 + 0.5,
        alpha: Math.random() * 0.5 + 0.2
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 242, 254, ${p.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00F2FE';
        ctx.fill();

        // Connect close particles with lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 242, 254, ${0.15 * (1 - dist / 120)})`;
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    }

    animate();
  }
});
