/* Accueil du site : voyage dans le décor (world.js dessine), fiches des jeux, recherche dans l'aide.
   window.D vient de textes-<langue>.js, écrit par source/build.mjs. */
(() => {
const { ui: U, games: GAMES, faq: FAQ, lang: LG } = window.D, FR = LG === 'fr';
if (!FR) { document.querySelectorAll('[data-t]').forEach(e => { e.textContent = U[e.dataset.t]; }); document.querySelectorAll('[data-l]').forEach(e => e.setAttribute('aria-label', U[e.dataset.l])); document.querySelectorAll('[data-p]').forEach(e => { e.placeholder = U[e.dataset.p]; }); document.title = 'Deepfort Games · ' + U.h1; }
document.documentElement.classList.remove('tr');
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], H = document.documentElement;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const calmQ = matchMedia('(prefers-reduced-motion:reduce)'), tall = () => innerHeight > innerWidth * 1.15;
const A = f => (/^(yt-map|(tc|sc|sk)-fond)/.test(f) ? '/assets/' : '/assets/accueil/') + f + '.webp', T = tall();
/* ---------- les lieux ---------- */
/* le fort suit l'heure du visiteur : [début, décor], à changer ici */
const HEURES = [[6, 'jour'], [12, 'aprem'], [18, 'soir'], [21, 'nuit']];
const moment = () => { const h = new Date().getHours(); let m = 3; HEURES.forEach(([d], i) => { if (h >= d) m = i; }); return m; };
const sky = d => { const n = k => A(HEURES[k % 4][1] + (T ? '-m' : '')), i = Math.floor(d), m = d - i; return m > .99 ? [n(i + 1), n(i + 1), 0] : [n(i), n(i + 1), m]; };
const noir = d => d <= 1 ? 0 : d <= 2 ? d - 1 : d <= 3 ? 1 : 4 - d;   /* 0 en plein jour, 1 le soir et la nuit */
const one = f => () => [A(f), A(f), 0];
const fort = { k: 0, img: sky, depth: () => A(T ? 'd-fort-m' : 'd-fort'), f: T ? [.66, .3] : [.54, .4], at: T ? [.55, .3] : [.5, .4], amp: .03, glow: [1, .62, .2], dust: d => noir(d) < .8 ? [.35, .33, .2] : [.9, .7, .35] };
const SC = [fort,
  { k: 1, img: one('salle'), depth: () => A('d-salle'), f: [.505, .6], at: [.5, .46], amp: .035, glow: [1, .55, .18], dust: () => [.9, .5, .2] },
  { k: 2, img: one('yt-map'), depth: () => A('d-yt'), f: T ? [.44, .3] : [.62, .42], at: [.5, .36], amp: .011, glow: [1, .8, .25], dust: () => [0, 0, 0] },
  { k: 3, img: one('tc-fond'), depth: () => A('d-tc'), f: T ? [.18, .5] : [.42, .5], at: [.5, .5], amp: .035, glow: [1, .7, .2], dust: () => [.7, .5, .22] },
  { k: 4, img: one(T ? 'sc-fond-m' : 'sc-fond'), depth: () => A(T ? 'd-sc-m' : 'd-sc'), f: T ? [.53, .58] : [.52, .6], over: T ? .74 : .86, at: [.5, T ? .36 : .5], amp: .03, glow: [.85, .72, .4], dust: () => [.75, .78, .9] },
  { k: 5, img: one(T ? 'sk-haut' : 'sk-fond'), depth: () => A(T ? 'd-sk-m' : 'd-sk'), f: T ? [.5, .3] : [.5, .42], at: T ? [.5, .3] : [.42, .4], amp: .03, glow: [.3, .95, .9], dust: () => [.25, .75, .75] },
  fort];
let now4 = moment();
const cv = $('#w'); let W = null; const lost = () => { W = null; cv.classList.remove('on'); setTimeout(() => flatOn()); };
try { W = World(cv, SC, { lost }); } catch (e) { console.error(e); }

/* ---------- caméra ---------- */
const secs = $$('section'), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => x * x * (3 - 2 * x);
let y = scrollY, tops = [], vh = 1; const measure = () => { vh = innerHeight; tops = secs.map(s => s.offsetTop); };
let aim = [0, 0], lampAim = [.5, .4], touched = false, peek = null, dive = null, peekB = -1, dayAim = now4;
addEventListener('pointermove', e => { aim = [e.clientX / innerWidth - .5, e.clientY / innerHeight - .5]; lampAim = [e.clientX / innerWidth, e.clientY / innerHeight]; touched = true; }, { passive: true });
const zoomAt = (i, l) => i === 0 ? 3 * Math.pow(l, 1.6) : i === 1 ? .9 * ease(l) : i === 6 ? .5 * (1 - clamp(l * 1.4)) : .32 * l;
function place() { let i = 0; while (i < tops.length - 1 && y >= tops[i + 1] - .5) i++; const len = (tops[i + 1] ?? document.body.scrollHeight - vh) - tops[i], l = clamp((y - tops[i]) / (len || 1)), tr = i < 6 ? clamp((y - (tops[i + 1] - vh)) / vh) : 0; return { i, l, tr }; }
function frame(now) {
  requestAnimationFrame(frame); if (!W || document.hidden || $('#sheet').open) return; const calm = calmQ.matches;
  y += (scrollY - y) * (calm || Math.abs(scrollY - y) > vh * 3 ? 1 : .14); if (Math.abs(scrollY - y) < .3) y = scrollY;
  const p = place(), t = now / 1000; if (p.i !== seen) { if (!dive) W.R = 0; seen = p.i; } W.a = p.i; W.za = calm ? 0 : zoomAt(p.i, p.l); W.P = null;
  const sway = touched ? 0 : .22; const k = calm ? 0 : 1;
  W.mouse[0] += ((aim[0] + Math.sin(t * .35) * sway) * k - W.mouse[0]) * .06; W.mouse[1] += ((aim[1] * .7 + Math.cos(t * .27) * sway * .5) * k - W.mouse[1]) * .06;
  const la = touched ? lampAim : [.5 + .3 * Math.sin(t * .4), .42 + .1 * Math.cos(t * .5)]; W.lamp[0] += (la[0] - W.lamp[0]) * .16; W.lamp[1] += (la[1] - W.lamp[1]) * .16;
  W.lampK = [0, 6].includes(p.i) ? .35 + .75 * noir(W.day) : p.i === 1 ? 1.5 : p.i === 2 ? .2 : 1; W.shade = p.i === 2 ? .25 : p.i === 3 ? .35 : p.i === 0 && noir(W.day) < .9 ? .72 : .8;
  W.day += clamp(dayAim - W.day, 0, calm ? 1 : .006); if (W.day >= 4) W.day = dayAim = 0;
  if (dive) { const e = clamp((now - dive.t) / dive.d), P = dive.P || W.portal(p.i); W.P = P; W.b = dive.to; W.zb = zoomAt(dive.to, 0); W.R = dive.r0 + (W.full(P) - dive.r0) * e * e * (3 - 2 * e); if (e >= 1) { const to = dive.to; dive = null; jump(to); W.a = to; W.za = zoomAt(to, 0); W.R = 0; W.P = null; } }
  else if (p.tr > 0) { peek = null; const P = W.portal(p.i); W.b = p.i + 1; W.zb = zoomAt(p.i + 1, 0); W.R = calm ? (p.tr > .5 ? 9 : 0) : Math.pow(p.tr, 1.5) * W.full(P); }
  else { if (!peek && W.b !== peekB) W.R = 0; if (peek) peekB = peek.i; const to = peek && p.i === 1 ? .235 : 0; if (peek) { if (peek.now !== peek.i && W.R < .03) peek.now = peek.i; W.b = peek.now; W.zb = .1 * Math.sin(t * .5) + .1; } W.R += ((peek && peek.now !== peek.i ? 0 : to) - W.R) * (calm ? 1 : .13); if (W.R < .004) W.R = 0; if (p.i === 1 && W.R > 0) { const P = W.portal(1); W.P = [P[0], Math.min(P[1], .36)]; } }
  W.draw(now, calm);
  if (!W.ready && W.has(W.a)) { W.ready = true; cv.classList.add('on'); }
  if (p.i !== near) { near = p.i; for (const j of [p.i, p.i + 1]) if (SC[j]) W.need(j); if (p.i === 1) [2, 3, 4, 5].forEach(j => W.need(j)); }
}
let near = -1, seen = -1;
const jump = i => { arme = false; const s = secs[i]; scrollTo({ top: s.offsetTop, behavior: 'instant' }); y = scrollY; };
/* arrêt sur le menu des jeux : l'élan de la molette s'arrête à l'arrivée dans la salle ; il faut un nouveau geste (ou insister) pour continuer vers un jeu */
const PAUSE = 220, INSISTE = 1400; let arme = scrollY < innerHeight, tenu = 0, roue = 0;
const halte = () => { if (Math.abs(scrollY - tops[1]) > .5) scrollTo({ top: tops[1], behavior: 'instant' }); };
addEventListener('wheel', e => { if (e.ctrlKey || $('dialog[open]')) return; const n = performance.now(), calme = n - roue; if (e.deltaY < 0) { tenu = roue = 0; return; } if (!e.deltaY) return; roue = n;
  if (tenu && (n - tenu > INSISTE || (calme > PAUSE && n - tenu > 450))) tenu = 0;
  if (tenu) { e.preventDefault(); halte(); } }, { passive: false });
addEventListener('scroll', () => { if (scrollY < tops[1] - 8) { arme = true; return; } if (tenu && performance.now() - roue < 400) return halte(); if (!arme) return; arme = false;
  if (performance.now() - roue < 400) { tenu = performance.now(); halte(); } }, { passive: true });
/* d'un lieu à l'autre : un portail s'ouvre, sans rechargement */
async function go(i) { const p = place(); if (!W || calmQ.matches || i === p.i) { jump(i); return; } await Promise.race([W.need(i), new Promise(r => setTimeout(r, 380))]);
  if (!W.has(i)) { jump(i); return; } navigator.vibrate && navigator.vibrate(12); dive = { to: i, t: performance.now(), d: 720, r0: peek && W.R > 0 && W.b === i ? W.R : 0, P: W.P && W.R > 0 ? W.P.slice() : null }; peek = null; document.body.dataset.dive = 1; setTimeout(() => delete document.body.dataset.dive, 760); }
addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const i = secs.findIndex(s => '#' + s.id === a.getAttribute('href')); if (i < 0) return; e.preventDefault(); go(i); });
addEventListener('resize', measure); measure(); new ResizeObserver(measure).observe(document.body);

/* ---------- l'heure du fort ---------- */
if (W) W.day = now4;
/* page restée ouverte : on glisse vers l'ambiance suivante ; après une longue absence, on y va directement */
const tick = async () => { const m = moment(); if (m === now4) return; const next = (now4 + 1) % 4 === m; now4 = m; flat(); if (!W) return;
  if (next && !document.hidden) { const d = W.day, to = m || 4; W.day = to - .5; const p = W.need(0); W.day = d; await p; if (now4 === m) dayAim = to; } else { W.day = dayAim = m; W.need(0); } };
setInterval(tick, 20000); document.addEventListener('visibilitychange', tick);

/* ---------- les portes de la salle ---------- */
$$('.door').forEach(b => { const i = +b.dataset.i, show = () => { if (W) { W.need(i); peek = peek ? { ...peek, i } : { i, now: i }; } };
  b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && show()); b.addEventListener('focus', () => b.matches(':focus-visible') && show()); b.addEventListener('pointerleave', () => { if (!dive) peek = peek && { ...peek, off: 1 }; });
});
$('#doors').addEventListener('pointerleave', () => { if (!dive) setTimeout(() => { if (!$('.door:hover')) { const q = peek; if (q) { peek = null; } } }, 60); });

/* ---------- fiche d'un jeu ---------- */
const sheet = $('#sheet'); let from = null;
/* langue choisie à la main (?lang=) : on la garde dans les liens ; les pages des jeux sont en français et en anglais */
const ql = (location.search.match(/[?&]lang=([a-z]{2})/) || [])[1], Q = ql ? '?lang=' + (FR ? 'fr' : 'en') : '', HL = ql ? '#' + LG : '';
if (ql) $$('a[href^="/"]').forEach(a => { const h = a.getAttribute('href'); a.href = h + (/support|confidentialite/.test(h) ? HL : Q); });
const lg = $('#lg'); lg.value = LG; lg.onchange = () => { location.href = '/?lang=' + lg.value; };
const vt = f => document.startViewTransition && !calmQ.matches ? document.startViewTransition(f).finished : Promise.resolve(f());
function openGame(i) { const g = GAMES[i]; from = secs[i + 2].querySelector('.panel'); const head = g.cls === 'sk' ? '<h2 id="sh">Sekaiden</h2>' : from.querySelector('.ytlogo,.nm,h2').outerHTML.replace('<h2', '<h2 id="sh"');
  from.style.viewTransitionName = 'carte';
  vt(() => { from.style.viewTransitionName = ''; from.style.visibility = 'hidden'; sheet.className = g.cls + (g.tall ? ' tall' : ''); sheet.style.viewTransitionName = 'carte';
    $('#sb').innerHTML = `<div class="top">${head}<p>${esc(g.text)}</p></div><div class="cadre" style="--r:${(g.size[0] / g.size[1]).toFixed(3)}" role="group" aria-label="${esc(g.name)}"><div class="car" tabindex="0">${g.shots.map(([f, c]) => `<figure>${f.endsWith('.mp4') ? `<video src="/assets/${f}" poster="/assets/${f.replace('.mp4', '.webp')}" autoplay muted loop playsinline></video>` : `<img src="/assets/${f}" alt="${esc(c || g.name)}" width="${g.size[0]}" height="${g.size[1]}">`}${c ? `<figcaption>${esc(c)}</figcaption>` : ''}</figure>`).join('')}</div>
      <button class="fl prev" data-go="-1" aria-label="${esc(U.prec)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button class="fl next" data-go="1" aria-label="${esc(U.suiv)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      <div class="seg">${g.shots.map((_, n) => `<button data-n="${n}" aria-label="${n + 1} / ${g.shots.length}"><i><b></b></i></button>`).join('')}<button class="pp" aria-label="${esc(U.pause)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pa" d="M8 5v14M16 5v14"/><path class="pl" d="M8 5l11 7-11 7z"/></svg></button></div></div>
      <div class="bas"><p class="soon">${esc(g.soon)}</p><div class="fq"><a href="/${g.id}/${Q}">${esc(U.page)}</a><button data-d="${g.ask}">${esc(FAQ[g.ask].q)}</button></div></div>`;
    sheet.showModal(); carousel(); $('.sin').scrollTop = 0; sheet.querySelector('.x').focus({ preventScroll: true }); }).then(() => { sheet.style.viewTransitionName = ''; }); }
function closeGame() { if (!sheet.open) return; sheet.style.viewTransitionName = 'carte'; vt(() => { sheet.close(); sheet.style.viewTransitionName = ''; from.style.visibility = ''; from.style.viewTransitionName = 'carte'; }).then(() => { from.style.viewTransitionName = ''; from.querySelector('.see').focus({ preventScroll: true }); }); }
$$('.see').forEach(b => b.onclick = e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); openGame(+b.closest('section').dataset.g); });
sheet.addEventListener('cancel', e => { e.preventDefault(); closeGame(); });
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-x]')) return closeGame(); const q = e.target.closest('[data-d]'); if (q) openAsk(FAQ[+q.dataset.d].q, +q.dataset.d); });
sheet.addEventListener('keydown', e => { if (move && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1); } });
/* le cadre des photos : il défile seul, et se pilote aux flèches, aux repères, au clavier, au doigt ou en glissant */
let move = null;
function carousel() { const box = $('.cadre'), car = $('.car'), figs = [...car.children], segs = [...box.querySelectorAll('[data-n]')], pp = box.querySelector('.pp'); let cur = -1, lock = 0, timer, drag = null, moved = false;
  const left = f => f.offsetLeft - (car.clientWidth - f.offsetWidth) / 2, near = () => figs.reduce((b, f, n) => Math.abs(left(f) - car.scrollLeft) < Math.abs(left(figs[b]) - car.scrollLeft) ? n : b, 0);
  const mark = n => { if (n === cur) return; cur = n; segs.forEach((s, k) => { s.classList.toggle('on', k === n); s.classList.toggle('vu', k < n); k === n ? s.setAttribute('aria-current', 'true') : s.removeAttribute('aria-current'); }); };
  const to = n => { n = (n + figs.length) % figs.length; mark(n); lock = performance.now() + 900; car.scrollTo({ left: left(figs[n]), behavior: calmQ.matches ? 'instant' : 'smooth' }); };
  move = d => to(cur + d); mark(0);
  box.addEventListener('animationend', e => { if (e.animationName === 'plein') move(1); });
  box.addEventListener('click', e => { if (moved) { moved = false; return; } const b = e.target.closest('button'), f = e.target.closest('figure');
    if (b === pp) { const off = box.classList.toggle('stop'); pp.setAttribute('aria-label', off ? U.reprise : U.pause); } else if (b && b.dataset.go) move(+b.dataset.go); else if (b && b.dataset.n) to(+b.dataset.n); else if (f && figs.indexOf(f) !== cur) to(figs.indexOf(f)); });
  car.addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(() => { if (!drag && performance.now() > lock - 500) mark(near()); }, 130); }, { passive: true });
  car.addEventListener('dragstart', e => e.preventDefault());
  car.addEventListener('pointerdown', e => { moved = false; box.classList.add('tenu'); if (e.pointerType === 'mouse' && e.button === 0) drag = { x: e.clientX, l: car.scrollLeft, n: cur }; });
  car.addEventListener('pointermove', e => { if (!drag) return; const d = e.clientX - drag.x; if (!moved && Math.abs(d) > 5) { moved = true; car.setPointerCapture(e.pointerId); car.classList.add('main'); } if (moved) car.scrollLeft = drag.l - d; });
  const up = e => { box.classList.remove('tenu'); if (!drag) return; const d = e.clientX - drag.x, n = drag.n; drag = null; if (!moved) return; const k = near(); to(k !== n ? k : Math.abs(d) > 40 ? Math.max(0, Math.min(figs.length - 1, n - Math.sign(d))) : n); setTimeout(() => { car.classList.remove('main'); moved = false; }, 450); };
  car.addEventListener('pointerup', up); car.addEventListener('pointercancel', up); }

/* ---------- réponses dans la page : rien ne part sur Internet ---------- */
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/['’]/g, ' ').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
/* chinois, japonais, coréen : pas d'espaces fiables, on compare par paires de signes */
const CJK = /[\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}\p{sc=Hangul}ー]+/gu, pairs = s => s.replace(CJK, m => ' ' + (m.length < 2 ? m : [...m].slice(1).map((c, i) => m[i] + c).join(' ')) + ' ');
const STOP = new Set('le la les un une des de du d l je j ai mon ma mes me m tu ton ta tes est et a au aux en sur dans pour par que qui quoi ce c ca se s il elle on ne n pas plus y suis avec comment quand quel quelle quels quelles puis peut peux faire fait the jeu jeux veux voudrais mais rien tout toute fait faut dois cela avoir etre sont'.split(' '));
const SYN = { argent: 'achat', paye: 'achat', payer: 'achat', paiement: 'achat', acheter: 'achat', achete: 'achat', commande: 'achat', rembourser: 'achat', remboursement: 'achat', prix: 'gratuit', payant: 'gratuit', cout: 'gratuit', coute: 'gratuit', sauvegarde: 'progression', partie: 'progression', perdu: 'progression', perdue: 'progression', disparu: 'progression', effacee: 'progression', pub: 'publicite', pubs: 'publicite', annonces: 'publicite', telephone: 'appareils', iphone: 'appareils', android: 'appareils', ipad: 'appareils', tablette: 'appareils', telephones: 'appareils', sortie: 'sort', date: 'sort', sortira: 'sort', dispo: 'sort', disponible: 'sort', beta: 'tester', testeur: 'tester', histoire: 'parle', recu: 'recu', changer: 'changer', donnees: 'donnees', vie: 'donnees', privee: 'donnees' };
const words = s => pairs(plain(s)).split(' ').filter(w => w && !(FR && STOP.has(w))), stem = w => FR && w.length > 5 ? w.replace(/(ements?|ations?|ees?|es|er|s|e)$/, '') : w;
const toks = s => words(s).flatMap(w => FR && SYN[w] && SYN[w] !== w ? [stem(w), stem(SYN[w])] : [stem(w)]);
const tri = w => { const s = ` ${w} `, r = new Set(); for (let i = 0; i < s.length - 2; i++) r.add(s.slice(i, i + 3)); return r; };
const like = (a, b) => { if (a === b) return 1; if (a.length < 4 || b.length < 4) return 0; const x = tri(a), z = tri(b); let n = 0; x.forEach(t => z.has(t) && n++); const r = 2 * n / (x.size + z.size); return r > .5 ? r * .8 : 0; };
const DOC = FAQ.map(d => ({ ...d, qt: [...new Set(toks(d.q))], at: [...new Set(toks(d.a.join(' ')))] })), DF = {}; DOC.forEach(d => new Set([...d.qt, ...d.at]).forEach(t => DF[t] = (DF[t] || 0) + 1));
const KT = Object.entries({ achat: U.kpay, perdu: U.klost, sortie: U.kwhen }).map(([t, k]) => [t, new Set(toks(k))]), names = new Set(GAMES.flatMap(g => words(g.name).map(stem)));
function find(s) { if (FR && /(chang|nouve|neuf|autre|transf).*(telephone|portable|mobile|iphone|android|appareil|tablette|ipad)|(telephone|portable|iphone|ipad|tablette|appareil) (neuf|casse|vole|perdu)/.test(plain(s))) s += ' perdu ma progression restaurer';
  const pl = plain(s).replace(/ /g, ''), gi = GAMES.findIndex(g => pl.includes(plain(g.name).replace(/ /g, '')));
  const ws = [...new Set(toks(s))].filter(w => !names.has(w) && !(!FR && DF[w] > DOC.length * .3));
  /* sujet reconnu aux mots que les joueurs emploient (payé, perdu, quand…) */
  const n = FR ? [['', 0]] : KT.map(([t, k]) => [t, ws.filter(w => k.has(w) || [...k].some(x => like(w, x) > .5)).length]).sort((a, b) => b[1] - a[1]), su = n[0][1] ? n.filter(x => x[1] === n[0][1]).map(x => x[0]) : [];
  const r = DOC.map((d, i) => { let sc = 0; ws.forEach(w => { const idf = Math.log(1 + DOC.length / (DF[w] || 1)), m = l => l.reduce((m, t) => Math.max(m, like(w, t)), 0); sc += idf * (3 * m(d.qt) + .7 * m(d.at)); }); if (d.t && su.includes(d.t)) sc += 9; if (gi >= 0) sc = d.g === gi ? (sc || (ws.length ? 0 : 1)) * 1.6 : 0; return { d, i, sc }; }).filter(x => x.sc > 1.6 || (gi >= 0 && x.sc > .9)).sort((a, b) => b.sc - a.sc || a.d.g - b.d.g);
  return { r: r.slice(0, 4), ws }; }
const ask = $('#ask'), q = $('#q'), res = $('#res'), EX = [U.ex1, U.ex2, U.ex3]; let force = -1;
const link = s => esc(s).replace(/https?:\/\/[^\s<)）。，、]+[^\s<).,;:）。，、]/g, u => `<a href="${u}">${u.replace(/^https?:\/\//, '')}</a>`), body = a => a.map(p => `<p>${link(p)}</p>`).join('');
function show() { const s = q.value.trim(); if (!s) { res.innerHTML = `<p class="ms">${esc(U.parex)}</p><div class="sug">${EX.map(x => `<button data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>`; return; }
  const { r, ws } = find(s); if (force >= 0) { const k = r.findIndex(x => x.i === force); if (k >= 0) r.splice(k, 1); r.unshift({ d: DOC[force], i: force }); r.length = Math.min(r.length, 4); }
  const wr = id => `<a class="wr" href="/support/${id ? '?jeu=' + id : ''}${HL}">${esc(U.write)}</a>`; if (!r.length) { res.innerHTML = `<p><b>${esc(U.non)}</b></p>${wr('')}`; return; }
  const b = r[0].d, g = d => GAMES[d.g]; res.innerHTML = `<div class="best"><div class="gm"><img src="/assets/${g(b).icon}" alt="">${esc(g(b).name)}</div><h3>${esc(b.q)}</h3>${body(b.a)}${wr(g(b).id)}</div>${r.slice(1).map(x => `<details name="rep"><summary><img src="/assets/${g(x.d).icon}" alt="${esc(g(x.d).name)}">${esc(x.d.q)}</summary>${body(x.d.a)}</details>`).join('')}<p class="ms">${esc(U.trouve)}</p>`;
  if (window.Highlight && CSS.highlights) { const R = [], w = document.createTreeWalker(res.querySelector('.best'), NodeFilter.SHOW_TEXT); let n; while (n = w.nextNode()) for (const m of n.data.matchAll(/[\p{L}\d]+/gu)) if (toks(m[0]).some(t => ws.includes(t))) { const x = new Range(); x.setStart(n, m.index); x.setEnd(n, m.index + m[0].length); R.push(x); } CSS.highlights.set('mots', new Highlight(...R)); } }
function openAsk(s = '', d = -1) { q.value = s; force = d; show(); if (!ask.open) ask.showModal(); q.focus(); }
q.addEventListener('input', () => { force = -1; show(); }); $('#qf').addEventListener('submit', e => e.preventDefault());
ask.addEventListener('click', e => { if (e.target === ask || e.target.closest('[data-x]')) return ask.close(); const b = e.target.closest('[data-q]'); if (b) { force = -1; q.value = b.dataset.q; show(); q.focus(); } });
ask.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); ask.close(); } });
$('#askb').onclick = $('#askb2').onclick = () => openAsk();
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openAsk(); } });
$('#mail').onclick = async () => { const b = $('#mail'); try { await navigator.clipboard.writeText('contact@deepfortgames.com'); b.classList.add('ok'); b.lastElementChild.textContent = U.copie; setTimeout(() => { b.classList.remove('ok'); b.lastElementChild.textContent = U.copier; }, 1800); } catch (e) { getSelection().selectAllChildren(b.firstElementChild); } };

/* sans carte graphique : mêmes décors, en images fixes */
function flat() { if (W) return; const i = place().i, a = SC[i].img(now4), u = `url("${a[a[2] > .5 ? 1 : 0]}")`; if (flat.u === u) return; flat.u = u; document.body.style.backgroundImage = `linear-gradient(transparent 30%,rgba(18,8,36,.72)),${u}`; }
const flatOn = () => { if (W) return; addEventListener('scroll', () => { y = scrollY; flat(); }, { passive: true }); flat(); };
const endOn = () => document.body.classList.toggle('fin', scrollY > tops[6] - 40 + (innerWidth < 761 ? vh * .3 : 1e6)); addEventListener('scroll', endOn, { passive: true });
if (W) requestAnimationFrame(frame); else flatOn(); if (/^(localhost|127)/.test(location.hostname)) window.__w = { get W() { return W; }, go, place, find };
/* arrivée par un lien /#jeux ou /#turncore */
const ici = secs.findIndex(x => '#' + x.id === location.hash); if (ici > 0) jump(ici);
})();
