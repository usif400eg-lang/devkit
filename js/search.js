/**
 * DevKit — Search & Filter Manager
 */

export class SearchManager {
  constructor(tools, onFilterChange) {
    this.tools = tools;
    this.onFilterChange = onFilterChange;
    this.searchInput = document.getElementById('global-search-input');
    this.headerSearchBtn = document.getElementById('header-search-btn');
    this.currentQuery = '';
    this.currentCategory = 'all';

    this.initEvents();
  }

  initEvents() {
    if (this.searchInput) {
      this.searchInput.addEventListener('input', (e) => {
        this.currentQuery = e.target.value.trim().toLowerCase();
        this.filter();
      });
    }

    if (this.headerSearchBtn) {
      this.headerSearchBtn.addEventListener('click', () => {
        this.focusSearch();
      });
    }

    // Ctrl + K keyboard shortcut
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.focusSearch();
      }
    });
  }

  focusSearch() {
    if (this.searchInput) {
      this.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      this.searchInput.focus();
      this.searchInput.select();
    }
  }

  setCategory(category) {
    this.currentCategory = category;
    this.filter();
  }

  filter() {
    const filtered = this.tools.filter(tool => {
      // Category check
      const matchesCategory = this.currentCategory === 'all' || tool.category.toLowerCase() === this.currentCategory.toLowerCase();
      if (!matchesCategory) return false;

      // Query check
      if (!this.currentQuery) return true;

      const titleMatch = tool.name.toLowerCase().includes(this.currentQuery);
      const descMatch = tool.description.toLowerCase().includes(this.currentQuery);
      const tagMatch = tool.tags && tool.tags.some(t => t.toLowerCase().includes(this.currentQuery));
      const catMatch = tool.category.toLowerCase().includes(this.currentQuery);

      return titleMatch || descMatch || tagMatch || catMatch;
    });

    if (typeof this.onFilterChange === 'function') {
      this.onFilterChange(filtered, this.currentQuery, this.currentCategory);
    }
  }
}
