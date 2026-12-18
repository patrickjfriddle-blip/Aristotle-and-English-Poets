// Interactive navigation, reading progress, and filter controls

document.addEventListener('DOMContentLoaded', () => {
  const progressFill = document.querySelector('.progress-fill');
  if (progressFill) {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      progressFill.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('open', !expanded);
    });
  }

  // Generic filter chip handler for Poets directory and Aristotle treatise themes
  document.querySelectorAll('.filter-bar').forEach((bar) => {
    const targetSelector = bar.dataset.target;
    const chips = bar.querySelectorAll('.filter-chip');
    const items = document.querySelectorAll(targetSelector);

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filter = chip.dataset.filter;
        chips.forEach((c) => c.classList.toggle('active', c === chip));
        items.forEach((item) => {
          const cats = (item.dataset.category || '').split(' ');
          const show = filter === 'all' || cats.includes(filter);
          item.classList.toggle('hidden', !show);
        });
      });
    });
  });
});
