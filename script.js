// Le point bleu qui suit la souris, et l'aperçu des projets au survol.
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const dot = document.querySelector('.dot');
  const peek = document.querySelector('.peek');
  const peekImg = peek.querySelector('img');
  let x = -100, y = -100, dx = x, dy = y, px = x, py = y;

  document.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
    dot.style.opacity = 1;
  });
  document.addEventListener('mouseleave', () => { dot.style.opacity = 0; });

  (function loop() {
    dx += (x - dx) * 0.35;
    dy += (y - dy) * 0.35;
    px += (x - px) * 0.12;
    py += (y - py) * 0.12;
    dot.style.transform = `translate(${dx}px, ${dy}px)`;
    peek.style.transform = `translate(${px + 28}px, ${py - 110}px)`;
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll('a, .row').forEach((el) => {
    el.addEventListener('mouseenter', () => dot.classList.add('big'));
    el.addEventListener('mouseleave', () => dot.classList.remove('big'));
  });

  document.querySelectorAll('[data-img]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      peekImg.src = el.dataset.img;
      peek.classList.add('on');
    });
    el.addEventListener('mouseleave', () => peek.classList.remove('on'));
  });
})();
