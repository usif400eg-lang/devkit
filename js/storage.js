/**
 * DevKit — Local Storage & State Management Helper
 */

const STORAGE_KEYS = {
  THEME: 'devkit_theme',
  FAVORITES: 'devkit_favorites',
  RECENTS: 'devkit_recents',
  SETTINGS: 'devkit_settings'
};

export const Storage = {
  // --- Theme ---
  getTheme() {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
    } catch {
      return 'dark';
    }
  },

  setTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (e) {
      console.warn('Storage disabled:', e);
    }
  },

  // --- Favorites ---
  getFavorites() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return data ? JSON.parse(data) : ['password-generator', 'json-formatter', 'uuid-generator', 'hash-generator'];
    } catch {
      return ['password-generator', 'json-formatter'];
    }
  },

  toggleFavorite(toolId) {
    try {
      let favorites = this.getFavorites();
      const isFav = favorites.includes(toolId);
      if (isFav) {
        favorites = favorites.filter(id => id !== toolId);
      } else {
        favorites.push(toolId);
      }
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
      return !isFav;
    } catch {
      return false;
    }
  },

  isFavorite(toolId) {
    const favorites = this.getFavorites();
    return favorites.includes(toolId);
  },

  // --- Recents (Max 5) ---
  getRecents() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.RECENTS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  addRecent(toolId) {
    try {
      let recents = this.getRecents();
      // Remove if already present
      recents = recents.filter(id => id !== toolId);
      // Prepend to top
      recents.unshift(toolId);
      // Keep max 5
      if (recents.length > 5) recents = recents.slice(0, 5);
      localStorage.setItem(STORAGE_KEYS.RECENTS, JSON.stringify(recents));
    } catch (e) {
      console.warn('Storage disabled:', e);
    }
  },

  clearRecents() {
    try {
      localStorage.removeItem(STORAGE_KEYS.RECENTS);
    } catch (e) {
      console.warn('Storage disabled:', e);
    }
  }
};
