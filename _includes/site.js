{
const $ = (s, r = document) => r.querySelector(s);
const top = $('.top'), burger = $('.burger'), menus = document.querySelectorAll('#nav details');
const closeMenus = () => menus.forEach(d => { d.open = false; });
const setNav = open => { top.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => setNav(!top.classList.contains('open'));
addEventListener('click', e => { if (!top.contains(e.target)) { closeMenus(); setNav(false); } });
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = $('#nav details[open]');
  if (open) { closeMenus(); $('summary', open).focus(); }
  else if (top.classList.contains('open')) { setNav(false); burger.focus(); }
});

// The question travels in the URL fragment, so it never reaches a server log.
document.querySelectorAll('[data-ask]').forEach(form => {
  const input = $('input', form);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim();
    location.href = form.action + (q ? '#q=' + encodeURIComponent(q) : '');
  });
  form.addEventListener('click', e => {
    const chip = e.target.closest('.chips button');
    if (chip) { input.value = chip.textContent; input.focus(); }
  });
});

// Browsers without speculation rules still get the next page fetched on intent.
if (!HTMLScriptElement.supports?.('speculationrules')) {
  const seen = new Set([location.pathname]);
  const warm = e => {
    const a = e.target.closest?.('a[href]');
    if (!a || a.origin !== location.origin || seen.has(a.pathname) || a.pathname.startsWith('/assets/')) return;
    seen.add(a.pathname);
    document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href: a.pathname }));
  };
  addEventListener('pointerover', warm, { passive: true });
  addEventListener('touchstart', warm, { passive: true });
}

// Hero film: only after load, on wide screens, never with reduced motion or data saver.
const video = $('.hero video');
if (video && matchMedia('(min-width:901px) and (prefers-reduced-motion:no-preference)').matches && !navigator.connection?.saveData) {
  const start = () => {
    video.src = video.dataset.src;
    video.oncanplay = () => video.classList.add('on');
    video.play().catch(() => {});
  };
  const ready = () => document.readyState === 'complete' ? start() : addEventListener('load', start, { once: true });
  document.prerendering ? document.addEventListener('prerenderingchange', ready, { once: true }) : ready();
}
const pause = $('.pause');
if (pause && video) {
  video.onplaying = () => { pause.hidden = false; };
  pause.onclick = () => {
    const stop = !video.paused;
    stop ? video.pause() : video.play();
    pause.textContent = stop ? 'Pornește filmul' : 'Oprește filmul';
  };
}

const shots = [...document.querySelectorAll('.gallery a')];
if (shots.length) {
  let i = 0;
  const box = document.createElement('dialog');
  box.setAttribute('aria-label', 'Fotografie mărită');
  box.innerHTML = '<button class="x" aria-label="Închide">×</button><button class="p" aria-label="Fotografia anterioară">←</button><button class="n" aria-label="Fotografia următoare">→</button><img alt=""><p></p>';
  document.body.append(box);
  const show = n => {
    i = (n + shots.length) % shots.length;
    const alt = $('img', shots[i]).alt, img = $('img', box);
    img.src = shots[i].dataset.full;
    img.alt = alt;
    $('p', box).textContent = alt;
  };
  shots.forEach((a, n) => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault(); show(n); box.showModal();
  }));
  $('.p', box).onclick = () => show(i - 1);
  $('.n', box).onclick = () => show(i + 1);
  box.addEventListener('click', e => { if (e.target === box || e.target.className === 'x') box.close(); });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
}
}
