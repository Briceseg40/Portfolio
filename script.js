// Point bleu, diaporama de l'arche et apparition des blocs au défilement.
(function () {
  // Apparition douce
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('seen'));
  }

  // Diaporama dans l'arche
  const slides = document.querySelectorAll('.arch-frame img');
  const name = document.querySelector('.arch-name');
  const names = ['ODO40', 'Habia', 'Ardoa', 'Hegoaize', 'Itsaslur'];
  let i = 0;
  if (slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      slides[i].classList.remove('on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('on');
      name.textContent = names[i];
    }, 3200);
  }

  // Point bleu
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const dot = document.querySelector('.dot');
  let x = -100, y = -100, dx = x, dy = y;
  document.addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; dot.style.opacity = 1; });
  document.addEventListener('mouseleave', () => { dot.style.opacity = 0; });
  (function loop() {
    dx += (x - dx) * 0.3;
    dy += (y - dy) * 0.3;
    dot.style.transform = `translate(${dx}px, ${dy}px)`;
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a, .chips li').forEach((el) => {
    el.addEventListener('mouseenter', () => dot.classList.add('big'));
    el.addEventListener('mouseleave', () => dot.classList.remove('big'));
  });
})();
