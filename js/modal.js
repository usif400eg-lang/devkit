/**
 * DevKit — Modal Dialog Manager
 */

import { SoundFX } from './audio.js';

export class ModalManager {
  constructor() {
    this.backdrop = document.getElementById('tool-modal-backdrop');
    this.dialog = document.getElementById('tool-modal-dialog');
    this.titleEl = document.getElementById('modal-tool-title');
    this.descEl = document.getElementById('modal-tool-desc');
    this.iconEl = document.getElementById('modal-tool-icon');
    this.bodyEl = document.getElementById('modal-tool-body');
    this.closeBtn = document.getElementById('modal-close-btn');

    this.activeTool = null;
    this.onExecuteCallback = null;

    this.initEvents();
  }

  initEvents() {
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    if (this.backdrop) {
      this.backdrop.addEventListener('click', (e) => {
        if (e.target === this.backdrop) {
          this.close();
        }
      });
    }

    // Global keyboard listener for ESC & Ctrl+Enter
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) {
        this.close();
      }
      if (e.ctrlKey && e.key === 'Enter' && this.isOpen()) {
        e.preventDefault();
        if (typeof this.onExecuteCallback === 'function') {
          this.onExecuteCallback();
        }
      }
    });
  }

  open(tool, renderCallback, executeCallback = null) {
    this.activeTool = tool;
    this.onExecuteCallback = executeCallback;

    if (this.titleEl) this.titleEl.textContent = tool.name;
    if (this.descEl) this.descEl.textContent = tool.description;
    if (this.iconEl) this.iconEl.innerHTML = tool.icon;
    
    if (this.bodyEl) {
      this.bodyEl.innerHTML = '';
      if (typeof renderCallback === 'function') {
        renderCallback(this.bodyEl);
      }
    }

    this.backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    SoundFX.playOpen();

    // Focus first interactive element inside modal
    setTimeout(() => {
      const firstInput = this.bodyEl.querySelector('input, textarea, button, select');
      if (firstInput) firstInput.focus();
    }, 100);
  }

  close() {
    if (!this.isOpen()) return;
    this.backdrop.classList.remove('active');
    document.body.style.overflow = '';
    this.activeTool = null;
    this.onExecuteCallback = null;
    SoundFX.playClick();
    if (this.bodyEl) {
      this.bodyEl.innerHTML = '';
    }
  }

  isOpen() {
    return this.backdrop && this.backdrop.classList.contains('active');
  }
}

export const Modal = new ModalManager();
