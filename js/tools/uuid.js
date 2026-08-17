/**
 * DevKit — Tool: UUID Generator
 */
import { Toast } from '../toast.js';

export function renderUuidGenerator(container) {
  container.innerHTML = `
    <div class="tool-pane">
      <!-- Options Bar -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; align-items: center;">
        <div class="form-group">
          <label class="form-label">Quantity (1 - 100)</label>
          <input type="number" id="uuid-count" min="1" max="100" value="5" style="padding: 8px 12px;">
        </div>

        <label class="toggle-wrapper" style="margin-top: 18px;">
          <span style="font-size: 0.85rem; font-weight: 500;">Uppercase</span>
          <div class="switch">
            <input type="checkbox" id="uuid-uppercase">
            <span class="slider"></span>
          </div>
        </label>

        <label class="toggle-wrapper" style="margin-top: 18px;">
          <span style="font-size: 0.85rem; font-weight: 500;">Remove Hyphens</span>
          <div class="switch">
            <input type="checkbox" id="uuid-no-hyphens">
            <span class="slider"></span>
          </div>
        </label>

        <label class="toggle-wrapper" style="margin-top: 18px;">
          <span style="font-size: 0.85rem; font-weight: 500;">Wrap in { }</span>
          <div class="switch">
            <input type="checkbox" id="uuid-braces">
            <span class="slider"></span>
          </div>
        </label>
      </div>

      <!-- Action Buttons -->
      <div style="display: flex; gap: 10px; justify-content: space-between; align-items: center; margin-top: 4px;">
        <button id="uuid-gen-btn" class="btn btn-primary btn-sm">🔄 Generate New UUIDs</button>
        <button id="uuid-copy-all-btn" class="btn btn-secondary btn-sm">📋 Copy All</button>
      </div>

      <!-- Results List -->
      <div class="form-group">
        <label class="form-label">
          <span>Generated UUIDs (v4)</span>
          <span class="form-hint" id="uuid-stats">5 generated</span>
        </label>
        <div id="uuid-list" style="display: flex; flex-direction: column; gap: 8px; max-height: 320px; overflow-y: auto; padding-right: 4px;"></div>
      </div>
    </div>
  `;

  const countInput = container.querySelector('#uuid-count');
  const upperCb = container.querySelector('#uuid-uppercase');
  const noHyphensCb = container.querySelector('#uuid-no-hyphens');
  const bracesCb = container.querySelector('#uuid-braces');
  const genBtn = container.querySelector('#uuid-gen-btn');
  const copyAllBtn = container.querySelector('#uuid-copy-all-btn');
  const listEl = container.querySelector('#uuid-list');
  const statsEl = container.querySelector('#uuid-stats');

  function generateUuidV4() {
    if (typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    // Fallback for older browsers
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  function formatUuid(raw) {
    let u = raw;
    if (noHyphensCb.checked) {
      u = u.replace(/-/g, '');
    }
    if (upperCb.checked) {
      u = u.toUpperCase();
    } else {
      u = u.toLowerCase();
    }
    if (bracesCb.checked) {
      u = `{${u}}`;
    }
    return u;
  }

  function generateList() {
    let count = parseInt(countInput.value, 10);
    if (isNaN(count) || count < 1) count = 1;
    if (count > 100) count = 100;
    countInput.value = count;

    listEl.innerHTML = '';
    const uuids = [];

    for (let i = 0; i < count; i++) {
      const raw = generateUuidV4();
      const formatted = formatUuid(raw);
      uuids.push(formatted);

      const item = document.createElement('div');
      item.className = 'result-box';
      item.style.padding = '10px 14px';
      item.style.fontSize = '0.9rem';

      item.innerHTML = `
        <span class="uuid-text" style="color: var(--accent-cyan);">${formatted}</span>
        <button class="btn btn-secondary btn-sm copy-single-btn" style="padding: 4px 8px; font-size: 0.75rem;">Copy</button>
      `;

      item.querySelector('.copy-single-btn').addEventListener('click', () => {
        navigator.clipboard.writeText(formatted).then(() => {
          Toast.success('UUID copied!');
        });
      });

      listEl.appendChild(item);
    }

    statsEl.textContent = `${count} UUID${count > 1 ? 's' : ''} generated`;
  }

  genBtn.addEventListener('click', generateList);
  [countInput, upperCb, noHyphensCb, bracesCb].forEach(el => {
    el.addEventListener('input', generateList);
    el.addEventListener('change', generateList);
  });

  copyAllBtn.addEventListener('click', () => {
    const allTexts = Array.from(listEl.querySelectorAll('.uuid-text')).map(el => el.textContent).join('\n');
    if (!allTexts) return;
    navigator.clipboard.writeText(allTexts).then(() => {
      Toast.success('All UUIDs copied to clipboard!');
    });
  });

  generateList();

  return generateList;
}
