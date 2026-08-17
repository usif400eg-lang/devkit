/**
 * DevKit — Tool: Color Converter & Palette Inspector
 */
import { Toast } from '../toast.js';

export function renderColorConverter(container) {
  container.innerHTML = `
    <div class="tool-pane">
      <!-- Color Preview Box & Native Picker -->
      <div style="display: flex; gap: 20px; align-items: center; background: var(--bg-surface-elevated); padding: 18px; border-radius: var(--radius-lg); border: 1px solid var(--border-subtle);">
        <div id="color-preview-box" style="width: 80px; height: 80px; border-radius: var(--radius-md); border: 2px solid var(--border-subtle); box-shadow: var(--shadow-md); transition: background-color 0.2s;"></div>
        
        <div style="display: flex; flex-direction: column; gap: 8px; flex-grow: 1;">
          <div style="display: flex; align-items: center; gap: 12px;">
            <input type="color" id="color-native-picker" value="#00f2fe" style="width: 48px; height: 40px; border: none; cursor: pointer; border-radius: var(--radius-sm); padding: 0; background: transparent;">
            <div>
              <div style="font-weight: 700; font-size: 1.1rem;" id="color-hex-title">#00F2FE</div>
              <div style="font-size: 0.8rem; color: var(--text-secondary);" id="color-contrast-badge">Contrast with black: 15.2:1 (AAA)</div>
            </div>
          </div>
        </div>

        <button id="color-random-btn" class="btn btn-secondary btn-sm">🎲 Random</button>
      </div>

      <!-- Color Format Inputs -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; margin-top: 6px;">
        <!-- HEX -->
        <div class="form-group">
          <label class="form-label">HEX</label>
          <div style="display: flex; gap: 6px;">
            <input type="text" id="color-hex-input" class="font-mono" value="#00f2fe">
            <button class="btn btn-secondary btn-sm copy-color-btn" data-target="color-hex-input">Copy</button>
          </div>
        </div>

        <!-- RGB -->
        <div class="form-group">
          <label class="form-label">RGB</label>
          <div style="display: flex; gap: 6px;">
            <input type="text" id="color-rgb-input" class="font-mono" value="rgb(0, 242, 254)">
            <button class="btn btn-secondary btn-sm copy-color-btn" data-target="color-rgb-input">Copy</button>
          </div>
        </div>

        <!-- HSL -->
        <div class="form-group">
          <label class="form-label">HSL</label>
          <div style="display: flex; gap: 6px;">
            <input type="text" id="color-hsl-input" class="font-mono" value="hsl(183, 100%, 50%)">
            <button class="btn btn-secondary btn-sm copy-color-btn" data-target="color-hsl-input">Copy</button>
          </div>
        </div>

        <!-- CMYK -->
        <div class="form-group">
          <label class="form-label">CMYK</label>
          <div style="display: flex; gap: 6px;">
            <input type="text" id="color-cmyk-input" class="font-mono" value="cmyk(100%, 5%, 0%, 0%)">
            <button class="btn btn-secondary btn-sm copy-color-btn" data-target="color-cmyk-input">Copy</button>
          </div>
        </div>
      </div>

      <!-- Color Palette / Shades & Tints -->
      <div class="form-group" style="margin-top: 8px;">
        <label class="form-label">Shades & Tints Palette</label>
        <div id="color-palette-shades" style="display: grid; grid-template-columns: repeat(10, 1fr); height: 44px; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-subtle);"></div>
      </div>
    </div>
  `;

  const previewBox = container.querySelector('#color-preview-box');
  const nativePicker = container.querySelector('#color-native-picker');
  const hexTitle = container.querySelector('#color-hex-title');
  const contrastBadge = container.querySelector('#color-contrast-badge');
  const randomBtn = container.querySelector('#color-random-btn');

  const hexInput = container.querySelector('#color-hex-input');
  const rgbInput = container.querySelector('#color-rgb-input');
  const hslInput = container.querySelector('#color-hsl-input');
  const cmykInput = container.querySelector('#color-cmyk-input');
  const shadesContainer = container.querySelector('#color-palette-shades');

  // Math & Conversion Helpers
  function hexToRgb(hex) {
    hex = hex.replace(/^#/, '');
    if (hex.length === 3) {
      hex = hex.split('').map(c => c + c).join('');
    }
    const num = parseInt(hex, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(x => {
      const hex = Math.max(0, Math.min(255, Math.round(x))).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('');
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
      h = s = 0; // achromatic
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  }

  function rgbToCmyk(r, g, b) {
    const c = 1 - (r / 255);
    const m = 1 - (g / 255);
    const y = 1 - (b / 255);
    const k = Math.min(c, Math.min(m, y));

    if (k === 1) {
      return { c: 0, m: 0, y: 0, k: 100 };
    }

    return {
      c: Math.round(((c - k) / (1 - k)) * 100),
      m: Math.round(((m - k) / (1 - k)) * 100),
      y: Math.round(((y - k) / (1 - k)) * 100),
      k: Math.round(k * 100)
    };
  }

  function getLuminance(r, g, b) {
    const a = [r, g, b].map(v => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  }

  function getContrast(rgb1, rgb2) {
    const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
    const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return (brightest + 0.05) / (darkest + 0.05);
  }

  function updateAllFromRgb(r, g, b) {
    const hex = rgbToHex(r, g, b);
    const hsl = rgbToHsl(r, g, b);
    const cmyk = rgbToCmyk(r, g, b);

    previewBox.style.backgroundColor = hex;
    nativePicker.value = hex;
    hexTitle.textContent = hex.toUpperCase();

    hexInput.value = hex.toUpperCase();
    rgbInput.value = `rgb(${r}, ${g}, ${b})`;
    hslInput.value = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
    cmykInput.value = `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`;

    // Contrast calculation
    const contrastBlack = getContrast({ r, g, b }, { r: 0, g: 0, b: 0 }).toFixed(1);
    const contrastWhite = getContrast({ r, g, b }, { r: 255, g: 255, b: 255 }).toFixed(1);
    const bestOnBlack = contrastBlack >= 4.5 ? 'AAA' : (contrastBlack >= 3 ? 'AA' : 'Fail');
    contrastBadge.textContent = `Contrast: ${contrastBlack}:1 on black (${bestOnBlack}) | ${contrastWhite}:1 on white`;

    // Generate shades & tints
    shadesContainer.innerHTML = '';
    for (let i = 1; i <= 10; i++) {
      const factor = i / 10;
      let shadeR, shadeG, shadeB;
      if (factor <= 0.5) {
        // Darken / shades
        const scale = factor * 2;
        shadeR = Math.round(r * scale);
        shadeG = Math.round(g * scale);
        shadeB = Math.round(b * scale);
      } else {
        // Lighten / tints
        const scale = (factor - 0.5) * 2;
        shadeR = Math.round(r + (255 - r) * scale);
        shadeG = Math.round(g + (255 - g) * scale);
        shadeB = Math.round(b + (255 - b) * scale);
      }

      const swatchHex = rgbToHex(shadeR, shadeG, shadeB);
      const swatch = document.createElement('div');
      swatch.style.backgroundColor = swatchHex;
      swatch.style.cursor = 'pointer';
      swatch.title = swatchHex;
      swatch.addEventListener('click', () => {
        updateAllFromRgb(shadeR, shadeG, shadeB);
        Toast.info(`Selected shade ${swatchHex}`);
      });
      shadesContainer.appendChild(swatch);
    }
  }

  nativePicker.addEventListener('input', (e) => {
    const rgb = hexToRgb(e.target.value);
    updateAllFromRgb(rgb.r, rgb.g, rgb.b);
  });

  hexInput.addEventListener('input', (e) => {
    let val = e.target.value.trim();
    if (!val.startsWith('#')) val = '#' + val;
    if (/^#[0-9A-Fa-f]{6}$/.test(val) || /^#[0-9A-Fa-f]{3}$/.test(val)) {
      const rgb = hexToRgb(val);
      updateAllFromRgb(rgb.r, rgb.g, rgb.b);
    }
  });

  randomBtn.addEventListener('click', () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    updateAllFromRgb(r, g, b);
  });

  container.querySelectorAll('.copy-color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const val = container.querySelector(`#${targetId}`).value;
      navigator.clipboard.writeText(val).then(() => {
        Toast.success(`Copied ${val}`);
      });
    });
  });

  // Initial
  updateAllFromRgb(0, 242, 254);

  return () => updateAllFromRgb(0, 242, 254);
}
