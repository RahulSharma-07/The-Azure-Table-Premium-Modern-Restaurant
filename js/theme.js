/* ============================================================
   THE AZURE TABLE – THEME MANAGER
   js/theme.js
   ============================================================ */

(function ThemeManager() {
  'use strict';

  const THEME_KEY = 'azureTableTheme';
  const DEFAULT_THEME = 'light';
  const body = document.body;
  const toggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  /**
   * Apply a theme ('light' or 'dark') to the document body.
   */
  function applyTheme(theme) {
    body.classList.remove('light-theme', 'dark-theme');
    body.classList.add(theme + '-theme');

    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    // Store preference
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // localStorage not available
    }
  }

  /**
   * Get stored theme preference or system default.
   */
  function getStoredTheme() {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored === 'dark' || stored === 'light') return stored;
    } catch (e) {}

    return DEFAULT_THEME;
  }

  /**
   * Get current active theme.
   */
  function getCurrentTheme() {
    return body.classList.contains('dark-theme') ? 'dark' : 'light';
  }

  /**
   * Toggle between light and dark.
   */
  function toggleTheme() {
    const current = getCurrentTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  }

  // ---- Init ----
  function init() {
    const theme = getStoredTheme();
    applyTheme(theme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', toggleTheme);
    }
  }

  // Run immediately (before DOMContentLoaded to avoid flash)
  init();

  // Expose for other modules if needed
  window.ThemeManager = { getCurrentTheme, applyTheme, toggleTheme };
})();
