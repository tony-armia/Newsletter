/* Minimal browser preview controls for The Armia Express (excluded from print). */
(function () {
  const pages = Array.from(document.querySelectorAll('.page'));
  const total = pages.length;
  const readout = document.getElementById('pageReadout');
  const prevBtn = document.getElementById('prevPageBtn');
  const nextBtn = document.getElementById('nextPageBtn');
  const printBtn = document.getElementById('printBtn');
  const singleBtn = document.getElementById('singleViewBtn');
  const spreadBtn = document.getElementById('spreadViewBtn');

  let currentIndex = 0;

  function updateReadout(index) {
    currentIndex = Math.max(0, Math.min(total - 1, index));
    if (readout) {
      readout.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
  }

  function goToPage(index) {
    const clamped = Math.max(0, Math.min(total - 1, index));
    pages[clamped].scrollIntoView({ behavior: 'smooth', block: 'start' });
    updateReadout(clamped);
  }

  // Track visible page smoothly during scroll
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const idx = pages.indexOf(visible[0].target);
          if (idx >= 0) updateReadout(idx);
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    );
    pages.forEach((p) => observer.observe(p));
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goToPage(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToPage(currentIndex + 1));
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  if (singleBtn && spreadBtn) {
    singleBtn.addEventListener('click', () => {
      document.body.classList.remove('spread-mode');
      singleBtn.classList.add('active');
      spreadBtn.classList.remove('active');
    });
    spreadBtn.addEventListener('click', () => {
      document.body.classList.add('spread-mode');
      spreadBtn.classList.add('active');
      singleBtn.classList.remove('active');
    });
  }

  // Keyboard navigation (← / →)
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      goToPage(currentIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goToPage(currentIndex - 1);
    }
  });

  updateReadout(0);
})();
