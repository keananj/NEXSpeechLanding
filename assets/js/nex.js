/* NEX landing page: the checkout link. Every "Get NEX" button (data-buy) opens a WhatsApp chat with an
   order message, written in the HTML. Set checkoutUrl to send them all somewhere else instead. */
export const NEX_CONFIG = { checkoutUrl: '' };

if (NEX_CONFIG.checkoutUrl) {
  document.querySelectorAll('[data-buy]').forEach(a => { a.href = NEX_CONFIG.checkoutUrl; });
}

/* hero film: plays muted on a loop, pauses off screen, waits for a press when the visitor asks for
   less motion; the round button pauses and plays it */
const film = document.querySelector('.nx-video__v');
const filmBtn = document.querySelector('.nx-video__toggle:not(.nx-video__sound)');
const soundBtn = document.querySelector('.nx-video__sound');
if (film && filmBtn) {
  let userPaused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = () => {
    const paused = film.paused;
    filmBtn.dataset.state = paused ? 'paused' : 'playing';
    filmBtn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
  };
  const play = () => { const p = film.play(); if (p) p.catch(() => {}); };
  if (userPaused) { film.removeAttribute('autoplay'); film.pause(); }
  film.addEventListener('play', () => { userPaused = false; show(); }); film.addEventListener('pause', show);
  filmBtn.addEventListener('click', () => {
    if (film.paused) { userPaused = false; play(); } else { userPaused = true; film.pause(); }
  });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!userPaused) play(); } else film.pause();
  }, { threshold: 0.15 }).observe(film);
  show();
}

/* the sound button: the film starts muted (browsers only autoplay silent video); a press turns the
   sound on, and plays the film if it was paused */
if (film && soundBtn) {
  const showSound = () => {
    soundBtn.dataset.state = film.muted ? 'muted' : 'sound';
    soundBtn.setAttribute('aria-label', film.muted ? 'Unmute video' : 'Mute video');
  };
  film.muted = true;
  soundBtn.addEventListener('click', () => {
    film.muted = !film.muted;
    if (!film.muted && film.paused) { const p = film.play(); if (p) p.catch(() => {}); }
  });
  film.addEventListener('volumechange', showSound);
  showSound();
}

/* the logo on the home page scrolls back to the top without writing #top into the address */
document.querySelectorAll('.nav__logo[href="#top"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  if (location.pathname !== '/') history.pushState(null, '', '/');
  else if (location.hash) history.replaceState(null, '', '/' + location.search);
}));

/* section addresses: /pricing, /benefits, /how ... are the home page (vercel.json rewrites them to it)
   opened at that section. On the home page a link to one scrolls there and writes the short address;
   Back and Forward move between them. */
const SECTIONS = ['how', 'benefits', 'for', 'why', 'pricing', 'faq'];
const sectionOf = path => { const id = path.replace(/^\/+|\/+$/g, ''); return SECTIONS.includes(id) ? document.getElementById(id) : null; };
const onHome = !!document.getElementById('pricing');
if (onHome) {
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = (el, smooth) => el.scrollIntoView({ behavior: smooth && !reduce() ? 'smooth' : 'auto', block: 'start' });
  const opened = sectionOf(location.pathname);
  if (opened) {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const land = () => go(opened, false);
    land();
    addEventListener('load', land, { once: true });
    document.fonts?.ready.then(land);
  }
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href]');
    if (!a || a.target || a.origin !== location.origin) return;
    const el = sectionOf(a.pathname);
    if (!el) return;
    e.preventDefault();
    go(el, true);
    if (location.pathname !== a.pathname) history.pushState({ section: el.id }, '', a.pathname);
  });
  addEventListener('popstate', () => {
    const el = sectionOf(location.pathname);
    if (el) go(el, true); else if (location.pathname === '/') window.scrollTo({ top: 0, behavior: reduce() ? 'auto' : 'smooth' });
  });
}
