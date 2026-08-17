/**
 * DevKit — Tool: Lorem Ipsum Generator
 */
import { Toast } from '../toast.js';

export function renderLoremGenerator(container) {
  container.innerHTML = `
    <div class="tool-pane">
      <!-- Options Bar -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; align-items: center;">
        <div class="form-group">
          <label class="form-label">Generate By</label>
          <select id="lorem-type">
            <option value="paragraphs" selected>Paragraphs</option>
            <option value="sentences">Sentences</option>
            <option value="words">Words</option>
            <option value="lists">HTML List Items</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">
            <span>Count: <strong id="lorem-count-val" style="color: var(--accent-cyan);">3</strong></span>
          </label>
          <input type="range" id="lorem-count" class="range-slider" min="1" max="25" value="3">
        </div>

        <label class="toggle-wrapper" style="margin-top: 18px;">
          <span style="font-size: 0.85rem; font-weight: 500;">Start with "Lorem ipsum..."</span>
          <div class="switch">
            <input type="checkbox" id="lorem-start-standard" checked>
            <span class="slider"></span>
          </div>
        </label>

        <label class="toggle-wrapper" style="margin-top: 18px;">
          <span style="font-size: 0.85rem; font-weight: 500;">Wrap in &lt;p&gt; tags</span>
          <div class="switch">
            <input type="checkbox" id="lorem-wrap-html">
            <span class="slider"></span>
          </div>
        </label>
      </div>

      <!-- Action Row -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
        <button id="lorem-gen-btn" class="btn btn-primary btn-sm">🔄 Generate Placeholder Text</button>
        <button id="lorem-copy-btn" class="btn btn-secondary btn-sm">📋 Copy Text</button>
      </div>

      <!-- Output Area -->
      <div class="form-group">
        <div class="form-label">
          <span>Generated Text</span>
          <span id="lorem-stats" class="form-hint">3 paragraphs</span>
        </div>
        <textarea id="lorem-output" class="code-area" readonly style="min-height: 240px; font-family: var(--font-sans); font-size: 0.95rem; line-height: 1.7;"></textarea>
      </div>
    </div>
  `;

  const typeSelect = container.querySelector('#lorem-type');
  const countSlider = container.querySelector('#lorem-count');
  const countVal = container.querySelector('#lorem-count-val');
  const startStandardCb = container.querySelector('#lorem-start-standard');
  const wrapHtmlCb = container.querySelector('#lorem-wrap-html');
  const genBtn = container.querySelector('#lorem-gen-btn');
  const copyBtn = container.querySelector('#lorem-copy-btn');
  const outputEl = container.querySelector('#lorem-output');
  const statsEl = container.querySelector('#lorem-stats');

  const VOCAB = [
    'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
    'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
    'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
    'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
    'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
    'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
    'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
    'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum', 'architecto', 'beatae',
    'vitae', 'dicta', 'explicabo', 'nemo', 'ipsam', 'voluptatem', 'quia', 'voluptas',
    'aspernatur', 'aut', 'odit', 'fugit', 'magni', 'dolores', 'eos', 'ratione',
    'sequi', 'nesciunt', 'neque', 'porro', 'quisquam', 'nihil', 'molestiae'
  ];

  function getRandomWord() {
    return VOCAB[Math.floor(Math.random() * VOCAB.length)];
  }

  function generateSentence() {
    const len = Math.floor(Math.random() * 10) + 8;
    const words = [];
    for (let i = 0; i < len; i++) {
      words.push(getRandomWord());
    }
    const sentence = words.join(' ');
    return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
  }

  function generateParagraph() {
    const sentenceCount = Math.floor(Math.random() * 4) + 4;
    const sentences = [];
    for (let i = 0; i < sentenceCount; i++) {
      sentences.push(generateSentence());
    }
    return sentences.join(' ');
  }

  function generate() {
    const type = typeSelect.value;
    const count = parseInt(countSlider.value, 10);
    countVal.textContent = count;

    let result = '';

    if (type === 'paragraphs') {
      const paragraphs = [];
      for (let i = 0; i < count; i++) {
        let p = generateParagraph();
        if (i === 0 && startStandardCb.checked) {
          p = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ' + p;
        }
        if (wrapHtmlCb.checked) {
          p = `<p>${p}</p>`;
        }
        paragraphs.push(p);
      }
      result = paragraphs.join(wrapHtmlCb.checked ? '\n\n' : '\n\n');
      statsEl.textContent = `${count} paragraph${count > 1 ? 's' : ''}`;
    } else if (type === 'sentences') {
      const sentences = [];
      for (let i = 0; i < count; i++) {
        let s = generateSentence();
        if (i === 0 && startStandardCb.checked) {
          s = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
        }
        sentences.push(s);
      }
      result = sentences.join(' ');
      statsEl.textContent = `${count} sentence${count > 1 ? 's' : ''}`;
    } else if (type === 'words') {
      const words = [];
      if (startStandardCb.checked) {
        words.push(...['lorem', 'ipsum', 'dolor', 'sit', 'amet']);
      }
      while (words.length < count) {
        words.push(getRandomWord());
      }
      result = words.slice(0, count).join(' ');
      statsEl.textContent = `${count} words`;
    } else if (type === 'lists') {
      const items = [];
      for (let i = 0; i < count; i++) {
        items.push(`  <li>${generateSentence()}</li>`);
      }
      result = `<ul>\n${items.join('\n')}\n</ul>`;
      statsEl.textContent = `${count} list items`;
    }

    outputEl.value = result;
  }

  [typeSelect, countSlider, startStandardCb, wrapHtmlCb].forEach(el => {
    el.addEventListener('input', generate);
    el.addEventListener('change', generate);
  });

  genBtn.addEventListener('click', generate);

  copyBtn.addEventListener('click', () => {
    if (!outputEl.value) return;
    navigator.clipboard.writeText(outputEl.value).then(() => {
      Toast.success('Lorem ipsum copied to clipboard!');
    });
  });

  // Initial generate
  generate();

  return generate;
}
