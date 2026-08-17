/**
 * DevKit — Tool: Timestamp Converter & Epoch Utility
 */
import { Toast } from '../toast.js';

export function renderTimestampConverter(container) {
  container.innerHTML = `
    <div class="tool-pane">
      <!-- Live Current Epoch Ticker -->
      <div style="background: var(--bg-surface-elevated); padding: 18px; border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
        <div>
          <div style="font-size: 0.8rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600;">Current Unix Epoch Time</div>
          <div id="ts-live-val" style="font-size: 1.6rem; font-weight: 800; font-family: var(--font-mono); color: var(--accent-cyan); margin-top: 4px;">Loading...</div>
        </div>
        <div style="display: flex; gap: 8px;">
          <button id="ts-copy-now-sec" class="btn btn-secondary btn-sm">Copy (Seconds)</button>
          <button id="ts-copy-now-ms" class="btn btn-primary btn-sm">Copy (Milliseconds)</button>
        </div>
      </div>

      <!-- Convert: Unix to Date -->
      <div style="background: var(--bg-glass-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 20px;">
        <h4 style="font-size: 1rem; margin-bottom: 12px; color: var(--accent-cyan); display: flex; align-items: center; gap: 8px;">
          <span>⏱</span> Timestamp → Human Readable Date
        </h4>
        <div style="display: flex; gap: 10px; margin-bottom: 14px;">
          <input type="text" id="ts-input-epoch" class="font-mono" placeholder="Enter Unix timestamp (e.g. 1700000000 or 1700000000000)">
          <button id="ts-btn-conv-epoch" class="btn btn-primary btn-sm">Convert</button>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px;" id="ts-results-epoch">
          <div class="result-box" style="font-size: 0.85rem;"><span id="ts-out-iso" style="color: var(--text-primary);">ISO 8601: -</span></div>
          <div class="result-box" style="font-size: 0.85rem;"><span id="ts-out-utc" style="color: var(--text-primary);">UTC: -</span></div>
          <div class="result-box" style="font-size: 0.85rem;"><span id="ts-out-local" style="color: var(--text-primary);">Local: -</span></div>
          <div class="result-box" style="font-size: 0.85rem;"><span id="ts-out-relative" style="color: var(--accent-green);">Relative: -</span></div>
        </div>
      </div>

      <!-- Convert: Date to Unix -->
      <div style="background: var(--bg-glass-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 20px;">
        <h4 style="font-size: 1rem; margin-bottom: 12px; color: var(--accent-purple); display: flex; align-items: center; gap: 8px;">
          <span>📅</span> Human Date → Unix Timestamp
        </h4>
        <div style="display: grid; grid-template-columns: 1fr auto; gap: 10px; margin-bottom: 14px;">
          <input type="datetime-local" id="ts-input-date" style="padding: 8px 12px;">
          <button id="ts-btn-conv-date" class="btn btn-purple btn-sm">Convert</button>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <div class="result-box" style="font-size: 0.85rem;">
            <span>Seconds: <strong id="ts-out-sec" style="color: var(--accent-cyan);">-</strong></span>
            <button class="btn btn-secondary btn-sm copy-ts-val-btn" data-target="ts-out-sec" style="padding: 2px 8px; font-size: 0.72rem;">Copy</button>
          </div>
          <div class="result-box" style="font-size: 0.85rem;">
            <span>Milliseconds: <strong id="ts-out-ms" style="color: var(--accent-purple);">-</strong></span>
            <button class="btn btn-secondary btn-sm copy-ts-val-btn" data-target="ts-out-ms" style="padding: 2px 8px; font-size: 0.72rem;">Copy</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const liveVal = container.querySelector('#ts-live-val');
  const copyNowSec = container.querySelector('#ts-copy-now-sec');
  const copyNowMs = container.querySelector('#ts-copy-now-ms');

  const inputEpoch = container.querySelector('#ts-input-epoch');
  const convEpochBtn = container.querySelector('#ts-btn-conv-epoch');
  const outIso = container.querySelector('#ts-out-iso');
  const outUtc = container.querySelector('#ts-out-utc');
  const outLocal = container.querySelector('#ts-out-local');
  const outRelative = container.querySelector('#ts-out-relative');

  const inputDate = container.querySelector('#ts-input-date');
  const convDateBtn = container.querySelector('#ts-btn-conv-date');
  const outSec = container.querySelector('#ts-out-sec');
  const outMs = container.querySelector('#ts-out-ms');

  // Relative Time Formatter
  function getRelativeTime(timestampMs) {
    const diffMs = timestampMs - Date.now();
    const diffSec = Math.round(diffMs / 1000);
    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

    if (Math.abs(diffSec) < 60) return rtf.format(diffSec, 'second');
    const diffMin = Math.round(diffSec / 60);
    if (Math.abs(diffMin) < 60) return rtf.format(diffMin, 'minute');
    const diffHours = Math.round(diffMin / 60);
    if (Math.abs(diffHours) < 24) return rtf.format(diffHours, 'hour');
    const diffDays = Math.round(diffHours / 24);
    if (Math.abs(diffDays) < 30) return rtf.format(diffDays, 'day');
    const diffMonths = Math.round(diffDays / 30);
    if (Math.abs(diffMonths) < 12) return rtf.format(diffMonths, 'month');
    const diffYears = Math.round(diffDays / 365);
    return rtf.format(diffYears, 'year');
  }

  function convertEpoch() {
    let raw = inputEpoch.value.trim();
    if (!raw) return;

    let num = Number(raw);
    if (isNaN(num)) {
      Toast.error('Invalid numeric timestamp');
      return;
    }

    // Auto-detect seconds vs milliseconds
    if (raw.length <= 11) {
      num = num * 1000;
    }

    const date = new Date(num);
    if (isNaN(date.getTime())) {
      Toast.error('Date out of valid range');
      return;
    }

    outIso.textContent = `ISO: ${date.toISOString()}`;
    outUtc.textContent = `UTC: ${date.toUTCString()}`;
    outLocal.textContent = `Local: ${date.toLocaleString()}`;
    outRelative.textContent = `Relative: ${getRelativeTime(num)}`;
  }

  function convertDate() {
    const raw = inputDate.value;
    if (!raw) return;

    const date = new Date(raw);
    if (isNaN(date.getTime())) {
      Toast.error('Invalid date selection');
      return;
    }

    const ms = date.getTime();
    const sec = Math.floor(ms / 1000);

    outSec.textContent = sec;
    outMs.textContent = ms;
  }

  // Live epoch updater
  let ticker = setInterval(() => {
    if (liveVal && liveVal.isConnected) {
      liveVal.textContent = Math.floor(Date.now() / 1000);
    }
  }, 1000);

  liveVal.textContent = Math.floor(Date.now() / 1000);

  copyNowSec.addEventListener('click', () => {
    const sec = Math.floor(Date.now() / 1000).toString();
    navigator.clipboard.writeText(sec).then(() => Toast.success(`Copied current epoch seconds (${sec})`));
  });

  copyNowMs.addEventListener('click', () => {
    const ms = Date.now().toString();
    navigator.clipboard.writeText(ms).then(() => Toast.success(`Copied current epoch ms (${ms})`));
  });

  convEpochBtn.addEventListener('click', convertEpoch);
  inputEpoch.addEventListener('input', convertEpoch);

  convDateBtn.addEventListener('click', convertDate);
  inputDate.addEventListener('change', convertDate);

  container.querySelectorAll('.copy-ts-val-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const val = container.querySelector(`#${targetId}`).textContent;
      if (val && val !== '-') {
        navigator.clipboard.writeText(val).then(() => Toast.success(`Copied ${val}`));
      }
    });
  });

  // Set default initial values
  inputEpoch.value = Math.floor(Date.now() / 1000);
  convertEpoch();

  // Set current datetime-local
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  inputDate.value = now.toISOString().slice(0, 16);
  convertDate();

  return () => {
    clearInterval(ticker);
  };
}
