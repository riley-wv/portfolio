// Turns the facts in data.mjs and pages.mjs into HTML.
import { P, by, host, MAIL, LINKS, SKILLS, QUOTE, STATUS } from './data.mjs';
import { PAGES, CODE, FORKS } from './pages.mjs';
import { symbols } from './covers.mjs';
import { ROOMS, scene, labels } from './drawing.mjs';

// which projects sit in which room, in order
export const IN = {
  under: ['webbit'],
  study: ['mergepond', 'autorouter', 'multiclaude', 'devcleaner', 'wtexplorer', 'ledger'],
  kitchen: ['tsr', 'guaranteed'],
  lounge: ['bts', 'cabinmode', 'mindly', 'gwop', 'punters'],
  roof: ['wvcloud', 'fleet', 'orchestrator', 'tms3', 'appstore', 'ingram'],
  shed: ['stem', 'apsm', 'swebench', 'brick', 'digifax', 'container', 'prsidebar'],
  hall: ['deiterate', 'suada', 'botly', 'silent'],
};
export const work = Object.entries(IN).flatMap(([room, ids]) => ids.map(id => ({ id, room })));
const lost = P.filter(p => !work.some(w => w.id === p.id) || !PAGES[p.id]).map(p => p.id);
if (lost.length) throw new Error('No room or page for ' + lost);

const NAME = Object.fromEntries(ROOMS.map(([id, name]) => [id, name]));
const BOX = Object.fromEntries(ROOMS.map(([id, , box]) => [id, box]));
const TITLE = 'Riley Webb';
const INTRO = 'Riley Webb builds software in Brisbane. Walk through the house and look at the projects in every room.';
const esc = s => s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const low = room => NAME[room].toLowerCase();

const when = p =>
  p.id === 'webbit' ? 'Started in 2017, now Webb Ventures'
  : p.status === 'live' ? `${STATUS.live}, since ${p.year}`
  : `${STATUS[p.status]}, ${p.year}`;
const pic = (id, c = '') => `<svg class="pic ${c}" viewBox="0 0 300 300" aria-hidden="true"><use href="#pic-${id}"/></svg>`;
const link = (text, url, label) => `<a class="go" href="${url}"${label ? ` aria-label="${label}"` : ''}>${text}</a>`;

function item(id) {
  const p = by[id], code = CODE[id]?.[0];
  return `<li>${pic(id)}<div><h3>${p.name}</h3><p>${p.line}</p><p class="meta">${when(p)}</p><p class="acts"><a class="go open" href="/work/${id}/" aria-label="Read more about ${p.name}">Read more</a>${p.url ? link('Visit ' + host(p.url), p.url) : ''}${code ? link('GitHub', code[1], `${p.name}: ${code[0][0].toLowerCase()}${code[0].slice(1)}`) : ''}</p></div></li>`;
}
const list = room => `<ul class="things">${IN[room].map(item).join('')}</ul>`;

// One project. Used in the pop-up on the home page (h2) and at the project's own address (h1).
function project({ id, room }, alone) {
  const p = by[id], g = PAGES[id], ids = IN[room], next = ids[(ids.indexOf(id) + 1) % ids.length], h = alone ? 1 : 2;
  const links = [...(p.url ? [['Visit ' + host(p.url), p.url]] : []), ...(g.more || []), ...(CODE[id] || [])];
  const facts = [['Status', when(p)], ...(p.stack ? [['Built with', p.stack]] : []), ...g.facts];
  const on = next !== id ? `<span>Also in ${low(room)}: ${link(by[next].name, `/work/${next}/`)}</span>` : '';
  const back = alone ? link(`See ${low(room) === 'under the house' ? 'what’s under the house' : low(room)}`, `/#${room}`) : '';
  return `<article class="page"${alone ? '' : ` id="p-${id}" data-in="${room}" data-title="${esc(p.name)}, by Riley Webb" hidden`}>${pic(id, 'big')}<div class="tell"><h${h} id="t-${id}" tabindex="-1">${p.name}</h${h}><p class="lead">${p.line}</p>${links.length ? `<p class="acts">${links.map(l => link(...l)).join('')}</p>` : ''}${g.body.map(t => `<p>${t}</p>`).join('')}${g.does ? `<h${h + 1} class="sub">What it does</h${h + 1}><ul class="does">${g.does.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}</div><dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>${on || back ? `<p class="next">${on}${back}</p>` : ''}</article>`;
}

// site: the address it will live at, or '' while there isn't one. v: file name -> version, so browsers fetch changed files.
function shell({ site, v, path, title, about, card, body, cls = '', scripts, find = true }) {
  return `<!DOCTYPE html>
<html lang="en-AU"><head><meta charset="utf-8"><title>${esc(title)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(about)}">
${find ? '' : '<meta name="robots" content="noindex">\n'}${site && find ? `<link rel="canonical" href="${site}${path}"><meta property="og:url" content="${site}${path}">\n` : ''}<meta property="og:type" content="website"><meta property="og:site_name" content="Riley Webb"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(about)}">
<meta property="og:image" content="${site}/img/cards/${card}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/img/touch-icon.png">
<link rel="preload" href="/fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${v('site.css')}">
<script>try{var l=localStorage.getItem('lamp')}catch(e){}if(l?l==='night':matchMedia('(prefers-color-scheme:dark)').matches)document.documentElement.className='night'</script></head>
<body class="${cls}">${body}${scripts.map(s => `<script src="${v(s)}"></script>`).join('')}</body></html>
`;
}
const lamp = '<button class="sign" id="lamp" type="button" hidden>Make it night</button>';
const sec = (id, h, intro, body = '') => `<section id="${id}" data-room="${id}" tabindex="-1"><h2>${h}</h2><p class="intro">${intro}</p>${body}</section>`;

export function home(o) {
  const plan = JSON.stringify({ rooms: BOX, names: NAME, title: TITLE });
  return shell({ ...o, path: '/', title: TITLE, about: INTRO, card: 'home', cls: 'home', scripts: ['lamp.js', 'house.js'], body: `
<div id="stage"><svg role="group" aria-label="A cutaway drawing of a Queenslander house. Each room links to a part of the portfolio."><g id="cam" transform="matrix(.72 0 0 .72 40 200)">${scene}${labels}</g></svg></div>
<div class="fix"><a class="sign up" href="#top">Whole house</a>${lamp}</div>
<main><header class="hero" id="top" data-room="home"><h1>Hi, I’m Riley.<br>Come in.</h1><p>I build software in Brisbane. Every room holds a different kind of thing I’ve made. Pick one, or scroll to walk through. Every picture opens a page.</p>
<nav class="chips" aria-label="Rooms">${ROOMS.map(([i, n]) => `<a href="#${i}">${n.replace(/^The (.)/, (_, c) => c.toUpperCase())}</a>`).join('')}</nav></header>
<div class="walk">
${sec('under', 'It started with a screwdriver', 'When I was seven I took computers apart to see what was inside. I wrote small programs too.', `<p>At thirteen I turned that into a repair shop. It has a different name now, Webb Ventures, and I mostly build software. I still like to know what’s inside.</p>${list('under')}<figure class="me"><img src="/img/riley.jpg" width="190" height="190" loading="lazy" alt="Riley at work, wearing glasses and black headphones"><figcaption>Me, headphones on.</figcaption></figure><blockquote><p>“${QUOTE[0]}”</p><footer>${QUOTE[1]}, ${esc(QUOTE[2])}</footer></blockquote>`)}
${sec('study', 'The study is for developer tools', 'For people who write code all day, me included.', list('study') + `<h3 class="also">My changes to other people’s projects</h3><ul class="forks">${FORKS.map(([n, t, u]) => `<li>${link(n, u)} ${t}</li>`).join('')}</ul>`)}
${sec('kitchen', 'In the kitchen, compilers from scratch', 'A compiler turns the code people write into something a computer can run. I like making them faster and stricter.', list('kitchen'))}
${sec('lounge', 'The lounge is for everyone', 'Apps for people who never want to think about code.', list('lounge'))}
${sec('roof', 'The servers live in the roof', 'Somebody has to keep it all running. That’s me, with a growing amount of help from my own tools.', list('roof'))}
${sec('shed', 'The shed is full of experiments', 'Things I started to find out if they could work. Most are unfinished.', list('shed'))}
${sec('hall', 'Work that’s finished hangs in the hallway', 'Products I built, helped start or walked away from.', list('hall'))}
${sec('bench', 'What’s on the tool wall', 'I pick the tool that suits the job. These are the ones I reach for.', `<dl>${SKILLS.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`)}
${sec('verandah', 'Pull up a chair', 'Tell me what you’re building, or what’s broken.', `<a class="mail" href="mailto:${MAIL}">${MAIL}</a><div class="links">${LINKS.map(([n, u]) => link(n, u)).join('')}</div>`)}
</div></main>
${symbols(P.map(p => p.id))}
<dialog id="pop"><div class="shut"><span id="where"></span><button class="sign" type="button">Close</button></div>${work.map(w => project(w)).join('\n')}</dialog>
<script type="application/json" id="plan">${plan}</script>` });
}

// the room the project lives in, across the top of its page
const view = room => { const [x, y, w, h] = BOX[room]; return `<div class="room" aria-hidden="true"><svg viewBox="${x} ${y} ${w} ${h}">${scene}</svg></div>` };
const top = `<div class="fix"><a class="sign" href="/">Whole house</a>${lamp}</div>`;

export function alone(o, w) {
  const p = by[w.id];
  return shell({ ...o, path: `/work/${w.id}/`, title: `${p.name}, by Riley Webb`, about: p.line, card: w.id, cls: 'alone', scripts: ['lamp.js', 'alone.js'], body: `
${view(w.room)}${top}<main>${project(w, true)}</main>${symbols([w.id])}` });
}
export function missing(o) {
  return shell({ ...o, title: 'No room here, Riley Webb', about: INTRO, card: 'home', cls: 'alone', scripts: ['lamp.js'], find: false, body: `
${view('hall')}${top}<main><article class="page"><svg class="pic big" viewBox="0 0 300 300" aria-hidden="true"><rect width="300" height="300" fill="#f6ead2"/><text x="150" y="212" text-anchor="middle" font-family="Gabarito, sans-serif" font-size="180" font-weight="800" fill="#cf4a33">?</text></svg><div class="tell"><h1>There’s no room here</h1><p class="lead">The page you were looking for isn’t in this house.</p><p class="acts">${link('Go back to the front of the house', '/')}</p></div></article></main>` });
}

// 1200 x 630 pictures shown when a link is shared. scripts/cards.mjs photographs these.
export function card(id) {
  const css = `body{margin:0;width:1200px;height:630px;overflow:hidden;display:flex;background:#f3faf7;color:#17324a;font-family:Figtree}h1{font:800 76px/1.02 Gabarito;letter-spacing:-.02em;margin:0;text-wrap:balance}p{font-size:32px;line-height:1.35;margin:22px 0 0}.by{font:700 28px Gabarito;margin-top:34px}`;
  const w = work.find(w => w.id === id), p = by[id];
  const inner = p
    ? `<div style="flex:none;width:460px;height:460px;margin:85px 0 0 85px;border:18px solid #7d4726;border-radius:4px;box-sizing:border-box"><svg viewBox="0 0 300 300" width="424" height="424" style="display:block"><use href="#pic-${id}"/></svg></div><div style="padding:0 70px 0 60px;align-self:center"><h1${p.name.length > 14 ? ' style="font-size:60px"' : ''}>${p.name}</h1><p>${p.line}</p><p class="by">Riley Webb</p></div>${symbols([w.id])}`
    : `<svg width="1200" height="630" viewBox="-420 -130 2300 1207" style="position:absolute;font-family:Gabarito">${scene}</svg><h1 style="position:absolute;left:52px;top:40px;font-size:84px">Riley Webb</h1>`;
  return { css, inner };
}
