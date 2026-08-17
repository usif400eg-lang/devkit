/**
 * DevKit — Tool: Developer Calculator & Base Converter
 */
import { Toast } from '../toast.js';

export function renderDeveloperCalculator(container) {
  container.innerHTML = `
    <div class="tool-pane">
      <!-- Base Converter Synchronized Grid -->
      <div style="background: var(--bg-surface-elevated); padding: 18px; border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); display: flex; flex-direction: column; gap: 12px;">
        <h4 style="font-size: 0.95rem; color: var(--accent-cyan); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700;">
          🔢 Multi-Base Synchronizer (32-bit Integer)
        </h4>

        <!-- Decimal -->
        <div class="form-group">
          <div class="form-label">
            <span style="color: var(--text-primary);">Decimal (Base 10)</span>
            <button class="btn btn-secondary btn-sm copy-base-btn" data-target="calc-dec" style="padding: 2px 8px; font-size: 0.72rem;">Copy</button>
          </div>
          <input type="text" id="calc-dec" class="font-mono" value="255" placeholder="e.g. 255">
        </div>

        <!-- Hexadecimal -->
        <div class="form-group">
          <div class="form-label">
            <span style="color: var(--accent-cyan);">Hexadecimal (Base 16)</span>
            <button class="btn btn-secondary btn-sm copy-base-btn" data-target="calc-hex" style="padding: 2px 8px; font-size: 0.72rem;">Copy</button>
          </div>
          <input type="text" id="calc-hex" class="font-mono" value="0xFF" placeholder="e.g. FF">
        </div>

        <!-- Binary -->
        <div class="form-group">
          <div class="form-label">
            <span style="color: var(--accent-green);">Binary (Base 2)</span>
            <button class="btn btn-secondary btn-sm copy-base-btn" data-target="calc-bin" style="padding: 2px 8px; font-size: 0.72rem;">Copy</button>
          </div>
          <input type="text" id="calc-bin" class="font-mono" value="1111 1111" placeholder="e.g. 11111111">
        </div>

        <!-- Octal -->
        <div class="form-group">
          <div class="form-label">
            <span style="color: var(--accent-purple);">Octal (Base 8)</span>
            <button class="btn btn-secondary btn-sm copy-base-btn" data-target="calc-oct" style="padding: 2px 8px; font-size: 0.72rem;">Copy</button>
          </div>
          <input type="text" id="calc-oct" class="font-mono" value="377" placeholder="e.g. 377">
        </div>
      </div>

      <!-- Expression Evaluator & Bitwise Tools -->
      <div style="background: var(--bg-glass-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 18px; display: flex; flex-direction: column; gap: 12px;">
        <h4 style="font-size: 0.95rem; color: var(--accent-purple); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700;">
          ⚡ Expression & Bitwise Evaluator
        </h4>
        
        <div style="display: flex; gap: 8px;">
          <input type="text" id="calc-expr" class="font-mono" placeholder="e.g. (256 >> 2) + 0x1A * (15 % 4)" value="(128 >> 2) | 0x0F" style="font-size: 1rem;">
          <button id="calc-eval-btn" class="btn btn-primary btn-sm" style="padding: 0 18px;">= Calculate</button>
        </div>

        <!-- Quick Operator Buttons -->
        <div style="display: flex; flex-wrap: wrap; gap: 6px;">
          <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" & ">AND (&)</button>
          <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" | ">OR (|)</button>
          <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" ^ ">XOR (^)</button>
          <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" ~">NOT (~)</button>
          <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" << ">L-Shift (&lt;&lt;)</button>
          <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" >> ">R-Shift (&gt;&gt;)</button>
          <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" % ">MOD (%)</button>
        </div>

        <div class="result-box highlight" style="font-size: 1.1rem; margin-top: 4px;">
          <span>Result: <strong id="calc-result-val" style="color: var(--accent-cyan);">47</strong></span>
          <button id="calc-copy-res" class="btn btn-secondary btn-sm" style="padding: 2px 8px; font-size: 0.75rem;">📋 Copy</button>
        </div>
      </div>
    </div>
  `;

  const decInput = container.querySelector('#calc-dec');
  const hexInput = container.querySelector('#calc-hex');
  const binInput = container.querySelector('#calc-bin');
  const octInput = container.querySelector('#calc-oct');

  const exprInput = container.querySelector('#calc-expr');
  const evalBtn = container.querySelector('#calc-eval-btn');
  const resultVal = container.querySelector('#calc-result-val');
  const copyResBtn = container.querySelector('#calc-copy-res');

  function formatBinary(binStr) {
    // Group in chunks of 4 for readability
    const clean = binStr.replace(/\s+/g, '');
    return clean.replace(/(\d{4})(?=\d)/g, '$1 ');
  }

  function updateBasesFromInt(num) {
    if (isNaN(num)) return;
    num = num | 0; // 32-bit int

    decInput.value = num.toString(10);
    hexInput.value = '0x' + (num >>> 0).toString(16).toUpperCase();
    binInput.value = formatBinary((num >>> 0).toString(2).padStart(8, '0'));
    octInput.value = (num >>> 0).toString(8);
  }

  decInput.addEventListener('input', () => {
    let raw = decInput.value.trim();
    if (!raw) return;
    const num = parseInt(raw, 10);
    if (!isNaN(num)) {
      hexInput.value = '0x' + (num >>> 0).toString(16).toUpperCase();
      binInput.value = formatBinary((num >>> 0).toString(2).padStart(8, '0'));
      octInput.value = (num >>> 0).toString(8);
    }
  });

  hexInput.addEventListener('input', () => {
    let raw = hexInput.value.trim().replace(/^0x/i, '');
    if (!raw) return;
    const num = parseInt(raw, 16);
    if (!isNaN(num)) {
      decInput.value = num.toString(10);
      binInput.value = formatBinary((num >>> 0).toString(2).padStart(8, '0'));
      octInput.value = (num >>> 0).toString(8);
    }
  });

  binInput.addEventListener('input', () => {
    let raw = binInput.value.replace(/\s+/g, '');
    if (!raw) return;
    const num = parseInt(raw, 2);
    if (!isNaN(num)) {
      decInput.value = num.toString(10);
      hexInput.value = '0x' + (num >>> 0).toString(16).toUpperCase();
      octInput.value = (num >>> 0).toString(8);
    }
  });

  octInput.addEventListener('input', () => {
    let raw = octInput.value.trim();
    if (!raw) return;
    const num = parseInt(raw, 8);
    if (!isNaN(num)) {
      decInput.value = num.toString(10);
      hexInput.value = '0x' + (num >>> 0).toString(16).toUpperCase();
      binInput.value = formatBinary((num >>> 0).toString(2).padStart(8, '0'));
    }
  });

  // Evaluate Expression Safely
  function evaluateExpression() {
    const expr = exprInput.value.trim();
    if (!expr) return;

    // Disallow dangerous keywords
    if (/[a-zA-Z_$]/.test(expr.replace(/0x[0-9a-fA-F]+/g, '').replace(/Math\.[a-z]+/g, ''))) {
      resultVal.textContent = 'Invalid expression';
      resultVal.style.color = 'var(--accent-red)';
      return;
    }

    try {
      // Safe math evaluation with Function
      const res = Function(`"use strict"; return (${expr});`)();
      resultVal.textContent = res;
      resultVal.style.color = 'var(--accent-cyan)';
      if (typeof res === 'number' && Number.isFinite(res)) {
        updateBasesFromInt(Math.floor(res));
      }
    } catch (err) {
      resultVal.textContent = 'Syntax Error';
      resultVal.style.color = 'var(--accent-red)';
    }
  }

  evalBtn.addEventListener('click', evaluateExpression);
  exprInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      evaluateExpression();
    }
  });

  container.querySelectorAll('.calc-op-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      exprInput.value += btn.getAttribute('data-op');
      exprInput.focus();
    });
  });

  copyResBtn.addEventListener('click', () => {
    const val = resultVal.textContent;
    if (!val || val.includes('Error')) return;
    navigator.clipboard.writeText(val).then(() => {
      Toast.success(`Copied result (${val})`);
    });
  });

  container.querySelectorAll('.copy-base-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const val = container.querySelector(`#${targetId}`).value;
      navigator.clipboard.writeText(val).then(() => {
        Toast.success(`Copied ${val}`);
      });
    });
  });

  // Initial calculation
  evaluateExpression();

  return evaluateExpression;
}
