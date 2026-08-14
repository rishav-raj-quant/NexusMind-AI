# ⚡ NexusMind AI — Visual Multi-Agent Thought Canvas & AI Workbench

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License MIT">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-yellow.svg" alt="JavaScript ES6+">
  <img src="https://img.shields.io/badge/UI-Glassmorphic_Dark-00F2FE.svg" alt="Glassmorphic Dark Theme">
  <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen.svg" alt="PRs Welcome">
</p>

> **NexusMind AI** is an interactive spatial canvas and multi-agent orchestration studio designed for building, visually connecting, and executing complex AI reasoning pipelines in real time with an embedded live UI execution sandbox.

---

## 🌟 Key Highlights & Features

- 🧠 **Spatial Multi-Agent Canvas**: Drag-and-drop infinite node grid for visual agent chain composition.
- ⚡ **Real-Time Agent Reasoning Stream**: Live step-by-step stream inspecting how agents break down user prompts into architectures.
- 🖥️ **Interactive Live UI Sandbox**: Embedded HTML/CSS/JS sandbox executing synthesized web application components directly inside the browser.
- 🔮 **Pre-Packaged Workflow Pipelines**:
  - `⚡ Full-Stack Web App Generator`
  - `🛡️ AI Security & Performance Auditor`
  - `🔬 Multimodal Research Synthesizer`
  - `🎨 Creative Storyboard & Prompt Architect`
- ⚙️ **Dual Execution Modes**:
  - **Autonomous Neural Simulation Mode** (Instant execution out-of-the-box, no API key required).
  - **Gemini 1.5 Pro / Flash API Mode** (Live multimodal model integration).
- 🎨 **Glassmorphic Dark Interface**: Custom CSS design system, animated connection pulses, and glowing canvas particle background.

---

## 📐 System Architecture

```
                       ┌──────────────────────────────────────────────┐
                       │           NexusMind Spatial Canvas            │
                       └──────────────────────┬───────────────────────┘
                                              │
                    ┌─────────────────────────┼─────────────────────────┐
                    ▼                         ▼                         ▼
         ┌────────────────────┐    ┌────────────────────┐    ┌────────────────────┐
         │   Master Planner   │───►│  Full-Stack Coder  │───►│ Vision Analyst     │
         └────────────────────┘    └────────────────────┘    └────────────────────┘
                    │                         │                         │
                    └─────────────────────────┼─────────────────────────┘
                                              ▼
                                 ┌────────────────────────┐
                                 │  Executive Synthesizer │
                                 └───────────┬────────────┘
                                             │
                                             ▼
                             ┌────────────────────────────────┐
                             │    Interactive Sandbox Frame   │
                             └────────────────────────────────┘
```

---

## 🚀 Quick Start Guide

### 1. Clone the repository
```bash
git clone https://github.com/Rishav-raj-github/NexusMind-AI.git
cd NexusMind-AI
```

### 2. Run locally using any HTTP server

#### Using Python:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

#### Using Node `npx serve`:
```bash
npx serve .
```

#### Or open `index.html` directly:
Double-click `index.html` in your file explorer to launch instantly!

---

## 🛠️ Usage & Controls

- **Spawn Agents**: Drag any agent card from the left panel onto the canvas, or click on it to spawn.
- **Connect Nodes**: Click and drag from an **Output Port** (cyan circle on the right of a node) to an **Input Port** (left of another node).
- **Edit Prompts**: Click inside any node textarea to customize agent instructions.
- **Run Pipeline**: Click **Run Pipeline** in the top navigation bar to trigger sequential agent reasoning.
- **View Output**: Switch between **Agent Reasoning Stream**, **Interactive UI Sandbox**, and **Generated Code** in the bottom panel.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
