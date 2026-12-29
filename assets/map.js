// The /map page: the Kandy map as small pictures (web/map, made by tools/map-tiles.mjs), so moving it only slides pictures.
// Drag, wheel, pinch, the buttons and the arrow keys move it. Pointing at a street, or tapping it, shows its name.
const W = 7618, H = 8131, SIZES = 5;                       // map metres; picture size z has 2^z / 8 px a metre, 512 px a picture
const box = document.querySelector('.map-box'), note = box.querySelector('.map-loading'), label = box.querySelector('.map-name');
const cv = box.querySelector('canvas'), g = cv.getContext('2d');
let bw = 0, bh = 0, x = 3950, y = 3900, k = 0;             // box size, map point in its middle (opens on the town centre), screen px a metre

const pics = new Map();                                    // id -> picture, or null while it loads
function load(id) {
  pics.set(id, null);
  fetch(`/assets/map/${id}.webp`).then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(b => createImageBitmap(b))
    .then(p => { note.remove(); pics.set(id, p); ask(); }, () => { pics.delete(id); note.textContent = 'The map did not load. Try the page again.'; });
}

let frame = 0;
const ask = () => { frame ||= requestAnimationFrame(draw); };
function draw() {
  frame = 0;
  const s = k * cv.width / bw, left = cv.width / 2 - x * s, up = cv.height / 2 - y * s;
  const best = Math.min(SIZES - 1, Math.max(0, Math.ceil(Math.log2(s * 8 / 1.2))));   // sharp enough for this screen
  g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, cv.width, cv.height);
  const used = new Set();
  for (let z = 0; z <= best; z++) {                        // rougher pictures first: they show until the sharp ones are there
    const m = 4096 / 2 ** z, e = m * s;                    // side of one picture in map metres and in screen px
    for (let r = Math.max(0, Math.floor(-up / e)); r * m < H && up + r * e < cv.height; r++) {
      for (let c = Math.max(0, Math.floor(-left / e)); c * m < W && left + c * e < cv.width; c++) {
        const id = `${z}-${c}-${r}`, p = pics.get(id), a = Math.round(left + c * e), b = Math.round(up + r * e);
        used.add(id);
        if (p) g.drawImage(p, a, b, Math.round(left + (c + 1) * e) - a, Math.round(up + (r + 1) * e) - b);
        else if (p === undefined && (z === 0 || z === best)) load(id);
      }
    }
  }
  for (const [id, p] of pics) {                            // free the oldest pictures that are out of view
    if (pics.size <= used.size + 60) break;
    if (p && !used.has(id)) { p.close(); pics.delete(id); }
  }
}

const all = () => Math.min(bw / W, bh / H) * .96;
const point = (px, py) => [x + (px - bw / 2) / k, y + (py - bh / 2) / k];
const move = (dx, dy) => { x = Math.min(W, Math.max(0, x - dx / k)); y = Math.min(H, Math.max(0, y - dy / k)); ask(); };
function zoom(f, px = bw / 2, py = bh / 2) {
  const [mx, my] = point(px, py);
  k = Math.min(4 * bw / cv.width, Math.max(all() * .8, k * f));
  x = mx - (px - bw / 2) / k; y = my - (py - bh / 2) / k; move(0, 0);
}
new ResizeObserver(() => {
  bw = box.clientWidth; bh = box.clientHeight;
  if (!bw || !bh) return;
  cv.width = Math.round(bw * devicePixelRatio); cv.height = Math.round(bh * devicePixelRatio);
  k ||= Math.max(bw / 2600, bh / 1500); draw();
}).observe(box);

let streets = [];                                          // [name, state, x, y, x, y, ...]
fetch(box.dataset.src).then(r => r.json()).then(j => { streets = j; }, () => {});
function name(px, py) {
  const [mx, my] = point(px, py); let near = 4 + 8 / k, hit = null;   // half a road and 8 px
  for (const s of streets) for (let i = 2; i + 3 < s.length; i += 2) {
    const dx = s[i + 2] - s[i], dy = s[i + 3] - s[i + 1];
    const t = Math.min(1, Math.max(0, ((mx - s[i]) * dx + (my - s[i + 1]) * dy) / (dx * dx + dy * dy || 1)));
    const d = Math.hypot(s[i] + t * dx - mx, s[i + 1] + t * dy - my);
    if (d < near) { near = d; hit = s; }
  }
  label.hidden = !hit;
  if (hit) label.textContent = `${hit[0]}: ${hit[1]}`;
}

const down = new Map(); let gone = 0;                      // fingers or buttons that are down, and how far they went
cv.onwheel = e => { e.preventDefault(); zoom(Math.exp(-Math.max(-150, Math.min(150, e.deltaY * (e.deltaMode ? 33 : 1))) * .0018), e.offsetX, e.offsetY); };
cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); down.set(e.pointerId, [e.offsetX, e.offsetY]); gone = 0; cv.classList.add('grabbing'); };
cv.onpointermove = e => {
  const was = down.get(e.pointerId), px = e.offsetX, py = e.offsetY;
  if (!was) return name(px, py);
  const other = [...down].find(([id]) => id !== e.pointerId)?.[1], half = other ? 2 : 1;
  gone += Math.hypot(px - was[0], py - was[1]);
  down.set(e.pointerId, [px, py]); move((px - was[0]) / half, (py - was[1]) / half);
  if (other) zoom(Math.hypot(px - other[0], py - other[1]) / (Math.hypot(was[0] - other[0], was[1] - other[1]) || 1), (px + other[0]) / 2, (py + other[1]) / 2);
};
cv.onpointerup = cv.onpointercancel = e => {
  down.delete(e.pointerId); if (!down.size) cv.classList.remove('grabbing');
  if (e.type === 'pointerup' && gone < 8) name(e.offsetX, e.offsetY);
};
cv.onpointerleave = e => { if (e.pointerType === 'mouse') label.hidden = true; };
box.onkeydown = e => {
  const d = { ArrowLeft: [120, 0], ArrowRight: [-120, 0], ArrowUp: [0, 120], ArrowDown: [0, -120] }[e.key];
  if (d) { e.preventDefault(); move(...d); }
};
box.querySelector('[data-zoom="in"]').onclick = () => zoom(1.5);
box.querySelector('[data-zoom="out"]').onclick = () => zoom(1 / 1.5);
box.querySelector('[data-zoom="all"]').onclick = () => { x = W / 2; y = H / 2; k = all(); ask(); };
