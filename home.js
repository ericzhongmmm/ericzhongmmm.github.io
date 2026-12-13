(() => {
  const grid = document.querySelector('.journal-grid');
  const entries = [...document.querySelectorAll('.journal-entry')];
  const filters = [...document.querySelectorAll('.filters a')];
  function updateJournal() {
    const requested = location.hash.slice(1);
    const current = ['reviews', 'recipes', 'videos'].includes(requested) ? requested : 'journal';
    grid.classList.toggle('journal-grid--filtered', current !== 'journal');
    entries.forEach(entry => { entry.hidden = current !== 'journal' && !entry.classList.contains(`journal-entry--${current}`); });
    filters.forEach(link => {
      if (link.hash === `#${current}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', updateJournal);
  updateJournal();
})();
