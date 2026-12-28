(function () {
  'use strict';

  var VALID_TABS = ['dermato', 'feridas'];
  var THEME_COLORS = {
    dermato: '#2C8DB0',
    feridas: '#D96B14'
  };
  var TOAST_DURATION_MS = 3200;

  /**
   * Normalizes text for accent-insensitive and case-insensitive matching.
   * @param {string} str
   * @returns {string}
   */
  function normalizeText(str) {
    if (str == null) return '';
    return String(str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  /**
   * Displays an accessible toast notification that auto-dismisses.
   * @param {string} message
   * @param {'info'|'success'|'warning'|'danger'} [type='info']
   */
  function showToast(message, type) {
    var container = document.getElementById('toast-container');
    if (!container || !message) return;

    var allowedTypes = ['info', 'success', 'warning', 'danger'];
    var resolvedType = allowedTypes.indexOf(type) !== -1 ? type : 'info';

    var toast = document.createElement('div');
    toast.className = 'toast toast--' + resolvedType;
    toast.setAttribute('role', resolvedType === 'danger' || resolvedType === 'warning' ? 'alert' : 'status');

    var textSpan = document.createElement('span');
    textSpan.className = 'toast-message';
    textSpan.textContent = message;

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast-close';
    closeBtn.setAttribute('aria-label', 'Fechar notificação');
    closeBtn.textContent = '×';

    var dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      toast.classList.add('is-leaving');
      window.setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 220);
    }

    closeBtn.addEventListener('click', dismiss);
    toast.appendChild(textSpan);
    toast.appendChild(closeBtn);
    container.appendChild(toast);

    window.setTimeout(dismiss, TOAST_DURATION_MS);
  }

  /**
   * Copies text to the clipboard using Clipboard API with a textarea fallback.
   * @param {string} text
   * @returns {Promise<boolean>}
   */
  function copyText(text) {
    var value = text == null ? '' : String(text);

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function' && window.isSecureContext) {
      return navigator.clipboard.writeText(value).then(
        function () {
          return true;
        },
        function () {
          return fallbackCopyText(value);
        }
      );
    }

    return Promise.resolve(fallbackCopyText(value));
  }

  function fallbackCopyText(value) {
    var textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);

    var success = false;
    try {
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, value.length);
      success = document.execCommand('copy');
    } catch (err) {
      success = false;
    } finally {
      if (textarea.parentNode) {
        textarea.parentNode.removeChild(textarea);
      }
    }
    return success;
  }

  function getTabFromHash() {
    var hash = (window.location.hash || '').replace('#', '').toLowerCase();
    return VALID_TABS.indexOf(hash) !== -1 ? hash : 'dermato';
  }

  /**
   * Switches active section tab, updates ARIA attributes, visibility, theme, and URL hash.
   * @param {'dermato'|'feridas'} tabName
   * @param {{ updateHash?: boolean, focusTab?: boolean, scrollTop?: boolean }} [options]
   */
  function switchTab(tabName, options) {
    var target = VALID_TABS.indexOf(tabName) !== -1 ? tabName : 'dermato';
    var opts = options || {};
    var updateHash = opts.updateHash !== false;
    var focusTab = Boolean(opts.focusTab);
    var scrollTop = opts.scrollTop !== false;

    var header = document.querySelector('.site-header');
    if (header) {
      header.setAttribute('data-active-tab', target);
    }
    if (document.body) {
      document.body.setAttribute('data-active-tab', target);
    }
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta && THEME_COLORS[target]) {
      themeMeta.setAttribute('content', THEME_COLORS[target]);
    }

    VALID_TABS.forEach(function (name) {
      var btn = document.getElementById('tab-' + name);
      var panel = document.getElementById('section-' + name);
      var isActive = name === target;

      if (btn) {
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        btn.setAttribute('tabindex', isActive ? '0' : '-1');
        btn.classList.toggle('is-active', isActive);
        if (isActive && focusTab) {
          btn.focus();
        }
      }

      if (panel) {
        panel.hidden = !isActive;
      }
    });

    if (updateHash) {
      var newHash = '#' + target;
      if (window.location.hash !== newHash) {
        if (window.history && typeof window.history.replaceState === 'function') {
          window.history.replaceState(null, '', newHash);
        } else {
          window.location.hash = newHash;
        }
      }
    }

    if (scrollTop && window.scrollY > 120) {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        window.scrollTo(0, 0);
      }
    }

    document.dispatchEvent(new CustomEvent('pele:tabchange', { detail: { tab: target } }));
  }

  function bindTabs() {
    var tabButtons = [];
    VALID_TABS.forEach(function (name) {
      var btn = document.getElementById('tab-' + name);
      if (!btn) return;
      tabButtons.push(btn);

      btn.addEventListener('click', function () {
        switchTab(name, { updateHash: true, scrollTop: true });
      });

      btn.addEventListener('keydown', function (event) {
        var currentIndex = VALID_TABS.indexOf(name);
        var nextIndex = -1;

        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextIndex = (currentIndex + 1) % VALID_TABS.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextIndex = (currentIndex - 1 + VALID_TABS.length) % VALID_TABS.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = VALID_TABS.length - 1;
        }

        if (nextIndex !== -1) {
          event.preventDefault();
          switchTab(VALID_TABS[nextIndex], { updateHash: true, focusTab: true, scrollTop: true });
        }
      });
    });

    window.addEventListener('hashchange', function () {
      switchTab(getTabFromHash(), { updateHash: false, scrollTop: true });
    });
  }

  function bindAppMenu() {
    var menuRoot = document.getElementById('app-menu');
    var menuButton = document.getElementById('app-menu-button');
    var menuPanel = document.getElementById('app-nav-menu');
    if (!menuRoot || !menuButton || !menuPanel) return;

    function isOpen() {
      return menuButton.getAttribute('aria-expanded') === 'true';
    }

    function setOpen(nextOpen, returnFocus) {
      menuButton.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      menuPanel.hidden = !nextOpen;
      if (!nextOpen && returnFocus) {
        menuButton.focus();
      }
    }

    menuButton.addEventListener('click', function () {
      setOpen(!isOpen(), false);
    });

    menuPanel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false, false);
      });
    });

    document.addEventListener('mousedown', function (event) {
      if (isOpen() && !menuRoot.contains(event.target)) {
        setOpen(false, false);
      }
    });

    document.addEventListener('touchstart', function (event) {
      if (isOpen() && !menuRoot.contains(event.target)) {
        setOpen(false, false);
      }
    });

    document.addEventListener('pele:escape', function () {
      if (isOpen()) {
        setOpen(false, true);
      }
    });
  }

  function bindGlobalEscape() {
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' || event.key === 'Esc') {
        document.dispatchEvent(new CustomEvent('pele:escape', { detail: { originalEvent: event } }));
      }
    });
  }

  function init() {
    bindAppMenu();
    bindTabs();
    bindGlobalEscape();
    switchTab(getTabFromHash(), { updateHash: false, scrollTop: false });
  }

  window.PeleApp = {
    normalizeText: normalizeText,
    showToast: showToast,
    copyText: copyText,
    switchTab: switchTab
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
