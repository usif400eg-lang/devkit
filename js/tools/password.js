/**
 * DevKit — Tool: Password Generator
 */
import { Toast } from '../toast.js';

export function renderPasswordGenerator(container) {
  container.innerHTML = `
    <div class="tool-pane">
      <!-- Generated Password Box -->
      <div class="form-group">
        <label class="form-label">Generated Password</label>
        <div class="result-box highlight" style="font-size: 1.15rem; letter-spacing: 0.05em;">
          <span id="pass-output" style="font-family: var(--font-mono); font-weight: 600; color: var(--accent-cyan);">Generating...</span>
          <div style="display: flex; gap: 8px;">
            <button id="pass-regen-btn" class="btn btn-secondary btn-sm" title="Generate New Password">🔄 New</button>
            <button id="pass-copy-btn" class="btn btn-primary btn-sm" title="Copy to Clipboard">📋 Copy</button>
          </div>
        </div>
      </div>

      <!-- Strength & Entropy Meter -->
      <div class="form-group">
        <div class="form-label">
          <span>Security Strength: <strong id="pass-strength-text" style="color: var(--accent-green);">Very Strong</strong></span>
          <span class="form-hint" id="pass-entropy-text">~96 bits entropy</span>
        </div>
        <div class="strength-meter-bar">
          <div id="pass-strength-bar" class="strength-indicator" style="width: 80%; background-color: var(--accent-green);"></div>
        </div>
      </div>

      <!-- Password Length Slider -->
      <div class="form-group" style="margin-top: 10px;">
        <div class="form-label">
          <span>Length: <strong id="pass-length-val" style="color: var(--accent-cyan); font-size: 1.1rem;">16</strong></span>
          <span class="form-hint">Recommended: 16+ characters</span>
        </div>
        <input type="range" id="pass-length" class="range-slider" min="6" max="64" value="16">
      </div>

      <!-- Character Sets / Toggles -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-top: 8px;">
        <label class="toggle-wrapper">
          <span style="font-size: 0.9rem; font-weight: 500;">Uppercase (A-Z)</span>
          <div class="switch">
            <input type="checkbox" id="pass-upper" checked>
            <span class="slider"></span>
          </div>
        </label>

        <label class="toggle-wrapper">
          <span style="font-size: 0.9rem; font-weight: 500;">Lowercase (a-z)</span>
          <div class="switch">
            <input type="checkbox" id="pass-lower" checked>
            <span class="slider"></span>
          </div>
        </label>

        <label class="toggle-wrapper">
          <span style="font-size: 0.9rem; font-weight: 500;">Numbers (0-9)</span>
          <div class="switch">
            <input type="checkbox" id="pass-numbers" checked>
            <span class="slider"></span>
          </div>
        </label>

        <label class="toggle-wrapper">
          <span style="font-size: 0.9rem; font-weight: 500;">Symbols (!@#$%^&*)</span>
          <div class="switch">
            <input type="checkbox" id="pass-symbols" checked>
            <span class="slider"></span>
          </div>
        </label>

        <label class="toggle-wrapper" style="grid-column: 1 / -1;">
          <span style="font-size: 0.9rem; font-weight: 500;">Exclude Ambiguous (O, 0, l, 1, I)</span>
          <div class="switch">
            <input type="checkbox" id="pass-no-ambiguous">
            <span class="slider"></span>
          </div>
        </label>
      </div>
    </div>
  `;

  const outputEl = container.querySelector('#pass-output');
  const lengthInput = container.querySelector('#pass-length');
  const lengthVal = container.querySelector('#pass-length-val');
  const upperCb = container.querySelector('#pass-upper');
  const lowerCb = container.querySelector('#pass-lower');
  const numbersCb = container.querySelector('#pass-numbers');
  const symbolsCb = container.querySelector('#pass-symbols');
  const noAmbiguousCb = container.querySelector('#pass-no-ambiguous');
  const strengthBar = container.querySelector('#pass-strength-bar');
  const strengthText = container.querySelector('#pass-strength-text');
  const entropyText = container.querySelector('#pass-entropy-text');
  const copyBtn = container.querySelector('#pass-copy-btn');
  const regenBtn = container.querySelector('#pass-regen-btn');

  const CHARS = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
  };

  const AMBIGUOUS = /[O0l1I]/g;

  function generate() {
    const length = parseInt(lengthInput.value, 10);
    lengthVal.textContent = length;

    let charPool = '';
    let requiredChars = [];

    let upperPool = CHARS.upper;
    let lowerPool = CHARS.lower;
    let numPool = CHARS.numbers;
    let symPool = CHARS.symbols;

    if (noAmbiguousCb.checked) {
      upperPool = upperPool.replace(AMBIGUOUS, '');
      lowerPool = lowerPool.replace(AMBIGUOUS, '');
      numPool = numPool.replace(AMBIGUOUS, '');
    }

    if (upperCb.checked) {
      charPool += upperPool;
      requiredChars.push(getRandomChar(upperPool));
    }
    if (lowerCb.checked) {
      charPool += lowerPool;
      requiredChars.push(getRandomChar(lowerPool));
    }
    if (numbersCb.checked) {
      charPool += numPool;
      requiredChars.push(getRandomChar(numPool));
    }
    if (symbolsCb.checked) {
      charPool += symPool;
      requiredChars.push(getRandomChar(symPool));
    }

    if (!charPool) {
      outputEl.textContent = 'Select at least one character type';
      outputEl.style.color = 'var(--accent-red)';
      strengthBar.style.width = '0%';
      strengthText.textContent = 'None';
      strengthText.style.color = 'var(--text-muted)';
      entropyText.textContent = '0 bits';
      return;
    }

    outputEl.style.color = 'var(--accent-cyan)';

    // Secure cryptographically strong random values
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    let result = [...requiredChars];
    for (let i = result.length; i < length; i++) {
      result.push(charPool[array[i] % charPool.length]);
    }

    // Shuffle result
    for (let i = result.length - 1; i > 0; i--) {
      const j = array[i] % (i + 1);
      [result[i], result[j]] = [result[j], result[i]];
    }

    const password = result.join('');
    outputEl.textContent = password;
    evaluateStrength(password, charPool.length);
  }

  function getRandomChar(pool) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return pool[arr[0] % pool.length];
  }

  function evaluateStrength(pass, poolSize) {
    const len = pass.length;
    const entropy = Math.round(len * Math.log2(poolSize || 1));
    entropyText.textContent = `~${entropy} bits entropy`;

    if (entropy < 35 || len < 8) {
      strengthBar.style.width = '25%';
      strengthBar.style.backgroundColor = 'var(--accent-red)';
      strengthText.textContent = 'Weak';
      strengthText.style.color = 'var(--accent-red)';
    } else if (entropy < 55) {
      strengthBar.style.width = '50%';
      strengthBar.style.backgroundColor = 'var(--accent-amber)';
      strengthText.textContent = 'Moderate';
      strengthText.style.color = 'var(--accent-amber)';
    } else if (entropy < 80) {
      strengthBar.style.width = '75%';
      strengthBar.style.backgroundColor = 'var(--accent-blue)';
      strengthText.textContent = 'Strong';
      strengthText.style.color = 'var(--accent-blue)';
    } else {
      strengthBar.style.width = '100%';
      strengthBar.style.backgroundColor = 'var(--accent-green)';
      strengthText.textContent = 'Very Strong / Secure';
      strengthText.style.color = 'var(--accent-green)';
    }
  }

  // Events
  [lengthInput, upperCb, lowerCb, numbersCb, symbolsCb, noAmbiguousCb].forEach(el => {
    el.addEventListener('input', generate);
    el.addEventListener('change', generate);
  });

  regenBtn.addEventListener('click', generate);

  copyBtn.addEventListener('click', () => {
    const pass = outputEl.textContent;
    if (!pass || pass.includes('Select at least')) return;
    navigator.clipboard.writeText(pass).then(() => {
      Toast.success('Password copied to clipboard!');
    }).catch(() => {
      Toast.error('Could not copy to clipboard');
    });
  });

  // Initial generate
  generate();

  return generate;
}
