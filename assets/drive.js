// /self-driving: blocks fade in as they scroll into view, and the numbers count up once. Without JavaScript, or with
// reduced motion, everything is simply shown.
document.documentElement.classList.add('js-drive');      // blocks are only hidden once this script runs
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const blocks = [...document.querySelectorAll('.ds-reveal')];
if (still || !('IntersectionObserver' in window)) blocks.forEach(b => b.classList.add('static'));
else {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.style.transitionDelay = (Number(e.target.dataset.i || 0) % 6) * 70 + 'ms';
    e.target.classList.add('in'); io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  blocks.forEach(b => io.observe(b));
}

const nums = [...document.querySelectorAll('.ds-count [data-to]')];
function count(el) {
  const to = Number(el.dataset.to), dp = Number(el.dataset.dp || 0), t0 = performance.now(), ms = 1400;
  const fmt = v => v.toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  const step = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(to * e); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
if (!still && 'IntersectionObserver' in window && nums.length) {
  const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { count(e.target); io2.unobserve(e.target); } }), { threshold: .6 });
  nums.forEach(n => io2.observe(n));
}
