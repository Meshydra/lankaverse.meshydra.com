// The /map page: loads the Kandy map picture (web/kandy-map.svg) and lets you drag, zoom (wheel, pinch, buttons) and hover.
const box = document.querySelector('.map-box');
const note = document.querySelector('.map-loading');

async function load() {
  const res = await fetch(box.dataset.src);
  if (!res.ok) throw new Error(res.status);
  box.insertAdjacentHTML('afterbegin', await res.text());
  note.remove();
  start(box.querySelector('svg'));
}

function start(m) {
  const full = m.getAttribute('viewBox').split(' ').map(Number);
  // open on the green part (the town centre), not the whole loop
  let vb = [full[0] + full[2] * 0.36, full[1] + full[3] * 0.36, full[2] * 0.3, full[3] * 0.3];
  const done = [...m.querySelectorAll('.done')].map(el => el.getBBox()).filter(b => b.width);
  if (done.length) {
    const x0 = Math.min(...done.map(b => b.x)), y0 = Math.min(...done.map(b => b.y));
    const x1 = Math.max(...done.map(b => b.x + b.width)), y1 = Math.max(...done.map(b => b.y + b.height));
    const w = Math.max(x1 - x0, y1 - y0, 900) * 1.25;
    vb = [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - w / 2, w, w];
  }
  const set = () => m.setAttribute('viewBox', vb.join(' '));
  const scale = r => Math.max(vb[2] / r.width, vb[3] / r.height);
  const toMap = (cx, cy) => {
    const r = m.getBoundingClientRect(), s = scale(r), ox = (r.width - vb[2] / s) / 2, oy = (r.height - vb[3] / s) / 2;
    return [vb[0] + (cx - r.left - ox) * s, vb[1] + (cy - r.top - oy) * s];
  };
  const zoom = (k, px, py) => {
    if (vb[2] * k > full[2] * 1.3 || vb[2] * k < 40) return;
    vb = [px - (px - vb[0]) * k, py - (py - vb[1]) * k, vb[2] * k, vb[3] * k]; set();
  };
  set();
  m.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.2 : 1 / 1.2, ...toMap(e.clientX, e.clientY)); }, { passive: false });

  const ptrs = new Map(); let drag = null, pinch = null;
  m.addEventListener('pointerdown', e => {
    ptrs.set(e.pointerId, [e.clientX, e.clientY]); m.setPointerCapture(e.pointerId);
    if (ptrs.size === 1) drag = [e.clientX, e.clientY, vb[0], vb[1]];
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); drag = null; }
    m.classList.add('grabbing');
  });
  m.addEventListener('pointermove', e => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (pinch && ptrs.size === 2) {
      const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      zoom(pinch / d, ...toMap((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)); pinch = d; return;
    }
    if (drag) { const s = scale(m.getBoundingClientRect()); vb[0] = drag[2] - (e.clientX - drag[0]) * s; vb[1] = drag[3] - (e.clientY - drag[1]) * s; set(); }
  });
  const up = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!ptrs.size) { drag = null; m.classList.remove('grabbing'); } };
  m.addEventListener('pointerup', up); m.addEventListener('pointercancel', up);

  const mid = () => [vb[0] + vb[2] / 2, vb[1] + vb[3] / 2];
  document.querySelector('[data-zoom="in"]').onclick = () => zoom(1 / 1.5, ...mid());
  document.querySelector('[data-zoom="out"]').onclick = () => zoom(1.5, ...mid());
  document.querySelector('[data-zoom="all"]').onclick = () => { vb = full.slice(); set(); };
}

load().catch(() => { note.textContent = 'The map did not load. Try the page again.'; });
