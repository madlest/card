// Home: play the Susur demo unless the visitor prefers less motion.
// Commissions: switch between Indonesian and English.
// OC references page: view gallery art full size.
// Without JavaScript the gallery links still open the original images.
(() => {
  const demo = document.querySelector('.app video');
  if (demo && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    demo.play().catch(() => {});
  }

  const root = document.documentElement;
  const buttons = [...document.querySelectorAll('[data-lang]')];
  const mark = () => buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === root.lang));
  for (const button of buttons) {
    button.parentElement.hidden = false;
    button.addEventListener('click', () => {
      root.lang = button.dataset.lang;
      try { localStorage.setItem('lang', root.lang); } catch {}
      mark();
    });
  }
  mark();

  const viewer = document.querySelector('.viewer');
  const links = [...document.querySelectorAll('.gallery a')];
  if (!viewer || !viewer.showModal) return;

  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('p');
  let current = 0;

  const show = (index) => {
    current = (index + links.length) % links.length;
    const link = links[current];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.querySelector('span')?.textContent ?? '';
  };

  links.forEach((link, index) => link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(index);
    viewer.showModal();
  }));

  viewer.addEventListener('click', (event) => {
    const action = event.target.dataset.go;
    if (action) show(current + Number(action));
    else if (event.target.closest('div') === null || event.target.dataset.close !== undefined) viewer.close();
  });
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('close', () => links[current].focus());
})();
