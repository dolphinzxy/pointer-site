const navLinks = [...document.querySelectorAll('#toc a')];
    const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${visible.target.id}`));
    }, { rootMargin: '-15% 0px -70% 0px', threshold: [0, .2, .5] });
    sections.forEach(s => observer.observe(s));

    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const code = btn.closest('.sql-block').querySelector('code').innerText;
        try {
          await navigator.clipboard.writeText(code);
          const old = btn.textContent;
          btn.textContent = '已复制';
          setTimeout(() => btn.textContent = old, 1200);
        } catch {
          btn.textContent = '请手动选择';
        }
      });
    });

    document.getElementById('openAll').addEventListener('click', () => {
      document.querySelectorAll('details.answer').forEach(d => d.open = true);
    });
    document.getElementById('closeAll').addEventListener('click', () => {
      document.querySelectorAll('details.answer').forEach(d => d.open = false);
    });

    document.querySelectorAll('[data-open-group]').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.openGroup;
        document.querySelectorAll(`[data-answer-group="${group}"] details.answer`)
          .forEach(d => d.open = true);
      });
    });
    document.querySelectorAll('[data-close-group]').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.closeGroup;
        document.querySelectorAll(`[data-answer-group="${group}"] details.answer`)
          .forEach(d => d.open = false);
      });
    });

    const checks = [...document.querySelectorAll('.check-item input[type="checkbox"]')];
    const storageKey = 'db-sql-final-progress-v1';
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch {
      // 存储不可用时，本次浏览仍可勾选。
    }
    checks.forEach((c, i) => {
      c.checked = Boolean(saved[i]);
      c.addEventListener('change', () => {
        const current = {};
        checks.forEach((item, index) => current[index] = item.checked);
        try { localStorage.setItem(storageKey, JSON.stringify(current)); } catch {}
      });
    });
    document.getElementById('resetProgress').addEventListener('click', () => {
      checks.forEach(c => c.checked = false);
      try { localStorage.removeItem(storageKey); } catch {}
    });

    const navSearch = document.getElementById('navSearch');
    navSearch.addEventListener('input', () => {
      const q = navSearch.value.trim().toLowerCase();
      navLinks.forEach(a => a.classList.toggle('search-hidden', q && !a.textContent.toLowerCase().includes(q)));
    });

    const menu = document.querySelector('.reading-menu');
    const menuSummary = menu.querySelector('summary');
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) || event.target.closest('#toc a')) menu.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menuSummary.focus();
      }
    });
  
    document.getElementById('printGuide').addEventListener('click', () => window.print());
