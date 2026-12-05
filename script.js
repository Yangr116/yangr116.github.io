(() => {
  'use strict';

  /* Theme toggle (persists to localStorage, defaults to system preference) */
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');

  const getPreferredTheme = () => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
  };

  applyTheme(getPreferredTheme());

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      applyTheme(next);
    });
  }

  /* Publication filter tabs */
  const tabs = document.querySelectorAll('[data-pub-filter]');
  const pubItems = document.querySelectorAll('.pub-item');

  const applyFilter = (filter) => {
    tabs.forEach((tab) => {
      const active = tab.getAttribute('data-pub-filter') === filter;
      tab.setAttribute('aria-selected', String(active));
    });

    pubItems.forEach((item) => {
      const cats = (item.getAttribute('data-category') || '').split(/\s+/);
      const visible = filter === 'all' || cats.includes(filter);
      item.classList.toggle('is-hidden', !visible);
    });
  };

  if (tabs.length) {
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        applyFilter(tab.getAttribute('data-pub-filter'));
      });
    });
    applyFilter('selected');
  }

  /* BibTeX drawer toggles & one-click copy */
  document.querySelectorAll('[data-bibtex-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-bibtex-toggle');
      const box = document.getElementById(id);
      if (!box) return;
      const opening = box.hasAttribute('hidden');
      if (opening) {
        box.removeAttribute('hidden');
        btn.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        box.setAttribute('hidden', '');
        btn.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.getAttribute('data-copy-target'));
      if (!target) return;
      const text = target.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied ✓';
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch (_) {
        // Fallback selection
        const range = document.createRange();
        range.selectNodeContents(target);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  });

  /* Copy email pill */
  const copyEmailBtn = document.getElementById('copy-email');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email');
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        const label = copyEmailBtn.querySelector('.copy-email-label');
        if (label) {
          const orig = label.textContent;
          label.textContent = 'Copied ✓';
          setTimeout(() => {
            label.textContent = orig;
          }, 1600);
        }
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* Subtle active nav highlighting on scroll */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.site-nav a[href^="#"]');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
