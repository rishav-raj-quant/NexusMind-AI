/**
 * NexusMind AI - Interactive Spatial Node Canvas Engine
 */

class SpatialCanvas {
  constructor(viewportEl, containerEl, svgEl) {
    this.viewport = viewportEl;
    this.container = containerEl;
    this.svg = svgEl;

    this.nodes = [];
    this.connections = [];

    this.scale = 1;
    this.panX = 0;
    this.panY = 0;

    this.dragNode = null;
    this.dragOffset = { x: 0, y: 0 };
    
    this.connectingPort = null; // { nodeId, type: 'output'|'input' }
    this.tempLine = null;

    this.initEvents();
  }

  initEvents() {
    // Zoom and pan
    this.viewport.addEventListener('wheel', (e) => {
      if (e.shiftKey || e.ctrlKey) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.08 : 0.08;
        this.scale = Math.min(Math.max(0.4, this.scale + delta), 2.2);
        this.applyTransform();
      }
    });

    // Drag node movement
    window.addEventListener('mousemove', (e) => {
      if (this.dragNode) {
        const rect = this.viewport.getBoundingClientRect();
        const x = (e.clientX - rect.left - this.panX) / this.scale - this.dragOffset.x;
        const y = (e.clientY - rect.top - this.panY) / this.scale - this.dragOffset.y;

        this.dragNode.x = Math.max(10, x);
        this.dragNode.y = Math.max(10, y);
        this.renderNodePosition(this.dragNode);
        this.renderConnections();
      }

      if (this.connectingPort) {
        this.updateTempConnectionLine(e.clientX, e.clientY);
      }
    });

    window.addEventListener('mouseup', () => {
      if (this.dragNode) {
        this.dragNode = null;
      }
      if (this.connectingPort) {
        this.cancelConnecting();
      }
    });

    // Handle drag and drop from sidebar
    this.viewport.addEventListener('dragover', (e) => e.preventDefault());
    this.viewport.addEventListener('drop', (e) => {
      e.preventDefault();
      const type = e.dataTransfer.getData('agent-type');
      if (type && window.NexusAgents.types[type]) {
        const rect = this.viewport.getBoundingClientRect();
        const x = (e.clientX - rect.left - this.panX) / this.scale - 100;
        const y = (e.clientY - rect.top - this.panY) / this.scale - 40;
        this.addNode(type, x, y);
      }
    });
  }

  applyTransform() {
    this.container.style.transform = `translate(${this.panX}px, ${this.panY}px) scale(${this.scale})`;
    this.svg.style.transform = `translate(${this.panX}px, ${this.panY}px) scale(${this.scale})`;
  }

  addNode(type, x = 100, y = 100, customPrompt = null, customId = null) {
    const config = window.NexusAgents.types[type];
    if (!config) return null;

    const id = customId || `node-${Date.now()}-${Math.floor(Math.random()*1000)}`;
    const node = {
      id,
      type,
      name: config.name,
      icon: config.icon,
      color: config.color,
      prompt: customPrompt || config.defaultPrompt,
      x,
      y,
      status: 'idle',
      el: null
    };

    this.nodes.push(node);
    this.renderNodeDOM(node);
    this.updateStats();
    this.hideEmptyNotice();
    return node;
  }

  removeNode(id) {
    const idx = this.nodes.findIndex(n => n.id === id);
    if (idx !== -1) {
      const node = this.nodes[idx];
      if (node.el) node.el.remove();
      this.nodes.splice(idx, 1);
      
      // Remove associated connections
      this.connections = this.connections.filter(c => c.from !== id && c.to !== id);
      this.renderConnections();
      this.updateStats();

      if (this.nodes.length === 0) {
        this.showEmptyNotice();
      }
    }
  }

  clear() {
    this.nodes.forEach(n => { if (n.el) n.el.remove(); });
    this.nodes = [];
    this.connections = [];
    this.renderConnections();
    this.updateStats();
    this.showEmptyNotice();
  }

  renderNodeDOM(node) {
    const card = document.createElement('div');
    card.className = 'node-card';
    card.id = `dom-${node.id}`;
    card.style.left = `${node.x}px`;
    card.style.top = `${node.y}px`;

    card.innerHTML = `
      <div class="node-port port-input" data-node="${node.id}" data-port="input" title="Connect Input"></div>
      <div class="node-header">
        <div class="node-title-group">
          <span>${node.icon}</span>
          <span style="color: ${node.color}">${node.name}</span>
        </div>
        <button class="node-delete" title="Delete Node">&times;</button>
      </div>
      <div class="node-body">
        <textarea class="node-prompt-input" placeholder="Agent Prompt Instructions...">${node.prompt}</textarea>
        <span class="node-status-text">Status: Ready</span>
      </div>
      <div class="node-port port-output" data-node="${node.id}" data-port="output" title="Connect Output"></div>
    `;

    // Input prompt sync
    const textarea = card.querySelector('.node-prompt-input');
    textarea.addEventListener('input', (e) => {
      node.prompt = e.target.value;
    });

    // Delete handler
    card.querySelector('.node-delete').addEventListener('click', (e) => {
      e.stopPropagation();
      this.removeNode(node.id);
    });

    // Drag start
    card.addEventListener('mousedown', (e) => {
      if (e.target.classList.contains('node-port') || e.target.tagName === 'TEXTAREA' || e.target.classList.contains('node-delete')) {
        return;
      }
      this.dragNode = node;
      const rect = this.viewport.getBoundingClientRect();
      this.dragOffset.x = (e.clientX - rect.left - this.panX) / this.scale - node.x;
      this.dragOffset.y = (e.clientY - rect.top - this.panY) / this.scale - node.y;
    });

    // Connection ports click
    const portOut = card.querySelector('.port-output');
    const portIn = card.querySelector('.port-input');

    portOut.addEventListener('mousedown', (e) => {
      e.stopPropagation();
      this.startConnecting(node.id, 'output', e.clientX, e.clientY);
    });

    portIn.addEventListener('mouseup', (e) => {
      e.stopPropagation();
      if (this.connectingPort && this.connectingPort.nodeId !== node.id && this.connectingPort.type === 'output') {
        this.addConnection(this.connectingPort.nodeId, node.id);
        this.cancelConnecting();
      }
    });

    this.container.appendChild(card);
    node.el = card;
  }

  renderNodePosition(node) {
    if (node.el) {
      node.el.style.left = `${node.x}px`;
      node.el.style.top = `${node.y}px`;
    }
  }

  addConnection(fromId, toId) {
    // Prevent duplicates & self connection
    if (fromId === toId) return;
    if (this.connections.some(c => c.from === fromId && c.to === toId)) return;

    this.connections.push({ from: fromId, to: toId });
    this.renderConnections();
    this.updateStats();
  }

  renderConnections() {
    this.svg.innerHTML = '';
    this.connections.forEach(conn => {
      const fromNode = this.nodes.find(n => n.id === conn.from);
      const toNode = this.nodes.find(n => n.id === conn.to);
      if (!fromNode || !toNode) return;

      // Calculate port center positions
      const x1 = fromNode.x + 280;
      const y1 = fromNode.y + 60;
      const x2 = toNode.x;
      const y2 = toNode.y + 60;

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const dx = Math.abs(x2 - x1) * 0.5;
      const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

      path.setAttribute('d', d);
      path.setAttribute('class', 'connection-path');
      this.svg.appendChild(path);
    });
  }

  startConnecting(nodeId, type, clientX, clientY) {
    this.connectingPort = { nodeId, type };
  }

  cancelConnecting() {
    this.connectingPort = null;
    if (this.tempLine) {
      this.tempLine.remove();
      this.tempLine = null;
    }
  }

  updateTempConnectionLine(clientX, clientY) {
    if (!this.connectingPort) return;
    const fromNode = this.nodes.find(n => n.id === this.connectingPort.nodeId);
    if (!fromNode) return;

    const rect = this.viewport.getBoundingClientRect();
    const x1 = fromNode.x + 280;
    const y1 = fromNode.y + 60;
    const x2 = (clientX - rect.left - this.panX) / this.scale;
    const y2 = (clientY - rect.top - this.panY) / this.scale;

    if (!this.tempLine) {
      this.tempLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      this.tempLine.setAttribute('class', 'connection-path active');
      this.svg.appendChild(this.tempLine);
    }

    const dx = Math.abs(x2 - x1) * 0.5;
    const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
    this.tempLine.setAttribute('d', d);
  }

  autoLayout() {
    if (this.nodes.length === 0) return;
    const startX = 60;
    const gapX = 320;
    const startY = 120;

    this.nodes.forEach((node, i) => {
      node.x = startX + i * gapX;
      node.y = startY + (i % 2 === 0 ? 0 : 60);
      this.renderNodePosition(node);
    });

    this.renderConnections();
  }

  setNodeExecuting(nodeId, isExecuting, statusText) {
    const node = this.nodes.find(n => n.id === nodeId);
    if (node && node.el) {
      if (isExecuting) {
        node.el.classList.add('executing');
      } else {
        node.el.classList.remove('executing');
      }
      const textEl = node.el.querySelector('.node-status-text');
      if (textEl && statusText) {
        textEl.textContent = `Status: ${statusText}`;
      }
    }
  }

  updateStats() {
    const elNodes = document.getElementById('stat-node-count');
    const elConns = document.getElementById('stat-conn-count');
    if (elNodes) elNodes.textContent = this.nodes.length;
    if (elConns) elConns.textContent = this.connections.length;
  }

  hideEmptyNotice() {
    const notice = document.getElementById('canvas-empty-notice');
    if (notice) notice.style.display = 'none';
  }

  showEmptyNotice() {
    const notice = document.getElementById('canvas-empty-notice');
    if (notice) notice.style.display = 'block';
  }
}

window.SpatialCanvas = SpatialCanvas;
