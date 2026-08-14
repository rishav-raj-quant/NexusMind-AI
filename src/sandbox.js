/**
 * NexusMind AI - Live Sandbox Renderer & Code Viewer
 */

class SandboxManager {
  constructor(iframeId, codeElemId) {
    this.iframe = document.getElementById(iframeId);
    this.codeElem = document.getElementById(codeElemId);
    this.currentCode = '';
  }

  renderCode(codeString) {
    this.currentCode = codeString;
    
    // Inject code into sandbox iframe
    if (this.iframe) {
      this.iframe.srcdoc = codeString;
    }

    // Display syntax in code editor view
    if (this.codeElem) {
      this.codeElem.textContent = codeString;
    }
  }

  reloadFrame() {
    if (this.iframe && this.currentCode) {
      const temp = this.currentCode;
      this.iframe.srcdoc = '';
      setTimeout(() => {
        this.iframe.srcdoc = temp;
      }, 100);
    }
  }

  openNewTab() {
    if (!this.currentCode) return;
    const blob = new Blob([this.currentCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  }

  copyCode() {
    if (this.currentCode) {
      navigator.clipboard.writeText(this.currentCode);
      return true;
    }
    return false;
  }
}

window.SandboxManager = SandboxManager;
