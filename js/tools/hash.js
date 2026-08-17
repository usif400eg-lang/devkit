/**
 * DevKit — Tool: Hash Generator (SHA-1, SHA-256, SHA-384, SHA-512, MD5)
 */
import { Toast } from '../toast.js';

export function renderHashGenerator(container) {
  container.innerHTML = `
    <div class="tool-pane">
      <div class="form-group">
        <label class="form-label">
          <span>Input Text or File</span>
          <label style="display: flex; align-items: center; gap: 6px; font-size: 0.8rem; color: var(--text-secondary); cursor: pointer;">
            <input type="checkbox" id="hash-uppercase"> Uppercase Hashes
          </label>
        </label>
        <textarea id="hash-input" class="code-area" placeholder="Type or paste text to compute hashes instantly..." style="min-height: 90px;"></textarea>
      </div>

      <!-- File input for hashing -->
      <div style="display: flex; align-items: center; gap: 12px; padding: 8px 14px; background: var(--bg-surface-elevated); border: 1px dashed var(--border-subtle); border-radius: var(--radius-md);">
        <span style="font-size: 0.85rem; color: var(--text-secondary);">Hash a File:</span>
        <input type="file" id="hash-file-input" style="padding: 4px; font-size: 0.8rem; border: none; background: transparent; width: auto;">
      </div>

      <!-- Results Grid -->
      <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 6px;">
        <!-- MD5 -->
        <div class="form-group">
          <div class="form-label">
            <span style="color: var(--accent-cyan);">MD5</span>
            <button class="btn btn-secondary btn-sm copy-hash-btn" data-target="hash-md5" style="padding: 2px 8px; font-size: 0.72rem;">Copy</button>
          </div>
          <div class="result-box" style="padding: 8px 12px; font-size: 0.85rem;">
            <span id="hash-md5" class="hash-val" style="color: var(--text-primary);">...</span>
          </div>
        </div>

        <!-- SHA-1 -->
        <div class="form-group">
          <div class="form-label">
            <span style="color: var(--accent-cyan);">SHA-1</span>
            <button class="btn btn-secondary btn-sm copy-hash-btn" data-target="hash-sha1" style="padding: 2px 8px; font-size: 0.72rem;">Copy</button>
          </div>
          <div class="result-box" style="padding: 8px 12px; font-size: 0.85rem;">
            <span id="hash-sha1" class="hash-val" style="color: var(--text-primary);">...</span>
          </div>
        </div>

        <!-- SHA-256 -->
        <div class="form-group">
          <div class="form-label">
            <span style="color: var(--accent-green); font-weight: 700;">SHA-256 (Standard)</span>
            <button class="btn btn-primary btn-sm copy-hash-btn" data-target="hash-sha256" style="padding: 2px 8px; font-size: 0.72rem;">Copy</button>
          </div>
          <div class="result-box highlight" style="padding: 8px 12px; font-size: 0.85rem;">
            <span id="hash-sha256" class="hash-val" style="color: var(--accent-cyan);">...</span>
          </div>
        </div>

        <!-- SHA-384 -->
        <div class="form-group">
          <div class="form-label">
            <span style="color: var(--accent-purple);">SHA-384</span>
            <button class="btn btn-secondary btn-sm copy-hash-btn" data-target="hash-sha384" style="padding: 2px 8px; font-size: 0.72rem;">Copy</button>
          </div>
          <div class="result-box" style="padding: 8px 12px; font-size: 0.85rem;">
            <span id="hash-sha384" class="hash-val" style="color: var(--text-primary);">...</span>
          </div>
        </div>

        <!-- SHA-512 -->
        <div class="form-group">
          <div class="form-label">
            <span style="color: var(--accent-pink);">SHA-512</span>
            <button class="btn btn-secondary btn-sm copy-hash-btn" data-target="hash-sha512" style="padding: 2px 8px; font-size: 0.72rem;">Copy</button>
          </div>
          <div class="result-box" style="padding: 8px 12px; font-size: 0.85rem;">
            <span id="hash-sha512" class="hash-val" style="color: var(--text-primary);">...</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const inputEl = container.querySelector('#hash-input');
  const uppercaseCb = container.querySelector('#hash-uppercase');
  const fileInput = container.querySelector('#hash-file-input');

  const md5El = container.querySelector('#hash-md5');
  const sha1El = container.querySelector('#hash-sha1');
  const sha256El = container.querySelector('#hash-sha256');
  const sha384El = container.querySelector('#hash-sha384');
  const sha512El = container.querySelector('#hash-sha512');

  // Lightweight MD5 Implementation
  function md5(string) {
    function rotateLeft(lValue, iShiftBits) {
      return (lValue << iShiftBits) | (lValue >>> (32 - iShiftBits));
    }
    function addUnsigned(lX, lY) {
      const lX8 = (lX & 0x80000000);
      const lY8 = (lY & 0x80000000);
      const lX4 = (lX & 0x40000000);
      const lY4 = (lY & 0x40000000);
      const lResult = (lX & 0x3FFFFFFF) + (lY & 0x3FFFFFFF);
      if (lX4 & lY4) return (lResult ^ 0x80000000 ^ lX8 ^ lY8);
      if (lX4 | lY4) {
        if (lResult & 0x40000000) return (lResult ^ 0xC0000000 ^ lX8 ^ lY8);
        return (lResult ^ 0x40000000 ^ lX8 ^ lY8);
      }
      return (lResult ^ lX8 ^ lY8);
    }
    function F(x, y, z) { return (x & y) | ((~x) & z); }
    function G(x, y, z) { return (x & z) | (y & (~z)); }
    function H(x, y, z) { return (x ^ y ^ z); }
    function I(x, y, z) { return (y ^ (x | (~z))); }
    function FF(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(F(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function GG(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(G(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function HH(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(H(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function II(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(I(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function convertToWordArray(str) {
      let lWordCount;
      const lMessageLength = str.length;
      const lNumberOfWordsTempOne = lMessageLength + 8;
      const lNumberOfWordsTempTwo = (lNumberOfWordsTempOne - (lNumberOfWordsTempOne % 64)) / 64;
      const lNumberOfWords = (lNumberOfWordsTempTwo + 1) * 16;
      const lWordArray = Array(lNumberOfWords - 1);
      let lBytePosition = 0;
      let lByteCount = 0;
      while (lByteCount < lMessageLength) {
        lWordCount = (lByteCount - (lByteCount % 4)) / 4;
        lBytePosition = (lByteCount % 4) * 8;
        lWordArray[lWordCount] = (lWordArray[lWordCount] | (str.charCodeAt(lByteCount) << lBytePosition));
        lByteCount++;
      }
      lWordCount = (lByteCount - (lByteCount % 4)) / 4;
      lBytePosition = (lByteCount % 4) * 8;
      lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80 << lBytePosition);
      lWordArray[lNumberOfWords - 2] = lMessageLength << 3;
      lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
      return lWordArray;
    }
    function wordToHex(lValue) {
      let WordToHexValue = '', WordToHexValueTemp = '', lByte, lCount;
      for (lCount = 0; lCount <= 3; lCount++) {
        lByte = (lValue >>> (lCount * 8)) & 255;
        WordToHexValueTemp = '0' + lByte.toString(16);
        WordToHexValue = WordToHexValue + WordToHexValueTemp.substr(WordToHexValueTemp.length - 2, 2);
      }
      return WordToHexValue;
    }

    const utf8Str = unescape(encodeURIComponent(string));
    const x = convertToWordArray(utf8Str);
    let a = 0x67452301, b = 0xEFCDAB89, c = 0x98BADCFE, d = 0x10325476;
    const S11 = 7, S12 = 12, S13 = 17, S14 = 22;
    const S21 = 5, S22 = 9, S23 = 14, S24 = 20;
    const S31 = 4, S32 = 11, S33 = 16, S34 = 23;
    const S41 = 6, S42 = 10, S43 = 15, S44 = 21;

    for (let k = 0; k < x.length; k += 16) {
      const AA = a, BB = b, CC = c, DD = d;
      a = FF(a, b, c, d, x[k + 0], S11, 0xD76AA478);
      d = FF(d, a, b, c, x[k + 1], S12, 0xE8C7B756);
      c = FF(c, d, a, b, x[k + 2], S13, 0x242070DB);
      b = FF(b, c, d, a, x[k + 3], S14, 0xC1BDCEEE);
      a = FF(a, b, c, d, x[k + 4], S11, 0xF57C0FAF);
      d = FF(d, a, b, c, x[k + 5], S12, 0x4787C62A);
      c = FF(c, d, a, b, x[k + 6], S13, 0xA8304613);
      b = FF(b, c, d, a, x[k + 7], S14, 0xFD469501);
      a = FF(a, b, c, d, x[k + 8], S11, 0x698098D8);
      d = FF(d, a, b, c, x[k + 9], S12, 0x8B44F7AF);
      c = FF(c, d, a, b, x[k + 10], S13, 0xFFFF5BB1);
      b = FF(b, c, d, a, x[k + 11], S14, 0x895CD7BE);
      a = FF(a, b, c, d, x[k + 12], S11, 0x6B901122);
      d = FF(d, a, b, c, x[k + 13], S12, 0xFD987193);
      c = FF(c, d, a, b, x[k + 14], S13, 0xA679438E);
      b = FF(b, c, d, a, x[k + 15], S14, 0x49B40821);

      a = GG(a, b, c, d, x[k + 1], S21, 0xF61E2562);
      d = GG(d, a, b, c, x[k + 6], S22, 0xC040B340);
      c = GG(c, d, a, b, x[k + 11], S23, 0x265E5A51);
      b = GG(b, c, d, a, x[k + 0], S24, 0xE9B6C7AA);
      a = GG(a, b, c, d, x[k + 5], S21, 0xD62F105D);
      d = GG(d, a, b, c, x[k + 10], S22, 0x02441453);
      c = GG(c, d, a, b, x[k + 15], S23, 0xD8A1E681);
      b = GG(b, c, d, a, x[k + 4], S24, 0xE7D3FBC8);
      a = GG(a, b, c, d, x[k + 9], S21, 0x21E1CDE6);
      d = GG(d, a, b, c, x[k + 14], S22, 0xC33707D6);
      c = GG(c, d, a, b, x[k + 3], S23, 0xF4D50D87);
      b = GG(b, c, d, a, x[k + 8], S24, 0x455A14ED);
      a = GG(a, b, c, d, x[k + 13], S21, 0xA9E3E905);
      d = GG(d, a, b, c, x[k + 2], S22, 0xFCEFA3F8);
      c = GG(c, d, a, b, x[k + 7], S23, 0x676F02D9);
      b = GG(b, c, d, a, x[k + 12], S24, 0x8D2A4C8A);

      a = HH(a, b, c, d, x[k + 5], S31, 0xFFFA3942);
      d = HH(d, a, b, c, x[k + 8], S32, 0x8771F681);
      c = HH(c, d, a, b, x[k + 11], S33, 0x6D9D6122);
      b = HH(b, c, d, a, x[k + 14], S34, 0xFDE5380C);
      a = HH(a, b, c, d, x[k + 1], S31, 0xA4BEEA44);
      d = HH(d, a, b, c, x[k + 4], S32, 0x4BDECFA9);
      c = HH(c, d, a, b, x[k + 7], S33, 0xF6BB4B60);
      b = HH(b, c, d, a, x[k + 10], S34, 0xBEBFBC70);
      a = HH(a, b, c, d, x[k + 13], S31, 0x289B7EC6);
      d = HH(d, a, b, c, x[k + 0], S32, 0xEAA127FA);
      c = HH(c, d, a, b, x[k + 3], S33, 0xD4EF3085);
      b = HH(b, c, d, a, x[k + 6], S34, 0x04881D05);
      a = HH(a, b, c, d, x[k + 9], S31, 0xD9D4D039);
      d = HH(d, a, b, c, x[k + 12], S32, 0xE6DB99E5);
      c = HH(c, d, a, b, x[k + 15], S33, 0x1FA27CF8);
      b = HH(b, c, d, a, x[k + 2], S34, 0xC4AC5665);

      a = II(a, b, c, d, x[k + 0], S41, 0xF4292244);
      d = II(d, a, b, c, x[k + 7], S42, 0x432AFF97);
      c = II(c, d, a, b, x[k + 14], S43, 0xAB9423A7);
      b = II(b, c, d, a, x[k + 5], S44, 0xFC93A039);
      a = II(a, b, c, d, x[k + 12], S41, 0x655B59C3);
      d = II(d, a, b, c, x[k + 3], S42, 0x8F0CCC92);
      c = II(c, d, a, b, x[k + 10], S43, 0xFFEFF47D);
      b = II(b, c, d, a, x[k + 1], S44, 0x85845DD1);
      a = II(a, b, c, d, x[k + 8], S41, 0x6FA87E4F);
      d = II(d, a, b, c, x[k + 15], S42, 0xFE2CE6E0);
      c = II(c, d, a, b, x[k + 6], S43, 0xA3014314);
      b = II(b, c, d, a, x[k + 13], S44, 0x4E0811A1);
      a = II(a, b, c, d, x[k + 4], S41, 0xF7537E82);
      d = II(d, a, b, c, x[k + 11], S42, 0xBD3AF235);
      c = II(c, d, a, b, x[k + 2], S43, 0x2AD7D2BB);
      b = II(b, c, d, a, x[k + 9], S44, 0xEB86D391);

      a = addUnsigned(a, AA);
      b = addUnsigned(b, BB);
      c = addUnsigned(c, CC);
      d = addUnsigned(d, DD);
    }
    return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase();
  }

  async function computeWebCryptoHash(algorithm, buffer) {
    const hashBuffer = await crypto.subtle.digest(algorithm, buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async function calculateHashes(dataBuffer, rawString) {
    const isUpper = uppercaseCb.checked;
    const format = (hex) => isUpper ? hex.toUpperCase() : hex.toLowerCase();

    try {
      md5El.textContent = format(md5(rawString));
      sha1El.textContent = format(await computeWebCryptoHash('SHA-1', dataBuffer));
      sha256El.textContent = format(await computeWebCryptoHash('SHA-256', dataBuffer));
      sha384El.textContent = format(await computeWebCryptoHash('SHA-384', dataBuffer));
      sha512El.textContent = format(await computeWebCryptoHash('SHA-512', dataBuffer));
    } catch (e) {
      console.error(e);
    }
  }

  function handleTextInput() {
    const text = inputEl.value;
    const encoder = new TextEncoder();
    const buffer = encoder.encode(text);
    calculateHashes(buffer, text);
  }

  inputEl.addEventListener('input', handleTextInput);
  uppercaseCb.addEventListener('change', handleTextInput);

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const buffer = reader.result;
      const dec = new TextDecoder('utf-8');
      const text = dec.decode(buffer);
      inputEl.value = `[File: ${file.name} (${file.size} bytes)]`;
      calculateHashes(buffer, text);
      Toast.success(`Calculated hashes for ${file.name}`);
    };
    reader.readAsArrayBuffer(file);
  });

  // Copy buttons
  container.querySelectorAll('.copy-hash-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const text = container.querySelector(`#${targetId}`).textContent;
      if (!text || text === '...') return;
      navigator.clipboard.writeText(text).then(() => {
        Toast.success('Hash copied to clipboard!');
      });
    });
  });

  // Initial demo value
  inputEl.value = 'DevKit';
  handleTextInput();

  return handleTextInput;
}
