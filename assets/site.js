// Picture pop-up viewer and the "don't save pictures" measures.
// The viewer shows the full picture as a background, so there is no image to right-click and save.
// Nothing on the web can stop a screenshot; this only takes away the easy ways (right-click, drag, long-press).

const zooms = () => [...document.querySelectorAll('.zoom')];
let box, stage, cap, count, list = [], at = 0, opener = null;

function build() {
  box = document.createElement('div');
  box.className = 'lb';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Picture');
  box.innerHTML = `
    <div class="lb-top"><span class="lb-count" aria-live="polite"></span><button type="button" class="lb-btn lb-close" aria-label="Close">×</button></div>
    <button type="button" class="lb-btn lb-prev" aria-label="Previous picture">‹</button>
    <div class="lb-stage" role="img"></div>
    <button type="button" class="lb-btn lb-next" aria-label="Next picture">›</button>
    <p class="lb-cap"></p>`;
  document.body.append(box);
  stage = box.querySelector('.lb-stage');
  cap = box.querySelector('.lb-cap');
  count = box.querySelector('.lb-count');
  box.querySelector('.lb-close').onclick = close;
  box.querySelector('.lb-prev').onclick = () => show(at - 1);
  box.querySelector('.lb-next').onclick = () => show(at + 1);
  box.addEventListener('click', e => { if (e.target === box || e.target === stage) close(); });
  let x0 = null;
  box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  });
}

function show(i) {
  if (!list.length) return;
  at = (i + list.length) % list.length;
  const b = list[at];
  stage.style.backgroundImage = `url("${b.dataset.full.replace(/"/g, '%22')}")`;
  stage.setAttribute('aria-label', b.dataset.cap || 'Picture');
  cap.textContent = b.dataset.cap || '';
  count.textContent = list.length > 1 ? `${at + 1} / ${list.length}` : '';
  box.classList.toggle('lb-single', list.length < 2);
  // Load the neighbours so arrowing through is instant.
  for (const j of [at + 1, at - 1]) { const n = list[(j + list.length) % list.length]; if (n) new Image().src = n.dataset.full; }
}

function open(btn) {
  if (!box) build();
  opener = btn;
  list = zooms();
  box.hidden = false;
  document.documentElement.classList.add('lb-open');
  show(list.indexOf(btn));
  box.querySelector('.lb-close').focus();
}

function close() {
  box.hidden = true;
  stage.style.backgroundImage = '';
  document.documentElement.classList.remove('lb-open');
  if (opener) opener.focus();
}

document.addEventListener('click', e => {
  const b = e.target.closest('.zoom');
  if (b) { e.preventDefault(); open(b); }
});
document.addEventListener('keydown', e => {
  if (!box || box.hidden) return;
  if (e.key === 'Escape') close();
  else if (e.key === 'ArrowRight') show(at + 1);
  else if (e.key === 'ArrowLeft') show(at - 1);
  else if (e.key === 'Tab') {
    const f = [...box.querySelectorAll('button')].filter(x => x.offsetParent);
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  }
});

// Not on the write page: you need your own pictures there.
if (!document.body.classList.contains('writing')) {
  document.addEventListener('contextmenu', e => { if (e.target.closest('img, .lb, .zoom, .strip, .hero-shot')) e.preventDefault(); });
  document.addEventListener('dragstart', e => { if (e.target.closest('img')) e.preventDefault(); });
}

// Hero timelapse: a pause button, and no motion for people who ask their system for less.
{
  const v = document.querySelector('.hero-bg'), b = document.querySelector('.hero-pause');
  if (v && b) {
    const set = paused => { b.setAttribute('aria-pressed', String(paused)); b.setAttribute('aria-label', paused ? 'Play the background video' : 'Pause the background video'); b.classList.toggle('is-paused', paused); };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (still.matches) { v.removeAttribute('autoplay'); v.pause(); set(true); }
    b.addEventListener('click', () => { if (v.paused) { v.play().catch(() => {}); set(false); } else { v.pause(); set(true); } });
  }
}

// Home page videos: each plays while it is on screen. One the visitor pauses stays paused, and none start for people who ask for less motion.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => { for (const { target: v, isIntersecting: on } of es) { v.away = !on; if (on) v.play().catch(() => {}); else v.pause(); } }, { threshold: .4 });
  for (const v of document.querySelectorAll('.videos video')) { io.observe(v); v.addEventListener('pause', () => { if (!v.away) io.unobserve(v); }); }
}

// Header over the home hero: white while the video is behind it, solid once you scroll past.
{
  const top = document.querySelector('.top-over'), hero = document.querySelector('.home .hero');
  if (top && hero) {
    const set = () => top.classList.toggle('is-solid', hero.getBoundingClientRect().bottom <= top.offsetHeight);
    set(); addEventListener('scroll', set, { passive: true }); addEventListener('resize', set);
  }
}

// "Day N": the page is a plain file made on publishing day, so the number is counted here (Sri Lanka time).
for (const el of document.querySelectorAll('[data-day-one]')) {
  el.textContent = Math.max(1, Math.floor((Date.now() - Date.parse(el.dataset.dayOne + 'T00:00:00+05:30')) / 86400000) + 1);
}

// Nudges = stars on the GitHub repo. If GitHub does not answer, the button stays and the count stays hidden.
{
  const el = document.querySelector('[data-nudges]');
  if (el) fetch(`https://api.github.com/repos/${el.dataset.nudges}`).then(r => r.ok ? r.json() : null).then(d => {
    if (!d) return;
    el.firstElementChild.textContent = d.stargazers_count.toLocaleString('en-GB');
    el.hidden = false;
  }).catch(() => {});
}
