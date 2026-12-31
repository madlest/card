// Every page: poke the chibi to make it hop and say something else.
// Home: play the Susur demo unless the visitor prefers less motion.
// Commissions: switch between Indonesian and English.
// OC references page: view gallery art full size.
// Without JavaScript the gallery links still open the original images.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // What the chibi says when poked: [English, Indonesian]. Its first line is in the HTML.
  const lines = [
    ['...whatcha doin?!', '...ngapain heh?!'],
    ['Hey, that tickles!', 'Eh, geli!'],
    ['Eepy...', 'Ngantuk...'],
    ['Have you tried Susur?', 'Udah coba Susur?'],
  ];
  const chibi = document.querySelector('.chibi');
  const bubble = document.querySelector('.bubble');
  const english = bubble.querySelector('[lang="en"]') ?? bubble;
  const indonesian = bubble.querySelector('[lang="id"]');
  const greeting = [english.textContent, indonesian?.textContent];
  lines.push(greeting);
  bubble.setAttribute('aria-live', 'polite');
  let next = 0;
  chibi.addEventListener('click', () => {
    const [en, id] = lines[next];
    next = (next + 1) % lines.length;
    english.textContent = en;
    if (indonesian) indonesian.textContent = id;
    if (still) return;
    chibi.animate({ transform: ['none', 'translateY(-12px)', 'none'] }, { duration: 260, easing: 'ease-out' });
    bubble.animate({ transform: ['scale(0.85)', 'none'] }, { duration: 160, easing: 'ease-out' });
  });

  // Commissions: status.txt says "buka" (open) or "tutup" (closed). The HTML shows the closed text.
  if (document.querySelector('.status')) {
    fetch('status.txt', { cache: 'no-cache' })
      .then((response) => (response.ok ? response.text() : ''))
      .then((text) => {
        if (text.trim().toLowerCase() !== 'buka') return;
        for (const element of document.querySelectorAll('[data-open]')) element.textContent = element.dataset.open;
        for (const element of document.querySelectorAll('.order')) element.hidden = false;
        greeting[0] = english.textContent;
        greeting[1] = indonesian.textContent;
      })
      .catch(() => {});

    // Typing "buka" or "tutup" opens the file on GitHub, where only the owner can save it.
    let typed = '';
    addEventListener('keydown', (event) => {
      if (event.ctrlKey || event.altKey || event.metaKey || event.key.length !== 1) return;
      typed = (typed + event.key.toLowerCase()).slice(-5);
      if (typed.endsWith('buka') || typed === 'tutup') {
        location.href = 'https://github.com/madlest/card/edit/main/status.txt';
      }
    });
  }

  const demo = document.querySelector('.app video');
  if (demo && !still) {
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
