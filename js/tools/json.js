/**
 * DevKit — Tool: JSON Formatter & Minifier & Validator
 */
import { Toast } from '../toast.js';

export function renderJsonFormatter(container, mode = 'format') {
  container.innerHTML = `
    <div class="tool-pane">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <div style="display: flex; gap: 8px; align-items: center;">
          <button id="json-format-2-btn" class="btn btn-primary btn-sm">Format (2 Spaces)</button>
          <button id="json-format-4-btn" class="btn btn-secondary btn-sm">Format (4 Spaces)</button>
          <button id="json-minify-btn" class="btn btn-secondary btn-sm">Minify / Compact</button>
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <button id="json-sample-btn" class="btn btn-secondary btn-sm">📄 Sample</button>
          <button id="json-clear-btn" class="btn btn-secondary btn-sm">🧹 Clear</button>
          <button id="json-copy-btn" class="btn btn-secondary btn-sm">📋 Copy</button>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">
          <span>JSON Input / Output</span>
          <span id="json-stats" class="form-hint" style="color: var(--accent-cyan);">Ready</span>
        </label>
        <textarea id="json-editor" class="code-area" style="min-height: 280px;" placeholder='Paste or type your JSON here... e.g. {"name": "DevKit", "version": "1.0"}' spellcheck="false"></textarea>
      </div>

      <div id="json-status-box" style="display: none; padding: 12px 16px; border-radius: var(--radius-md); font-size: 0.85rem; font-family: var(--font-mono);"></div>
    </div>
  `;

  const editor = container.querySelector('#json-editor');
  const format2Btn = container.querySelector('#json-format-2-btn');
  const format4Btn = container.querySelector('#json-format-4-btn');
  const minifyBtn = container.querySelector('#json-minify-btn');
  const sampleBtn = container.querySelector('#json-sample-btn');
  const clearBtn = container.querySelector('#json-clear-btn');
  const copyBtn = container.querySelector('#json-copy-btn');
  const statsEl = container.querySelector('#json-stats');
  const statusBox = container.querySelector('#json-status-box');

  const SAMPLE_JSON = JSON.stringify({
    name: "DevKit",
    tagline: "Developer Utility Platform",
    version: "1.0.0",
    features: ["JSON Tools", "Security Hashes", "Encoders", "Generators"],
    author: {
      team: "Antigravity Engineering",
      license: "MIT"
    },
    active: true,
    stats: {
      toolsCount: 12,
      clientSide: true
    }
  }, null, 2);

  function processJson(indent = 2, isMinify = false) {
    const raw = editor.value.trim();
    if (!raw) {
      statusBox.style.display = 'none';
      statsEl.textContent = 'Ready';
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      const output = isMinify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent);
      editor.value = output;

      const rawBytes = new Blob([raw]).size;
      const outBytes = new Blob([output]).size;
      const diff = rawBytes - outBytes;
      const pct = rawBytes > 0 ? Math.round((diff / rawBytes) * 100) : 0;

      statusBox.style.display = 'block';
      statusBox.style.background = 'rgba(16, 185, 129, 0.1)';
      statusBox.style.border = '1px solid rgba(16, 185, 129, 0.3)';
      statusBox.style.color = 'var(--accent-green)';
      statusBox.innerHTML = `✓ Valid JSON! Size: ${outBytes} bytes ${isMinify ? `(Reduced by ${pct > 0 ? pct : 0}%)` : ''}`;

      statsEl.textContent = `${Object.keys(parsed).length || 1} root keys | ${outBytes} bytes`;
    } catch (err) {
      statusBox.style.display = 'block';
      statusBox.style.background = 'rgba(239, 68, 68, 0.1)';
      statusBox.style.border = '1px solid rgba(239, 68, 68, 0.3)';
      statusBox.style.color = 'var(--accent-red)';
      statusBox.innerHTML = `✕ Invalid JSON: ${err.message}`;
      statsEl.textContent = 'Syntax Error';
    }
  }

  format2Btn.addEventListener('click', () => processJson(2, false));
  format4Btn.addEventListener('click', () => processJson(4, false));
  minifyBtn.addEventListener('click', () => processJson(0, true));

  sampleBtn.addEventListener('click', () => {
    editor.value = SAMPLE_JSON;
    processJson(2, false);
    Toast.info('Loaded sample JSON');
  });

  clearBtn.addEventListener('click', () => {
    editor.value = '';
    statusBox.style.display = 'none';
    statsEl.textContent = 'Cleared';
    Toast.info('Editor cleared');
  });

  copyBtn.addEventListener('click', () => {
    if (!editor.value.trim()) {
      Toast.warning('Nothing to copy');
      return;
    }
    navigator.clipboard.writeText(editor.value).then(() => {
      Toast.success('JSON copied to clipboard!');
    });
  });

  if (mode === 'minify') {
    editor.value = SAMPLE_JSON;
    processJson(0, true);
  } else {
    editor.value = SAMPLE_JSON;
    processJson(2, false);
  }

  return () => processJson(2, false);
}
