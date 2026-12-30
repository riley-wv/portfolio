// The home page: the camera that walks through the house, and the project pages that open over it.
const { rooms: ROOMS, names: NAMES, title: TITLE } = JSON.parse(document.getElementById('plan').textContent);
ROOMS.home = [-60, 120, 2000, 800];
const svg = document.querySelector('#stage svg'), cam = document.getElementById('cam'), still = matchMedia('(prefers-reduced-motion:reduce)');
let cur = null, goal = null, room = 'home', raf = 0;

// ---- camera. goal and cur are [scale, x, y]
function aim() {
  const W = svg.clientWidth, H = svg.clientHeight, small = innerWidth <= 860, home = room === 'home';
  let [x, y, w, h] = ROOMS[room], left = 0, wide = W;
  const pad = small ? 14 : Math.min(W, H) * .07;
  if (small && home) [x, y, w, h] = [200, 130, 1320, 790];
  if (!small && !home) { left = document.querySelector('.walk').offsetWidth; wide = W - left }
  let s = Math.min((wide - pad * 2) / w, (H - pad * 2) / h), cy = H / 2;
  if (home && !small) { s = Math.min(Math.max(s, H * .8 / 1000), W / 1800); cy = H - (h / 2) * s - H * .035 }
  else cy = Math.max(cy, H - (960 - (y + h / 2)) * s);
  let tx = left + wide / 2 - (x + w / 2) * s, ty = cy - (y + h / 2) * s;
  if (home && !small) { // keep the roof clear of the introduction
    const p = document.querySelector('.hero p');
    if (ty + 320 * s < p.offsetTop + p.offsetHeight + 16) {
      const l = p.offsetLeft + p.offsetWidth;
      s = Math.min(s, (W - l) / 2060); tx = l + 180 * s; ty = H * .965 - (y + h) * s;
    }
  }
  goal = [s, tx, ty];
}
const draw = () => cam.setAttribute('transform', `matrix(${cur[0]} 0 0 ${cur[0]} ${cur[1]} ${cur[2]})`);
function step() {
  let d = 0;
  cur = cur.map((v, i) => { const n = v + (goal[i] - v) * .11; d += Math.abs(goal[i] - n) * (i ? 1 : 500); return n });
  if (d < .6) { cur = goal.slice(); raf = 0 } else raf = requestAnimationFrame(step);
  draw();
}
function go(jump) {
  aim();
  if (!cur || jump || still.matches) { cancelAnimationFrame(raf); raf = 0; cur = goal.slice(); draw() }
  else if (!raf) raf = requestAnimationFrame(step);
}
const spots = [...document.querySelectorAll('[data-room]')];
function look() {
  const line = innerHeight * (innerWidth <= 860 ? .62 : .5);
  let r = 'home';
  for (const s of spots) if (s.getBoundingClientRect().top <= line) r = s.dataset.room;
  if (r !== room) { room = r; document.body.classList.toggle('home', r === 'home'); go() }
}
addEventListener('scroll', look, { passive: true });
addEventListener('resize', () => go(true));

// ---- project pages. Each has a real address, /work/<id>/, which also works on its own.
const pop = document.getElementById('pop');
let shown = null, pushed = false, under = location.pathname + location.hash;
const pageAt = url => document.getElementById('p-' + (new URL(url, location.href).pathname.match(/^\/work\/([\w-]+)\/?$/)?.[1] ?? ''));
const opener = id => document.querySelector(`.open[href="/work/${id}/"]`);
function show(page, how) {
  const id = page.id.slice(2);
  for (const p of pop.querySelectorAll('.page')) p.hidden = p !== page;
  document.getElementById('where').textContent = NAMES[page.dataset.in];
  pop.setAttribute('aria-labelledby', 't-' + id);
  document.title = page.dataset.title;
  shown = id;
  if (!pop.open) {
    if (how) { under = location.pathname + location.hash; pushed = true; history.pushState(null, '', `/work/${id}/`) }
    pop.showModal();
    const f = opener(id).closest('li').querySelector('.pic').getBoundingClientRect(); // grow out of its picture
    pop.style.transformOrigin = `${f.x + f.width / 2 - pop.offsetLeft}px ${f.y + f.height / 2 - pop.offsetTop}px`;
  } else if (how) history.replaceState(null, '', `/work/${id}/`);
  pop.scrollTop = 0;
  document.getElementById('t-' + id).focus({ preventScroll: true });
}
pop.addEventListener('close', () => {
  const o = opener(shown);
  o.focus({ preventScroll: true });
  o.closest('li').scrollIntoView({ block: 'nearest' });
  document.title = TITLE;
  if (pageAt(location.href)) { if (pushed) history.back(); else history.replaceState(null, '', under) }
  pushed = false; shown = null;
});
pop.addEventListener('click', e => { if (e.target === pop || e.target.closest('.shut button')) pop.close() });
addEventListener('popstate', () => {
  const page = pageAt(location.href);
  if (page) { if (!pop.open) opener(page.id.slice(2)).closest('li').scrollIntoView({ block: 'center' }); show(page) }
  else if (pop.open) pop.close();
});
document.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a || a.origin !== location.origin || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const page = pageAt(a.href);
  if (page) { e.preventDefault(); return show(page, true) }
  const t = a.hash && document.getElementById(a.hash.slice(1));
  if (!t) return;
  e.preventDefault();
  t.scrollIntoView();
  history.replaceState(null, '', t.id === 'top' ? '/' : '#' + t.id);
  if (t.id !== 'top') t.focus({ preventScroll: true });
  look();
});
look(); go(true);
