/**
 * DevKit — Toast Notification System with Sound & Sparkle FX
 */

import { SoundFX } from './audio.js';
import { triggerSparkles } from './confetti.js';

export class ToastManager {
  constructor(containerId = 'toast-container') {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = containerId;
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    }
  }

  show(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const iconMap = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };

    if (type === 'success') {
      SoundFX.playSuccess();
    } else if (type === 'error') {
      SoundFX.playPop();
    } else {
      SoundFX.playClick();
    }

    toast.innerHTML = `
      <span class="toast-icon">${iconMap[type] || 'ℹ'}</span>
      <span class="toast-message">${this.escapeHtml(message)}</span>
    `;

    this.container.appendChild(toast);

    const removeToast = () => {
      toast.style.animation = 'toastSlideOut 0.25s forwards';
      setTimeout(() => {
        if (toast.parentElement) {
          toast.remove();
        }
      }, 250);
    };

    const timer = setTimeout(removeToast, duration);

    toast.addEventListener('click', () => {
      clearTimeout(timer);
      removeToast();
    });
  }

  success(msg, dur) {
    this.show(msg, 'success', dur);
  }

  error(msg, dur) {
    this.show(msg, 'error', dur);
  }

  info(msg, dur) {
    this.show(msg, 'info', dur);
  }

  warning(msg, dur) {
    this.show(msg, 'warning', dur);
  }

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}

export const Toast = new ToastManager();
