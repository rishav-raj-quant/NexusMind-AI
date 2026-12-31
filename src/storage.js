/**
 * NexusMind AI - Local Storage & Canvas Export Manager
 */

window.NexusStorage = {
  SETTINGS_KEY: 'nexusmind_settings_v1',
  CANVAS_KEY: 'nexusmind_canvas_v1',

  getSettings() {
    try {
      const data = localStorage.getItem(this.SETTINGS_KEY);
      const settings = data
        ? JSON.parse(data)
        : { mode: 'simulated', apiKey: '', speed: 800 };

      if (settings.apiKey) {
        settings.apiKey = '';
        localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(settings));
      }

      return settings;
    } catch (e) {
      return { mode: 'simulated', apiKey: '', speed: 800 };
    }
  },

  saveSettings(settings) {
    try {
      const safeSettings = { ...settings, apiKey: '' };
      localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(safeSettings));
    } catch (e) {
      console.error("Storage error:", e);
    }
  },

  exportJSON(canvas) {
    const data = {
      version: "2.5",
      timestamp: new Date().toISOString(),
      nodes: canvas.nodes.map(n => ({
        id: n.id,
        type: n.type,
        x: n.x,
        y: n.y,
        prompt: n.prompt
      })),
      connections: canvas.connections
    };

    const str = JSON.stringify(data, null, 2);
    const blob = new Blob([str], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexusmind-workflow-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
};
