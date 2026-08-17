/**
 * DevKit — Tool: Base64 Encoder / Decoder
 */
import { Toast } from '../toast.js';

export function renderBase64Tool(container) {
  container.innerHTML = `
    <div class="tool-pane">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <div style="display: flex; gap: 8px;">
          <button id="b64-mode-encode" class="btn btn-primary btn-sm">Encode Mode</button>
          <button id="b64-mode-decode" class="btn btn-secondary btn-sm">Decode Mode</button>
          <button id="b64-swap-btn" class="btn btn-secondary btn-sm">⇄ Swap</button>
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <label style="display: flex; align-items: center; gap: 6px; font-size: 0.82rem; color: var(--text-secondary); cursor: pointer;">
            <input type="checkbox" id="b64-url-safe"> URL Safe Base64
          </label>
          <button id="b64-clear-btn" class="btn btn-secondary btn-sm">🧹 Clear</button>
        </div>
      </div>

      <!-- Input Area -->
      <div class="form-group">
        <div class="form-label">
          <span id="b64-input-label">Plain Text Input</span>
          <span id="b64-input-stats" class="form-hint">0 chars</span>
        </div>
        <textarea id="b64-input" class="code-area" placeholder="Enter text to encode/decode... or drop a file below" style="min-height: 120px;"></textarea>
      </div>

      <!-- File Upload to Base64 -->
      <div style="display: flex; align-items: center; gap: 12px; padding: 8px 14px; background: var(--bg-surface-elevated); border: 1px dashed var(--border-subtle); border-radius: var(--radius-md);">
        <span style="font-size: 0.85rem; color: var(--text-secondary);">Encode File to Base64:</span>
        <input type="file" id="b64-file-input" style="padding: 4px; font-size: 0.8rem; border: none; background: transparent; width: auto;">
      </div>

      <!-- Output Area -->
      <div class="form-group">
        <div class="form-label">
          <span id="b64-output-label">Base64 Output</span>
          <div style="display: flex; gap: 8px; align-items: center;">
            <span id="b64-output-stats" class="form-hint">0 chars</span>
            <button id="b64-copy-btn" class="btn btn-primary btn-sm" style="padding: 4px 10px; font-size: 0.75rem;">📋 Copy</button>
          </div>
        </div>
        <textarea id="b64-output" class="code-area" readonly placeholder="Output will appear here..." style="min-height: 120px; color: var(--accent-cyan);"></textarea>
      </div>
    </div>
  `;

  let isEncodeMode = true;

  const modeEncodeBtn = container.querySelector('#b64-mode-encode');
  const modeDecodeBtn = container.querySelector('#b64-mode-decode');
  const swapBtn = container.querySelector('#b64-swap-btn');
  const clearBtn = container.querySelector('#b64-clear-btn');
  const copyBtn = container.querySelector('#b64-copy-btn');
  const urlSafeCb = container.querySelector('#b64-url-safe');
  const fileInput = container.querySelector('#b64-file-input');

  const inputEl = container.querySelector('#b64-input');
  const outputEl = container.querySelector('#b64-output');
  const inputLabel = container.querySelector('#b64-input-label');
  const outputLabel = container.querySelector('#b64-output-label');
  const inputStats = container.querySelector('#b64-input-stats');
  const outputStats = container.querySelector('#b64-output-stats');

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binString = '';
    for (let i = 0; i < bytes.length; i++) {
      binString += String.fromCharCode(bytes[i]);
    }
    return btoa(binString);
  }

  function base64ToUtf8(b64) {
    const binString = atob(b64);
    const bytes = new Uint8Array(binString.length);
    for (let i = 0; i < binString.length; i++) {
      bytes[i] = binString.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function convert() {
    const text = inputEl.value;
    inputStats.textContent = `${text.length} chars`;

    if (!text) {
      outputEl.value = '';
      outputStats.textContent = '0 chars';
      return;
    }

    try {
      if (isEncodeMode) {
        let b64 = utf8ToBase64(text);
        if (urlSafeCb.checked) {
          b64 = b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        }
        outputEl.value = b64;
      } else {
        let b64 = text.trim();
        if (urlSafeCb.checked) {
          b64 = b64.replace(/-/g, '+').replace(/_/g, '/');
          while (b64.length % 4) {
            b64 += '=';
          }
        }
        outputEl.value = base64ToUtf8(b64);
      }
      outputStats.textContent = `${outputEl.value.length} chars`;
    } catch (err) {
      outputEl.value = `[Error: Invalid ${isEncodeMode ? 'input' : 'Base64 string'}]`;
      outputStats.textContent = 'Error';
    }
  }

  function setMode(encode) {
    isEncodeMode = encode;
    if (isEncodeMode) {
      modeEncodeBtn.className = 'btn btn-primary btn-sm';
      modeDecodeBtn.className = 'btn btn-secondary btn-sm';
      inputLabel.textContent = 'Plain Text Input';
      outputLabel.textContent = 'Base64 Output';
    } else {
      modeEncodeBtn.className = 'btn btn-secondary btn-sm';
      modeDecodeBtn.className = 'btn btn-primary btn-sm';
      inputLabel.textContent = 'Base64 Input';
      outputLabel.textContent = 'Decoded Text Output';
    }
    convert();
  }

  modeEncodeBtn.addEventListener('click', () => setMode(true));
  modeDecodeBtn.addEventListener('click', () => setMode(false));

  swapBtn.addEventListener('click', () => {
    const temp = outputEl.value;
    if (temp && !temp.startsWith('[Error')) {
      inputEl.value = temp;
      setMode(!isEncodeMode);
    }
  });

  clearBtn.addEventListener('click', () => {
    inputEl.value = '';
    outputEl.value = '';
    inputStats.textContent = '0 chars';
    outputStats.textContent = '0 chars';
    fileInput.value = '';
    Toast.info('Cleared Base64 fields');
  });

  copyBtn.addEventListener('click', () => {
    if (!outputEl.value) {
      Toast.warning('Nothing to copy');
      return;
    }
    navigator.clipboard.writeText(outputEl.value).then(() => {
      Toast.success('Copied output to clipboard!');
    });
  });

  inputEl.addEventListener('input', convert);
  urlSafeCb.addEventListener('change', convert);

  // File upload to base64
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      let res = reader.result;
      if (urlSafeCb.checked && typeof res === 'string') {
        res = res.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      }
      setMode(true);
      inputEl.value = `[File: ${file.name} (${file.size} bytes)]`;
      outputEl.value = res;
      outputStats.textContent = `${outputEl.value.length} chars`;
      Toast.success(`File converted to Base64 (${file.name})`);
    };
    reader.readAsDataURL(file);
  });

  // Initial demo value
  inputEl.value = 'Hello DevKit! Fast, offline & secure developer utilities.';
  convert();

  return convert;
}
