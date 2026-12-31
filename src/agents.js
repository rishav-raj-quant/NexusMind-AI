/**
 * NexusMind AI - Agent Definitions & Persona Configurations
 */

window.NexusAgents = {
  types: {
    planner: {
      name: "Master Planner",
      role: "Decomposes goals into agent task trees",
      icon: "🧠",
      color: "#c084fc",
      defaultPrompt: "Decompose user intent into modular design specs, state models, and component hierarchies."
    },
    researcher: {
      name: "Deep Researcher",
      role: "Organizes supplied context; external search and document retrieval are not connected",
      icon: "🔬",
      color: "#facc15",
      defaultPrompt: "Organize the supplied prompt into design notes and open questions. Do not claim external research."
    },
    coder: {
      name: "Full-Stack Architect",
      role: "Creates HTML, CSS and JavaScript examples from the supplied prompt",
      icon: "⚡",
      color: "#38bdf8",
      defaultPrompt: "Build interactive glassmorphic web component with dynamic JS logic and smooth CSS animations."
    },
    vision: {
      name: "Vision Analyst",
      role: "Provides a prompt-based review; screenshot and DOM analysis are not implemented",
      icon: "👁️",
      color: "#4ade80",
      defaultPrompt: "Verify visual hierarchy, color contrast ratios, micro-animations, and viewport responsiveness."
    },
    synthesizer: {
      name: "Executive Synthesizer",
      role: "Combines workflow output into a local sandbox preview",
      icon: "🎯",
      color: "#f472b6",
      defaultPrompt: "Merge agent artifacts, compile full HTML bundle, and deploy to interactive sandbox iframe."
    }
  },

  /**
   * Pre-packaged multi-agent workflow templates
   */
  presets: {
    "web-app": {
      title: "⚡ Web Component Preview",
      description: "Creates a local preview; simulated mode returns a fixed example component.",
      nodes: [
        { id: "node-1", type: "planner", x: 60, y: 120, prompt: "Design an interactive AI Image & Prompt Studio dashboard with glassmorphism UI." },
        { id: "node-2", type: "researcher", x: 380, y: 80, prompt: "Fetch modern HSL color tokens (Cyan #00F2FE, Purple #9d4edd), Google Fonts & layout specs." },
        { id: "node-3", type: "coder", x: 700, y: 150, prompt: "Construct clean HTML5, modern CSS grid, glass cards, and interactive JS event listeners." },
        { id: "node-4", type: "synthesizer", x: 1020, y: 220, prompt: "Compile and render live interactive HTML/CSS/JS sandbox component." }
      ],
      connections: [
        { from: "node-1", to: "node-2" },
        { from: "node-2", to: "node-3" },
        { from: "node-3", to: "node-4" }
      ]
    },
    "code-auditor": {
      title: "🛡️ Code Review Draft Workflow",
      description: "Organizes a code-review prompt. It is not a security scanner or automated performance profiler.",
      nodes: [
        { id: "node-1", type: "planner", x: 80, y: 150, prompt: "Establish security audit checklist (XSS prevention, memory leak checks, async error boundaries)." },
        { id: "node-2", type: "coder", x: 420, y: 100, prompt: "Analyze target web module for async performance bottlenecks and missing state validation." },
        { id: "node-3", type: "synthesizer", x: 780, y: 180, prompt: "Synthesize vulnerability report with side-by-side refactored code fixes." }
      ],
      connections: [
        { from: "node-1", to: "node-2" },
        { from: "node-2", to: "node-3" }
      ]
    },
    "research-agent": {
      title: "🔬 Research Outline Builder",
      description: "Builds a research outline from supplied context; it does not retrieve literature or datasets.",
      nodes: [
        { id: "node-1", type: "planner", x: 60, y: 140, prompt: "Formulate research hypotheses on Agentic AI Workflows and Neural Canvas Architectures." },
        { id: "node-2", type: "researcher", x: 380, y: 80, prompt: "Retrieve benchmarks on agent latency, spatial memory graphs, and client-side web LLMs." },
        { id: "node-3", type: "vision", x: 700, y: 200, prompt: "Analyze benchmark chart layout and visual contrast." },
        { id: "node-4", type: "synthesizer", x: 1020, y: 140, prompt: "Synthesize executive briefing document with interactive charts." }
      ],
      connections: [
        { from: "node-1", to: "node-2" },
        { from: "node-2", to: "node-3" },
        { from: "node-3", to: "node-4" }
      ]
    },
    "storyboard": {
      title: "🎨 Storyboard Prompt Outline",
      description: "Organizes a visual narrative and image prompts; it does not generate images.",
      nodes: [
        { id: "node-1", type: "planner", x: 100, y: 120, prompt: "Outline 3-act visual narrative for futuristic AI cyber-city." },
        { id: "node-2", type: "vision", x: 450, y: 120, prompt: "Generate Midjourney & SDXL prompt specs with cinematic lighting & camera focal lengths." },
        { id: "node-3", type: "synthesizer", x: 800, y: 120, prompt: "Build interactive visual storyboard gallery card." }
      ],
      connections: [
        { from: "node-1", to: "node-2" },
        { from: "node-2", to: "node-3" }
      ]
    }
  }
};
