/**
 * DevKit — Tool: Text Utilities & Case Converters
 */
import { Toast } from '../toast.js';

export function renderTextTools(container) {
  container.innerHTML = `
    <div class="tool-pane">
      <!-- Live Statistics Header Bar -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; background: var(--bg-surface-elevated); padding: 14px; border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); text-align: center;">
        <div>
          <div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase;">Words</div>
          <div id="txt-stat-words" style="font-size: 1.25rem; font-weight: 700; color: var(--accent-cyan);">0</div>
        </div>
        <div>
          <div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase;">Characters</div>
          <div id="txt-stat-chars" style="font-size: 1.25rem; font-weight: 700; color: var(--text-primary);">0</div>
        </div>
        <div>
          <div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase;">Lines</div>
          <div id="txt-stat-lines" style="font-size: 1.25rem; font-weight: 700; color: var(--accent-purple);">0</div>
        </div>
        <div>
          <div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase;">Reading Time</div>
          <div id="txt-stat-time" style="font-size: 1.25rem; font-weight: 700; color: var(--accent-green);">0s</div>
        </div>
      </div>

      <!-- Action Buttons Grid -->
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="upper">UPPERCASE</button>
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="lower">lowercase</button>
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="title">Title Case</button>
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="camel">camelCase</button>
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="kebab">kebab-case</button>
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="snake">snake_case</button>
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="pascal">PascalCase</button>
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="reverse">Reverse</button>
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="dedup">Dedup Lines</button>
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="clean-spaces">Clean Spaces</button>
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="strip-empty">Strip Empty Lines</button>
        <button class="btn btn-secondary btn-sm txt-action-btn" data-action="slugify">Slugify</button>
      </div>

      <!-- Text Editor -->
      <div class="form-group">
        <div class="form-label">
          <span>Text Area</span>
          <div style="display: flex; gap: 8px;">
            <button id="txt-clear-btn" class="btn btn-secondary btn-sm" style="padding: 2px 8px; font-size: 0.75rem;">🧹 Clear</button>
            <button id="txt-copy-btn" class="btn btn-primary btn-sm" style="padding: 2px 8px; font-size: 0.75rem;">📋 Copy</button>
          </div>
        </div>
        <textarea id="txt-editor" class="code-area" placeholder="Type or paste your text here to transform or analyze..." style="min-height: 220px; font-family: var(--font-sans); font-size: 0.95rem;"></textarea>
      </div>
    </div>
  `;

  const editor = container.querySelector('#txt-editor');
  const statWords = container.querySelector('#txt-stat-words');
  const statChars = container.querySelector('#txt-stat-chars');
  const statLines = container.querySelector('#txt-stat-lines');
  const statTime = container.querySelector('#txt-stat-time');
  const clearBtn = container.querySelector('#txt-clear-btn');
  const copyBtn = container.querySelector('#txt-copy-btn');

  function updateStats() {
    const text = editor.value;
    const chars = text.length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const lines = text ? text.split('\n').length : 0;
    const readingTimeSec = Math.ceil((words / 200) * 60);

    statWords.textContent = words;
    statChars.textContent = chars;
    statLines.textContent = lines;
    statTime.textContent = readingTimeSec < 60 ? `${readingTimeSec}s` : `${Math.ceil(readingTimeSec / 60)}m`;
  }

  function transform(action) {
    const text = editor.value;
    if (!text) return;

    let result = text;
    switch (action) {
      case 'upper':
        result = text.toUpperCase();
        break;
      case 'lower':
        result = text.toLowerCase();
        break;
      case 'title':
        result = text.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
        break;
      case 'camel':
        result = text
          .toLowerCase()
          .replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase())
          .replace(/^[A-Z]/, c => c.toLowerCase());
        break;
      case 'kebab':
        result = text
          .toLowerCase()
          .replace(/[^a-zA-Z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');
        break;
      case 'snake':
        result = text
          .toLowerCase()
          .replace(/[^a-zA-Z0-9]+/g, '_')
          .replace(/^_+|_+$/g, '');
        break;
      case 'pascal':
        result = text
          .toLowerCase()
          .replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase())
          .replace(/^[a-z]/, c => c.toUpperCase());
        break;
      case 'reverse':
        result = text.split('').reverse().join('');
        break;
      case 'dedup': {
        const lines = text.split('\n');
        result = Array.from(new Set(lines)).join('\n');
        break;
      }
      case 'clean-spaces':
        result = text.replace(/[ \t]+/g, ' ').replace(/^\s+|\s+$/gm, '');
        break;
      case 'strip-empty':
        result = text.split('\n').filter(line => line.trim() !== '').join('\n');
        break;
      case 'slugify':
        result = text
          .toLowerCase()
          .trim()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/[\s_-]+/g, '-')
          .replace(/^-+|-+$/g, '');
        break;
    }

    editor.value = result;
    updateStats();
    Toast.success(`Applied ${action} transformation`);
  }

  container.querySelectorAll('.txt-action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      transform(btn.getAttribute('data-action'));
    });
  });

  editor.addEventListener('input', updateStats);

  clearBtn.addEventListener('click', () => {
    editor.value = '';
    updateStats();
    Toast.info('Text cleared');
  });

  copyBtn.addEventListener('click', () => {
    if (!editor.value) {
      Toast.warning('Nothing to copy');
      return;
    }
    navigator.clipboard.writeText(editor.value).then(() => {
      Toast.success('Text copied to clipboard!');
    });
  });

  // Initial Sample
  editor.value = 'DevKit is an all-in-one developer utility platform.\nIt features fast JSON formatting, cryptographic hashing, Base64 encoding, and more.';
  updateStats();

  return updateStats;
}
