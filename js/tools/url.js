/**
 * DevKit — Tool: URL Encoder / Decoder & Query Inspector
 */
import { Toast } from '../toast.js';

export function renderUrlEncoder(container) {
  container.innerHTML = `
    <div class="tool-pane">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <div style="display: flex; gap: 8px;">
          <button id="url-mode-encode" class="btn btn-primary btn-sm">Encode URL</button>
          <button id="url-mode-decode" class="btn btn-secondary btn-sm">Decode URL</button>
          <button id="url-mode-component" class="btn btn-secondary btn-sm">Encode Component</button>
        </div>
        <div style="display: flex; gap: 8px;">
          <button id="url-sample-btn" class="btn btn-secondary btn-sm">📄 Sample</button>
          <button id="url-clear-btn" class="btn btn-secondary btn-sm">🧹 Clear</button>
        </div>
      </div>

      <!-- Input Area -->
      <div class="form-group">
        <label class="form-label">Input String</label>
        <textarea id="url-input" class="code-area" placeholder="Enter URL or text to encode / decode..." style="min-height: 90px;"></textarea>
      </div>

      <!-- Output Area -->
      <div class="form-group">
        <div class="form-label">
          <span>Processed Output</span>
          <button id="url-copy-btn" class="btn btn-primary btn-sm" style="padding: 4px 10px; font-size: 0.75rem;">📋 Copy</button>
        </div>
        <textarea id="url-output" class="code-area" readonly placeholder="Output will appear here..." style="min-height: 90px; color: var(--accent-cyan);"></textarea>
      </div>

      <!-- Query Parameters Breakdown Table -->
      <div class="form-group" id="url-params-section">
        <label class="form-label">
          <span>Parsed Query Parameters</span>
          <span class="form-hint" id="url-params-count">0 parameters found</span>
        </label>
        <div id="url-params-table" style="max-height: 180px; overflow-y: auto; background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 8px 12px; font-size: 0.85rem; font-family: var(--font-mono);">
          <div style="color: var(--text-muted); text-align: center; padding: 10px;">No query parameters in input URL</div>
        </div>
      </div>
    </div>
  `;

  let currentMode = 'encode'; // 'encode' | 'decode' | 'component'

  const modeEncodeBtn = container.querySelector('#url-mode-encode');
  const modeDecodeBtn = container.querySelector('#url-mode-decode');
  const modeCompBtn = container.querySelector('#url-mode-component');
  const sampleBtn = container.querySelector('#url-sample-btn');
  const clearBtn = container.querySelector('#url-clear-btn');
  const copyBtn = container.querySelector('#url-copy-btn');

  const inputEl = container.querySelector('#url-input');
  const outputEl = container.querySelector('#url-output');
  const paramsTable = container.querySelector('#url-params-table');
  const paramsCount = container.querySelector('#url-params-count');

  function parseParams(urlStr) {
    try {
      let queryString = '';
      if (urlStr.includes('?')) {
        queryString = urlStr.split('?')[1].split('#')[0];
      } else if (urlStr.includes('=')) {
        queryString = urlStr;
      }

      if (!queryString) {
        paramsTable.innerHTML = `<div style="color: var(--text-muted); text-align: center; padding: 10px;">No query parameters detected</div>`;
        paramsCount.textContent = '0 parameters';
        return;
      }

      const searchParams = new URLSearchParams(queryString);
      const entries = Array.from(searchParams.entries());

      if (entries.length === 0) {
        paramsTable.innerHTML = `<div style="color: var(--text-muted); text-align: center; padding: 10px;">No query parameters detected</div>`;
        paramsCount.textContent = '0 parameters';
        return;
      }

      paramsCount.textContent = `${entries.length} parameter${entries.length > 1 ? 's' : ''} found`;
      paramsTable.innerHTML = `
        <table style="width: 100%; border-collapse: collapse; text-align: left;">
          <thead>
            <tr style="border-bottom: 1px solid var(--border-subtle); color: var(--text-secondary); font-size: 0.75rem;">
              <th style="padding: 6px 8px;">Key</th>
              <th style="padding: 6px 8px;">Value</th>
            </tr>
          </thead>
          <tbody>
            ${entries.map(([k, v]) => `
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.04);">
                <td style="padding: 6px 8px; color: var(--accent-cyan); font-weight: 600;">${k}</td>
                <td style="padding: 6px 8px; color: var(--text-primary);">${v}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } catch {
      paramsTable.innerHTML = `<div style="color: var(--text-muted); text-align: center; padding: 10px;">Could not parse URL query parameters</div>`;
    }
  }

  function process() {
    const raw = inputEl.value;
    if (!raw) {
      outputEl.value = '';
      parseParams('');
      return;
    }

    try {
      if (currentMode === 'encode') {
        outputEl.value = encodeURI(raw);
      } else if (currentMode === 'decode') {
        outputEl.value = decodeURIComponent(raw);
      } else if (currentMode === 'component') {
        outputEl.value = encodeURIComponent(raw);
      }
      parseParams(raw);
    } catch (err) {
      outputEl.value = `[Error: ${err.message}]`;
    }
  }

  function setMode(mode) {
    currentMode = mode;
    modeEncodeBtn.className = mode === 'encode' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
    modeDecodeBtn.className = mode === 'decode' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
    modeCompBtn.className = mode === 'component' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
    process();
  }

  modeEncodeBtn.addEventListener('click', () => setMode('encode'));
  modeDecodeBtn.addEventListener('click', () => setMode('decode'));
  modeCompBtn.addEventListener('click', () => setMode('component'));

  sampleBtn.addEventListener('click', () => {
    inputEl.value = 'https://devkit.dev/search?q=developer+tools&category=generators&sort=top#results';
    setMode('encode');
    Toast.info('Loaded sample URL');
  });

  clearBtn.addEventListener('click', () => {
    inputEl.value = '';
    outputEl.value = '';
    parseParams('');
    Toast.info('URL fields cleared');
  });

  copyBtn.addEventListener('click', () => {
    if (!outputEl.value) {
      Toast.warning('Nothing to copy');
      return;
    }
    navigator.clipboard.writeText(outputEl.value).then(() => {
      Toast.success('Output copied to clipboard!');
    });
  });

  inputEl.addEventListener('input', process);

  // Initial
  inputEl.value = 'https://example.com/api?user=john doe&token=xyz 123';
  setMode('encode');

  return process;
}
