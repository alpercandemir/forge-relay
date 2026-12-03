(() => {
  const dialog = document.getElementById('search-dialog');
  const index = document.getElementById('search-index');
  if (!dialog || !index) return;

  const input = dialog.querySelector('#guide-search-input');
  const clearBtn = dialog.querySelector('#guide-search-clear');
  const list = dialog.querySelector('#guide-search-results');
  const label = dialog.querySelector('#guide-search-label');
  const status = dialog.querySelector('#guide-search-status');
  const emptyHint = dialog.querySelector('.guide-search-empty');
  const base = new URL(document.documentElement.dataset.base || './', document.baseURI);
  const normalize = (value) => String(value || '').normalize('NFKD').toLowerCase()
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  const entries = JSON.parse(index.textContent).map((entry) => ({
    ...entry,
    fields: [entry.title, entry.section, entry.excerpt, entry.keywords].map(normalize),
  }));
  const pages = entries.filter(({ href }) => !href.includes('#'));
  let selected = -1;
  let opener;

  function search(query) {
    if (!query) return pages;
    const words = [...new Set(query.split(' '))];
    // Title ranks highest, then section, excerpt, keywords
    const weights = [12, 6, 4, 2];
    const matches = entries.map((entry) => {
      let coverage = 0;
      let score = 0;
      for (const word of words) {
        const weight = Math.max(...entry.fields.map((field, i) => field.includes(word) ? weights[i] : 0));
        if (weight) {
          coverage++;
          score += weight;
        }
      }
      if (entry.fields[0] === query) score += 16;
      else if (entry.fields[0].startsWith(query)) score += 8;
      if (entry.fields[1] === query) score += 6;
      return { entry, coverage, score };
    });
    return matches.filter(({ coverage }) => coverage)
      .sort((a, b) => b.coverage - a.coverage || b.score - a.score)
      .map(({ entry }) => entry);
  }

  function select(index, scroll = false) {
    const options = list.children;
    if (selected >= 0 && options[selected]) options[selected].setAttribute('aria-selected', 'false');
    selected = index;
    const option = options[index];
    if (!option) {
      input.removeAttribute('aria-activedescendant');
      return;
    }
    option.setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', option.id);
    if (scroll) option.scrollIntoView({ block: 'nearest' });
  }

  function render() {
    const query = normalize(input.value);
    if (clearBtn) clearBtn.hidden = input.value.length === 0;
    const matches = search(query);
    const heading = !query ? 'Browse the handbook' : matches.length
      ? `${matches.length} result${matches.length === 1 ? '' : 's'}` : 'No matching sections';
    label.textContent = heading;
    status.textContent = heading;
    emptyHint.hidden = matches.length > 0;
    selected = -1;
    list.replaceChildren(...matches.map((entry, index) => {
      const option = document.createElement('a');
      option.href = new URL(entry.href, base).href;
      option.id = `guide-search-option-${index}`;
      option.tabIndex = -1;
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', 'false');
      const name = document.createElement('span');
      name.className = 'guide-search-result-title';
      name.textContent = entry.title;
      if (entry.section && entry.section !== entry.title) {
        const section = document.createElement('span');
        section.className = 'guide-search-result-section';
        section.textContent = ' · ' + entry.section;
        name.append(section);
      }
      option.append(name);
      if (entry.excerpt) {
        const excerpt = document.createElement('span');
        excerpt.className = 'guide-search-excerpt';
        excerpt.textContent = entry.excerpt;
        option.append(excerpt);
      }
      return option;
    }));
    dialog.querySelector('.guide-search-panel').scrollTop = 0;
    select(matches.length ? 0 : -1);
  }

  function openSearch() {
    if (dialog.open) return;
    opener = document.activeElement;
    input.value = '';
    render();
    dialog.showModal();
    input.focus();
  }

  for (const button of document.querySelectorAll('[data-open-search]')) {
    button.addEventListener('click', openSearch);
  }
  document.addEventListener('keydown', (event) => {
    if (event.isComposing || event.altKey) return;
    const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
    const editable = event.target.isContentEditable || event.target.closest?.('input, textarea, select');
    const slash = event.key === '/' && !event.metaKey && !event.ctrlKey && !editable;
    if (shortcut || slash) {
      event.preventDefault();
      openSearch();
    }
  });
  input.addEventListener('input', render);
  clearBtn?.addEventListener('click', () => {
    input.value = '';
    render();
    input.focus();
  });
  input.addEventListener('keydown', (event) => {
    if (event.isComposing || !list.children.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const size = list.children.length;
      select((selected + (event.key === 'ArrowDown' ? 1 : -1) + size) % size, true);
    } else if (event.key === 'Enter' && selected >= 0) {
      event.preventDefault();
      list.children[selected].click();
    }
  });
  list.addEventListener('click', (event) => {
    if (event.target.closest('a')) dialog.close();
  });
  dialog.querySelector('.guide-search-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !event.isComposing) {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  });
})();
