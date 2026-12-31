# NexusMind AI — Browser-Based Agent Workflow Demo

NexusMind is a static browser application for arranging workflow nodes on a canvas and previewing their outputs in a sandboxed iframe.

## What the app currently does

- Add, move and connect planner, researcher, coder, vision and synthesizer nodes.
- Save and export the canvas layout as JSON.
- Order connected nodes using a topological sort. If a cycle is present, the app falls back to the visible node order.
- Run a simulated workflow with preset responses.
- Optionally send prompts directly to the Google Gemini 1.5 Flash API when a user supplies an API key.
- Render returned HTML inside an iframe with a sandbox attribute.

## Execution modes

### Simulated mode

The simulated mode does not call an LLM, search the web, retrieve documents, inspect screenshots or run accessibility checks. It returns preset notes and a fixed HTML example. The visual node is labelled as not evaluated; no accuracy, latency or accessibility score is calculated.

### Gemini API mode

The optional Gemini mode sends the prompt and preceding node context directly from the browser to the Gemini 1.5 Flash endpoint hard-coded in src/aiEngine.js. It does not connect to search, document retrieval, GitHub or other external tools. Check that the model endpoint is still supported before use.

The API key is held in page memory while the app is open. The storage helper does not save the key to localStorage and clears any older saved key when settings are loaded. Requests containing the key are sent to Google. Use the app only on a trusted device and do not enter sensitive prompts.

## Run locally

Serve the repository root with a local static web server, for example:

    python -m http.server 8080

Then open:

    http://localhost:8080

No build step or backend service is required.

## Security and limitations

The HTML preview runs in a sandboxed iframe. This is a browser demo, not a production agent platform. There is no server-side key management, authentication, audit logging, retrieval evaluation or deployment integration. The code-review and research workflow presets are prompt templates; they do not perform a security audit or source-backed research in simulated mode.

There is no automated test suite in the repository at present. Review generated HTML before adapting it for another project.
