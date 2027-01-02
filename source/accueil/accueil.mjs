/* Accueil de deepfortgames.com (version 2027, 2/1/2027) : on avance dans un seul décor peint en relief, du fort jusqu'au monde de chaque jeu.
 *   textes.mjs  les textes, 16 langues          app.js    caméra, portails, fiches, recherche
 *   style.css   les styles de l'accueil         world.js  le dessin du décor (WebGL2, sans bibliothèque ; images fixes sinon)
 * Images du décor et cartes de profondeur (d-*.webp) : assets/accueil/. L'ambiance du fort suit l'heure du visiteur : HEURES dans app.js
 * et le petit script en tête de page ci-dessous (matin 6 h, après-midi 12 h, crépuscule 18 h, nuit 21 h). */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ACCUEIL, LEGENDES } from './textes.mjs';

const SHOTS = {
  turncore: ['tc-jeu_1_hub.webp', 'tc-jeu_2_mondes.webp', 'tc-jeu_3_cartes.webp', 'tc-jeu_4_ameliorations.webp', 'tc-jeu_5_coeur.webp'],
  streetcrown: ['sc-jeu_1_menu.webp', 'sc-jeu_2_personnages.webp', 'sc-jeu_3_orientation.webp', 'sc-jeu_4_partie.mp4', 'sc-jeu_5_porche.webp', 'sc-jeu_6_choix.webp'],
  sekaiden: ['sk-jeu_1_combat.webp', 'sk-jeu_2_dojo.webp', 'sk-jeu_3_equipiers.webp', 'sk-jeu_4_foret.webp', 'sk-jeu_5_gorges.webp'],
};
/* un jeu = une porte de la salle, un monde et une fiche ; q : question de la FAQ proposée sur la fiche */
const MONDES = { 'yummy-trip': { cls: 'yt', size: [1920, 1080], q: 1 }, turncore: { cls: 'tc', size: [1600, 738], q: 0 }, streetcrown: { cls: 'sc', size: [640, 1385], tall: 1, q: 2 }, sekaiden: { cls: 'sk', size: [1688, 780], q: 3 } };
/* sujets reconnus par la recherche : numéro de la question dans la FAQ de chaque jeu (même ordre dans toutes les langues) */
const SUJETS = { 'yummy-trip': { 0: 'achat', 2: 'perdu' }, turncore: { 0: 'sortie', 2: 'achat', 4: 'perdu' }, streetcrown: { 0: 'sortie', 3: 'achat', 5: 'perdu' }, sekaiden: { 0: 'sortie', 4: 'perdu' } };
const LOUPE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>';

export function accueil({ OUT, SRC, C, GAMES, LANGS, SUPPORT_UI, UR, esc, fill, orgLd }) {
  const dir = path.join(OUT, 'assets/accueil'), js = s => JSON.stringify(s).replace(/</g, '\\u003c');
  const nb = s => s.replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'), texte = s => fill(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
  const jeux = GAMES.filter(g => MONDES[g.id]), icone = g => g.icon.replace('/assets/', '');

  /* textes et réponses, un fichier par langue : chaque visiteur ne charge que la sienne */
  const data = {};
  for (const l of LANGS) {
    const fix = l === 'fr' ? nb : s => s, U = { ...ACCUEIL[l], write: SUPPORT_UI[l].write, aide: SUPPORT_UI[l].title };
    for (const k in U) U[k] = fix(U[k]);
    const faq = [], debut = [];
    jeux.forEach((g, n) => { debut.push(faq.length); g.faq[l].q.forEach(([q, ps], i) => {
      const a = [...ps]; if (i === 0 && g.id === 'yummy-trip') a.splice(3, 1, SUPPORT_UI[l].receipt);
      faq.push({ g: n, q: fix(q), a: a.map(p => fix(texte(p))), t: SUJETS[g.id][i] }); }); });
    const games = jeux.map((g, n) => { const m = MONDES[g.id], leg = (LEGENDES[l] || {})[g.id] || [];
      return { id: g.id, name: g.name, cls: m.cls, tall: m.tall, size: m.size, icon: icone(g), text: U['l' + n], soon: n ? U.soon1 : U.soon0, ask: debut[n] + m.q,
        shots: (SHOTS[g.id] || g.shots[l === 'fr' ? 'fr' : 'en']).map((f, i) => [f, leg[i] ? fix(leg[i]) : '']) }; });
    data[l] = `window.D=${js({ lang: l, ui: U, games, faq })};\n`;
  }
  const files = { ...Object.fromEntries(LANGS.map(l => [`textes-${l}.js`, data[l]])), ...Object.fromEntries(['world.js', 'app.js', 'style.css'].map(f => [f, fs.readFileSync(path.join(SRC, 'accueil', f), 'utf8')])) };
  fs.mkdirSync(dir, { recursive: true });
  for (const [f, s] of Object.entries(files)) fs.writeFileSync(path.join(dir, f), s);
  const v = crypto.createHash('sha1').update(Object.values(files).join('')).digest('hex').slice(0, 8);   /* change l'adresse des fichiers à chaque nouvelle version */

  const F = ACCUEIL.fr, t = k => `data-t="${k}">${esc(nb(F[k]))}`, desc = 'Deepfort Games, studio indépendant de jeux mobiles à Lyon. Entre dans le fort et découvre Yummy Trip, Turncore, Streetcrown et Sekaiden.';
  const nom = g => g.id === 'yummy-trip' ? '<h2 class="ytlogo" translate="no" aria-label="Yummy Trip"><span class="y">Yummy</span><span class="t">Trip</span></h2>'
    : g.id === 'sekaiden' ? `<h2 ${t('skh')}</h2>` : `<div class="nm"><img src="${g.icon}" alt="" width="96" height="96" loading="lazy"><h2 translate="no">${esc(g.name)}</h2></div>`;
  const monde = (g, n) => `<section id="${g.id}" data-s="${n + 2}" data-g="${n}"><div class="pin"><article class="panel ${MONDES[g.id].cls}">
  ${nom(g)}
  <p ${t(MONDES[g.id].cls)}</p>${n ? '' : `
  <ul><li><b>17</b> <span ${t('pays')}</span></li><li><b>85</b> <span ${t('restos')}</span></li><li><b>2\u00a0550</b> <span ${t('niveaux')}</span></li></ul>`}
  <a class="see" href="/${g.id}/" ${t('voir')}</a>
</article></div></section>`;

  fs.writeFileSync(path.join(OUT, 'index.html'), `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Deepfort Games · studio de jeux mobiles</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#1A1030">
<link rel="canonical" href="${esc(C.baseUrl)}/">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(C.baseUrl)}/">
<meta property="og:title" content="Deepfort Games · studio de jeux mobiles">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(C.baseUrl)}/assets/accueil/partage.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/logo-deepfort.webp">
<link rel="preload" href="/assets/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>(function(){var d=document.documentElement,L=${js(LANGS)},q=(location.search.match(/[?&]lang=([a-z]{2})/)||[])[1],n=(navigator.language||'fr').slice(0,2).toLowerCase(),l=L.indexOf(q)>=0?q:L.indexOf(n)>=0?n:'en',h=new Date().getHours();
window.DL=l;d.lang=l;if(l==='ar')d.dir='rtl';if(l!=='fr')d.classList.add('tr');if('pl tr ru ar hi ja ko zh'.indexOf(l)>=0)d.classList.add('alt');
d.style.setProperty('--fond','url('+location.origin+'/assets/accueil/'+(h<6||h>=21?'nuit':h<12?'jour':h<18?'aprem':'soir')+'-s.webp)')})()</script>
<style>${Object.keys(UR).map(s => `@font-face{font-family:Inter;font-weight:100 900;font-display:swap;src:url(/assets/inter-${s}.woff2) format('woff2');unicode-range:${UR[s]}}`).join('')}</style>
<link rel="stylesheet" href="/assets/accueil/style.css?v=${v}">
${orgLd}
</head>
<body>
<a class="skip" href="#jeux" ${t('skip')}</a>
<canvas id="w" aria-hidden="true"></canvas>
<header>
  <a class="brand" href="#fort"><img src="/assets/logo-deepfort.webp" alt="" width="640" height="504"><span>Deepfort Games</span></a>
  <nav aria-label="Menu"><a href="#jeux" ${t('jeux')}</a><a href="#studio" ${t('studio')}</a></nav>
  <label class="lang"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.6 6 3.6 9S15 18 12 21c-3-3-3.6-6-3.6-9S9 6 12 3z"/></svg><select id="lg" aria-label="Langue / Language">${LANGS.map(l => `<option value="${l}" lang="${l}">${esc(SUPPORT_UI[l].name)}</option>`).join('')}</select></label>
  <button class="ask" id="askb" aria-haspopup="dialog" data-l="poser" aria-label="${esc(F.poser)}">${LOUPE}<span ${t('poser')}</span><kbd>Ctrl K</kbd></button>
</header>
<main>
<section id="fort" data-s="0"><div class="pin">
  <div class="hero">
    <h1 ${t('h1')}</h1>
    <p ${t('lead')}</p>
    <a class="go" href="#jeux" ${t('entrer')}</a>
  </div>
</div></section>

<section id="jeux" data-s="1"><div class="pin">
  <div class="hall">
    <h2 ${t('envie')}</h2>
    <div class="doors" id="doors">${jeux.map((g, n) => `<a class="door" href="#${g.id}" data-i="${n + 2}"><img src="${g.icon}" alt="" width="84" height="84"><b ${t('w' + n)}</b><span translate="no">${esc(g.name)}</span></a>`).join('')}</div>
  </div>
</div></section>

${jeux.map(monde).join('\n\n')}

<section id="studio" data-s="${jeux.length + 2}"><div class="end">
  <div class="st"><h2 ${t('sth')}</h2>
    <p ${t('stp')}</p>
    <dl>${[1, 2, 3].map(n => `<div><dt ${t('v' + n)}</dt><dd ${t(`v${n}p`)}</dd></div>`).join('')}</dl></div>
  <div class="hp"><h2 ${t('qh')}</h2><p ${t('qp')}</p>
    <button class="big" id="askb2" aria-haspopup="dialog" ${t('ex0')}</button>
    <a class="ecrire" href="/support/" ${'data-t="write">' + esc(SUPPORT_UI.fr.write)}</a>
    <button class="mail" id="mail"><span>${esc(C.email)}</span><b ${t('copier')}</b></button></div>
  <footer>
    <div class="liens">${jeux.map(g => `<a href="/${g.id}/">${esc(g.name)}</a>`).join('')}<a href="/studio/" ${t('studio')}</a><a href="/support/" data-t="aide">${esc(SUPPORT_UI.fr.title)}</a><a href="/mentions-legales/" ${t('legal')}</a></div>
    <div class="liens"><span ${t('confid')}</span>${jeux.filter(g => g.privacy).map(g => `<a href="/${g.id}/confidentialite/">${esc(g.name)}</a>`).join('')}</div>
    <span dir="ltr">© 2027 ${esc(C.studio)} · ${esc(C.societe_court)}</span></footer>
</div></section>
</main>

<dialog id="sheet" aria-labelledby="sh"><div class="sin"><div id="sb"></div></div><button class="x" data-x ${t('fermer')}</button></dialog>

<dialog id="ask" aria-label="${esc(F.poser)}" data-l="poser"><form id="qf" method="dialog">${LOUPE}<input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="${esc(F.place)}" data-p="place" aria-label="${esc(F.place)}"><button type="button" data-x ${t('fermer')}</button></form>
  <div id="res" aria-live="polite"></div></dialog>
<script>['textes-'+DL,'world','app'].forEach(function(f){var s=document.createElement('script');s.src='/assets/accueil/'+f+'.js?v=${v}';s.async=false;s.onerror=function(){document.documentElement.classList.remove('tr')};document.body.appendChild(s)})</script>
</body>
</html>
`);
}
