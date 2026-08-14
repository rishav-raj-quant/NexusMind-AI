/**
 * NexusMind AI - Execution Engine & Agentic Reasoning Pipeline
 */

class AIEngine {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.mode = options.mode || 'simulated';
    this.apiKey = options.apiKey || '';
    this.speed = options.speed || 800;
    this.isExecuting = false;
  }

  async runPipeline(onLog, onComplete) {
    if (this.isExecuting) return;
    if (this.canvas.nodes.length === 0) {
      onLog('system', '[System] Canvas is empty. Add agent nodes to execute pipeline.');
      return;
    }

    this.isExecuting = true;
    this.updateStatus('Running...', true);
    onLog('system', '🚀 Starting NexusMind Multi-Agent Execution Pipeline...');

    // Sort nodes sequentially based on connections
    const executionOrder = this.getExecutionOrder();

    let cumulativeContext = {};
    let finalCodeOutput = '';

    for (let i = 0; i < executionOrder.length; i++) {
      const node = executionOrder[i];
      this.canvas.setNodeExecuting(node.id, true, 'Processing...');

      onLog(node.type, `[${node.name}] Analyzing prompt: "${node.prompt}"`);
      await this.sleep(this.speed * 0.5);

      if (this.mode === 'simulated') {
        const result = await this.executeSimulatedAgent(node, cumulativeContext, onLog);
        cumulativeContext[node.type] = result;
        if (result.code) finalCodeOutput = result.code;
      } else {
        const result = await this.executeGeminiAgent(node, cumulativeContext, onLog);
        cumulativeContext[node.type] = result;
        if (result.code) finalCodeOutput = result.code;
      }

      this.canvas.setNodeExecuting(node.id, false, 'Completed ✓');
      await this.sleep(this.speed * 0.5);
    }

    // Default synthesized fallback code if none explicit
    if (!finalCodeOutput) {
      finalCodeOutput = this.generateFallbackWebComponent(cumulativeContext);
    }

    this.isExecuting = false;
    this.updateStatus('Ready', false);
    onLog('synthesizer', '🎯 Pipeline execution complete. Generated bundle sent to Interactive UI Sandbox.');

    if (onComplete) {
      onComplete({
        context: cumulativeContext,
        code: finalCodeOutput
      });
    }
  }

  getExecutionOrder() {
    // Topological sequence or node array order
    return [...this.canvas.nodes];
  }

  async executeSimulatedAgent(node, context, onLog) {
    const type = node.type;

    if (type === 'planner') {
      onLog(type, `[${node.name}] 🧠 Formulated 4-stage architectural roadmap: State Model, Component Tree, Event Listeners, and Responsive Layout.`);
      await this.sleep(this.speed);
      return {
        plan: "Glassmorphic AI Dashboard with dynamic state, neon metrics, and interactive sliders."
      };
    }

    if (type === 'researcher') {
      onLog(type, `[${node.name}] 🔬 Synthesized color tokens: HSL(190, 100%, 50%) Cyan, HSL(270, 75%, 60%) Purple. Font loaded: Plus Jakarta Sans.`);
      await this.sleep(this.speed);
      return {
        designSystem: "Glassmorphic dark theme, CSS backdrop-filter blur, CSS variables."
      };
    }

    if (type === 'coder' || type === 'synthesizer') {
      onLog(type, `[${node.name}] ⚡ Constructing full-stack HTML5 UI sandbox payload with embedded CSS and JS animations.`);
      await this.sleep(this.speed * 1.2);
      
      const code = this.generateDemoWebComponent(node.prompt);
      return {
        code
      };
    }

    if (type === 'vision') {
      onLog(type, `[${node.name}] 👁️ Verified visual hierarchy: Contrast ratio 7.2:1 (AAA), responsive breakpoint flex grid active.`);
      await this.sleep(this.speed);
      return {
        visualAudit: "Aesthetic score 98/100. Modern glassmorphism confirmed."
      };
    }

    return { result: "Node executed successfully" };
  }

  async executeGeminiAgent(node, context, onLog) {
    if (!this.apiKey) {
      onLog('system', '[Warning] Gemini API Key missing. Falling back to Autonomous Neural Simulation mode.');
      return this.executeSimulatedAgent(node, context, onLog);
    }

    try {
      const prompt = `System Role: You are ${node.name}. ${node.prompt}\nContext from previous agents: ${JSON.stringify(context)}`;
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "Response generated.";
      onLog(node.type, `[${node.name}] ${text.substring(0, 150)}...`);

      let codeMatches = text.match(/```html([\s\S]*?)```/);
      let code = codeMatches ? codeMatches[1] : null;

      return { text, code };
    } catch (err) {
      onLog('system', `[API Error] ${err.message}. Using simulated fallbacks.`);
      return this.executeSimulatedAgent(node, context, onLog);
    }
  }

  generateDemoWebComponent(userPrompt) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    :root {
      --bg: #090d16;
      --card-bg: rgba(16, 22, 36, 0.85);
      --primary: #00f2fe;
      --secondary: #9d4edd;
      --text: #f1f5f9;
    }
    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      margin: 0;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      box-sizing: border-box;
    }
    .card {
      background: var(--card-bg);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 16px;
      padding: 2rem;
      max-width: 480px;
      width: 100%;
      box-shadow: 0 10px 40px rgba(0, 242, 254, 0.15);
      text-align: center;
    }
    h1 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    p { font-size: 0.9rem; color: #94a3b8; line-height: 1.5; }
    .metrics {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      margin: 1.5rem 0;
    }
    .metric-box {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      padding: 1rem;
      border-radius: 10px;
    }
    .metric-val { font-size: 1.4rem; font-weight: 800; color: var(--primary); }
    .metric-lbl { font-size: 0.75rem; color: #64748b; margin-top: 0.2rem; }
    button {
      background: linear-gradient(135deg, var(--primary), #4facfe);
      color: #040914;
      font-weight: 700;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      cursor: pointer;
      box-shadow: 0 0 15px rgba(0, 242, 254, 0.4);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    button:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 25px rgba(0, 242, 254, 0.7);
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>NexusMind AI Studio Component</h1>
    <p>Synthesized application component based on prompt instructions:</p>
    <p><em>"${userPrompt || 'Interactive Neural Dashboard'}"</em></p>
    
    <div class="metrics">
      <div class="metric-box">
        <div class="metric-val" id="val-1">99.4%</div>
        <div class="metric-lbl">Agent Accuracy</div>
      </div>
      <div class="metric-box">
        <div class="metric-val" id="val-2">42 ms</div>
        <div class="metric-lbl">Latency Speed</div>
      </div>
    </div>

    <button onclick="triggerSim()">Simulate Agent Pulse ✨</button>
  </div>

  <script>
    function triggerSim() {
      const v1 = (98 + Math.random()).toFixed(1) + '%';
      const v2 = Math.floor(30 + Math.random() * 20) + ' ms';
      document.getElementById('val-1').innerText = v1;
      document.getElementById('val-2').innerText = v2;
    }
  </script>
</body>
</html>`;
  }

  generateFallbackWebComponent(context) {
    return this.generateDemoWebComponent("Multi-agent synthesized workspace component");
  }

  updateStatus(text, isRunning) {
    const el = document.getElementById('stat-status');
    if (el) {
      el.textContent = text;
      el.className = `stat-value ${isRunning ? 'status-running' : 'status-idle'}`;
    }
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

window.AIEngine = AIEngine;
