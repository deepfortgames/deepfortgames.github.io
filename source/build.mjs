#!/usr/bin/env node
/* Site du studio Deepfort Games (deepfortgames.com, GitHub Pages). Seule source du site : ce dossier source/.
 *   node source/build.mjs        (Node 18 ou plus, aucune dépendance)
 * Écrit les pages HTML à la racine du dépôt ; les images et polices sont dans assets/ (fichiers fixes).
 * Pages : accueil du studio, une page par jeu (GAMES), politique de confidentialité par jeu (16 langues),
 * « Aide et contact » commun (/support/, 16 langues : FAQ du jeu + formulaire Web3Forms), mentions légales, 404.
 * Style (V4, 2/12/2026, demande d'Aurélien) : surfaces pleines, plus de « liquid glass » ; le studio a son propre décor
 * (ciel chaud animé qui contraste avec le logo gris-bleu ; animations coupées si « mouvement réduit »), chaque jeu garde son univers sur sa page.
 * Les valeurs entre crochets de config.json (société, téléphone…) ne s'affichent pas tant qu'elles ne sont pas remplies.
 *
 * Adresses à ne pas changer (utilisées par les jeux et les stores) :
 *   /support/?jeu=yummy-trip&v=…&p=…&id=…&lang=…   (lien « Aide et contact » du jeu)
 *   /yummy-trip/confidentialite/                     (politique déclarée sur les stores)
 *   /yummy-trip/support/                             (ancienne adresse, redirige vers /support/)
 *   /app-ads.txt                                     (AdMob) */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRIVACY as YT_PRIVACY } from './textes/yummy-trip-confidentialite.mjs';
import { SUPPORT as YT_FAQ } from './textes/yummy-trip-faq.mjs';
import { TC_PRIVACY, TC_FAQ, SC_PRIVACY, SC_FAQ, MANQUANTES } from './textes/langues/index.mjs';
import { PRIVACY as SK_PRIVACY } from './textes/sekaiden-confidentialite.mjs';
import { CONDITIONS as SK_CONDITIONS, GARANTIE, MEDIATEUR_ATTENTE } from './textes/sekaiden-conditions.mjs';
import { FAQ as SK_FAQ } from './textes/sekaiden-faq.mjs';
import { SUPPORT_UI } from './textes/support-ui.mjs';

const SRC = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(SRC, '..');
const A = path.join(OUT, 'assets');
const C = JSON.parse(fs.readFileSync(path.join(SRC, 'config.json'), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const filled = v => !!v && !/^\[.*\]$/.test(v);
const mail = filled(C.email) ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : '';
/* « Deepfort Games ({{SOCIETE}}) » devient « Deepfort Games » tant que la société n'est pas remplie */
const fill = s => (filled(C.societe_court) ? s.replace(/\{\{SOCIETE\}\}/g, esc(C.societe_court)) : s.replace(/\s*[(（]\{\{SOCIETE\}\}[)）]/g, '').replace(/\{\{SOCIETE\}\}/g, esc(C.studio)))
  .replace(/\{\{EMAIL\}\}/g, mail || esc(C.studio));
const linkify = s => s.replace(/https?:\/\/[^\s<)]+[^\s<).,;:]/g, u => `<a href="${u}" rel="noopener">${u.replace(/^https?:\/\//, '')}</a>`);
const has = f => fs.existsSync(path.join(A, f));
const T = (fr, en) => `<span class="fr-only">${fr}</span><span class="en-only">${en}</span>`;
const LANGS = ['fr', 'en', 'es', 'pt', 'de', 'it', 'nl', 'pl', 'tr', 'ru', 'ar', 'hi', 'id', 'ja', 'ko', 'zh'];
/* textes en français et anglais seulement : les autres langues reprennent l'anglais (nom de langue repris de Yummy Trip) */

/* ---------- les jeux ----------
   Pour ajouter un jeu : une entrée ici (statut 'sorti' ou 'bientot'), ses images dans assets/,
   et, quand il sort, sa FAQ et sa politique dans textes/ (même forme que Yummy Trip). */
const shotsOf = (prefix, l) => fs.readdirSync(A).filter(f => f.startsWith(`${prefix}-${l}_`) && /\.(jpg|png|webp)$/.test(f)).sort().slice(0, 6);
const GAMES = [
  {
    id: 'yummy-trip', name: 'Yummy Trip', statut: 'sorti', soon: true, /* soon : pas encore sur les stores, badge « Bientôt » sur la carte */
    icon: has('yummy-trip-icone.png') ? '/assets/yummy-trip-icone.png' : '',
    shots: { fr: shotsOf('yt', 'fr'), en: shotsOf('yt', 'en') },
    genre: T('Cuisine · Gestion du temps', 'Cooking · Time management'),
    line: T('Du chariot à hot-dogs de New York aux grandes tables du monde entier : cuisine, sers et gagne tes pourboires dans 85 restaurants.', 'From a New York hot dog cart to the world’s finest tables: cook, serve and earn tips in 85 restaurants.'),
    play: C.play_url, appstore: C.appstore_url,
    faq: YT_FAQ, privacy: YT_PRIVACY,
  },
  { id: 'turncore', name: 'Turncore', statut: 'bientot', page: true, icon: '/assets/tc-icon.webp', cls: 'tcc', cover: '/assets/tc-jeu_1_hub.webp', faq: TC_FAQ, privacy: TC_PRIVACY,
    genre: T('Tower defense', 'Tower defense'),
    line: T('Un tower defense plein d’engrenages et d’étincelles, en fabrication.', 'A tower defense game full of gears and sparks, in the works.') },
  { id: 'streetcrown', name: 'Streetcrown', statut: 'bientot', page: true, icon: '/assets/sc-icon.webp', cls: 'scc', cover: '/assets/sc-fond.webp',
    genre: T('Histoire à choix', 'Choice-driven story'),
    line: T('À la rue, sans un sou : à toi de remonter jusqu’au sommet. Chaque choix compte.', 'Broke and on the street: climb your way back to the top. Every choice counts.'),
    faq: SC_FAQ, privacy: SC_PRIVACY },
  { id: 'sekaiden', name: 'Sekaiden', statut: 'bientot', page: true, icon: '/assets/sk-icon.webp', cls: 'skc', cover: '/assets/sk-couverture.webp',
    genre: T('Jeu de rôle · Pixel art', 'Role-playing game · Pixel art'),
    line: T('Éveille ton aura, forme ton équipe et pars à l’aventure dans un monde en pixel art.', 'Awaken your aura, build your team and set off on an adventure in a pixel art world.'),
    faq: SK_FAQ, privacy: SK_PRIVACY, conditions: SK_CONDITIONS },
];
const RELEASED = GAMES.filter(g => g.statut === 'sorti');
/* jeux présents dans « Aide et contact » : ceux qui ont une FAQ (sortis ou à venir) */
const HELP = GAMES.filter(g => g.faq);
const WITH_PRIVACY = GAMES.filter(g => g.privacy);

/* ---------- styles ---------- */
const UR = { latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
  cyrillic: 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116' };
const CSS = `${Object.keys(UR).map(s => `@font-face{font-family:Inter;font-weight:100 900;font-display:swap;src:url(/assets/inter-${s}.woff2) format('woff2');unicode-range:${UR[s]}}`).join('')}
@font-face{font-family:'Barlow SC';font-weight:600;font-display:swap;src:url(/assets/barlow-sc-600.woff2) format('woff2')}@font-face{font-family:'Barlow SC';font-weight:700;font-display:swap;src:url(/assets/barlow-sc-700.woff2) format('woff2')}@font-face{font-family:'Barlow SC';font-weight:800;font-display:swap;src:url(/assets/barlow-sc-800.woff2) format('woff2')}
@font-face{font-family:'YT Logo';font-weight:700;font-display:swap;src:url(/assets/fredoka-700.woff2) format('woff2')}
:root{--bg:#0D141F;--s1:#151F2E;--s2:#1C283A;--line:rgba(190,210,240,.12);--tx:#EEF3FA;--mu:#A7B5C9;--amber:#FFB547;--amber2:#F08A1C;--steel:#9DB8DC;
  --ff:Inter,system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans',sans-serif;color-scheme:dark}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;color:var(--tx);font:16.5px/1.6 var(--ff);background:var(--bg);overflow-x:clip;-webkit-font-smoothing:antialiased}
a{color:var(--steel)}img{max-width:100%;height:auto}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
h1,h2,h3{font-weight:800;line-height:1.08;letter-spacing:-.03em;margin:0}
h1{font-size:clamp(34px,5.6vw,62px)}h2{font-size:clamp(26px,3.4vw,38px)}h3{font-size:clamp(20px,2.2vw,24px)}
p{margin:0}.mu{color:var(--mu)}
.eyebrow{display:block;font:700 13px/1 var(--ff);letter-spacing:.14em;text-transform:uppercase;color:var(--amber);margin-bottom:14px}
/* décor du studio : montagne et porte du fort, en haut de page, fondu vers le fond */
.scene{position:absolute;inset:0 0 auto;height:var(--sh,520px);z-index:-1;overflow:hidden;
  background:linear-gradient(160deg,var(--k1),var(--k2) 35%,var(--k3) 65%,var(--k4));background-size:220% 220%;animation:sky 22s ease-in-out infinite alternate}
:root{--k1:#FFB93D;--k2:#FF7A3D;--k3:#FF4F7B;--k4:#8B3DFF}
@keyframes sky{from{background-position:0% 0%}to{background-position:100% 100%}}
.scene{position:fixed;inset:0;height:auto;--sh:100vh;background:#1A1030;animation:none}
.scene .img{position:absolute;inset:-4%;background:url(/assets/studio-fond.webp) 50% 100%/cover no-repeat;animation:kb 48s ease-in-out infinite alternate;transform-origin:50% 70%}
@keyframes kb{from{transform:scale(1) translate(0,0)}to{transform:scale(1.09) translate(-1.5%,-1%)}}
@media (max-width:700px) and (orientation:portrait){.scene .img{background-image:url(/assets/studio-fond-m.webp)}}
.scene .shade{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(20,12,38,.55),rgba(20,12,38,.18) 40%,rgba(20,12,38,.12) 75%,rgba(20,12,38,.35))}
.scene .mist{position:absolute;left:-30%;width:160%;height:28%;bottom:var(--b);background:radial-gradient(closest-side,rgba(230,210,255,var(--o)),transparent);filter:blur(30px);animation:mist var(--d) ease-in-out infinite alternate}
@keyframes mist{from{transform:translateX(-8%)}to{transform:translateX(8%)}}
.scene .tw{position:absolute;width:var(--s);height:var(--s);border-radius:50%;background:#fff;box-shadow:0 0 12px 3px rgba(200,170,255,.9);animation:tw var(--d) ease-in-out infinite;animation-delay:var(--dl);opacity:0}
@keyframes tw{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:.9;transform:scale(1)}}
.scene .orb{position:absolute;border-radius:50%;filter:blur(50px);opacity:.55;animation:orb 26s ease-in-out infinite alternate}
.scene .o1{width:46vw;height:46vw;left:-12vw;top:-14vw;background:#FFE27A}
.scene .o2{width:40vw;height:40vw;right:-10vw;top:10%;background:#FF3D8B;animation-duration:31s;animation-delay:-8s}
.scene .o3{width:36vw;height:36vw;left:30%;bottom:-16vw;background:#6C3BFF;animation-duration:35s;animation-delay:-14s}
@keyframes orb{to{transform:translate(8vw,6vw) scale(1.15)}}
.scene .cl{position:absolute;left:0;height:var(--h);width:calc(var(--h)*3.2);border-radius:999px;background:#fff;opacity:var(--o);
  animation:cloud var(--d) linear infinite;animation-delay:var(--dl)}
.scene .cl::before,.scene .cl::after{content:'';position:absolute;border-radius:50%;background:inherit}
.scene .cl::before{width:calc(var(--h)*1.3);height:calc(var(--h)*1.3);left:18%;bottom:30%}
.scene .cl::after{width:calc(var(--h)*1.8);height:calc(var(--h)*1.8);left:42%;bottom:20%}
@keyframes cloud{from{transform:translateX(-40vw)}to{transform:translateX(120vw)}}
.scene .sp{position:absolute;bottom:-20px;width:var(--s);height:var(--s);border-radius:50%;background:#FFF6D6;box-shadow:0 0 10px 2px rgba(255,236,170,.9);
  animation:rise var(--d) linear infinite;animation-delay:var(--dl);opacity:0}
@keyframes rise{0%{transform:translate(0,0);opacity:0}10%{opacity:.95}80%{opacity:.7}100%{transform:translate(var(--x),calc(var(--sh,520px) * -1));opacity:0}}
.scene .gem{position:absolute;width:var(--s);height:var(--s);border:3px solid rgba(255,255,255,.75);border-radius:22%;background:rgba(255,255,255,.14);
  animation:gem var(--d) ease-in-out infinite alternate;animation-delay:var(--dl)}
@keyframes gem{from{transform:translateY(0) rotate(45deg)}to{transform:translateY(-26px) rotate(135deg)}}
.scene .wave{position:absolute;left:0;bottom:-1px;width:200%;height:90px;animation:wave 18s linear infinite}
.scene .wave.w2{height:70px;opacity:.5;animation-duration:12s;animation-direction:reverse}
@keyframes wave{to{transform:translateX(-50%)}}
.flat .scene .wave{height:60px}.flat .scene .wave.w2{height:46px}
@media (prefers-reduced-motion:reduce){.scene,.scene *{animation:none!important}.scene .sp,.scene .tw{display:none}.hero .logo{animation:none!important}}
/* barre du haut */
.nav{position:sticky;top:0;z-index:30;background:#0D141F;border-bottom:1px solid var(--line)}

.nav .bar{max-width:1120px;margin:0 auto;display:flex;align-items:center;gap:4px;padding:10px 20px;min-height:62px}
.brand{display:flex;align-items:center;gap:10px;color:var(--tx);text-decoration:none;font-weight:800;font-size:16.5px;letter-spacing:-.02em;margin-right:auto}
.brand img{height:36px;width:auto}
.nav a.lk{color:var(--tx);text-decoration:none;font-weight:600;font-size:14.5px;padding:9px 13px;border-radius:10px}
.nav a.lk:hover{background:rgba(255,255,255,.07)}.nav a.lk.on{color:var(--amber)}
.lang{display:flex;gap:2px;margin-left:6px;padding:3px;border-radius:10px;background:rgba(255,255,255,.06);font:700 12px/1 var(--ff)}
.lang a{color:var(--mu);text-decoration:none;padding:7px 9px;border-radius:8px}
.lang a.on{background:var(--tx);color:var(--bg)}
@media (max-width:640px){.brand span{display:none}.nav a.lk{padding:9px 8px;font-size:14px}}
.nav a.lk{white-space:nowrap}@media (max-width:480px){.nav .xl{display:none}}
/* boutons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;font:700 15.5px/1 var(--ff);text-decoration:none;padding:15px 22px;border-radius:12px;border:0;cursor:pointer;transition:transform .15s,background .15s,box-shadow .15s}
.btn:hover{transform:translateY(-1px)}
.btn.p{background:linear-gradient(180deg,var(--amber),var(--amber2));color:#2A1503;box-shadow:0 10px 28px -12px rgba(240,138,28,.8)}
.btn.s{background:var(--s2);color:var(--tx);box-shadow:inset 0 0 0 1px var(--line)}.btn.s:hover{background:#243349}
.row{display:flex;flex-wrap:wrap;gap:12px}
.store{display:inline-flex;align-items:center;gap:12px;padding:10px 20px 10px 16px;border-radius:12px;background:#000;color:#fff;text-decoration:none;min-width:190px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.22)}
.store svg{width:26px;height:26px;flex:none}
.store small{display:block;font:600 11px/1.2 var(--ff);color:rgba(255,255,255,.7)}
.store b{display:block;font:700 17px/1.15 var(--ff);letter-spacing:-.01em}
main{padding:0 0 40px}
.card{background:var(--s1);border:1px solid var(--line);border-radius:20px}
.sec{padding:56px 0 0}.home .sec#jeux{padding-top:8px}.sec>h2{margin-bottom:8px}.sec>.mu{margin-bottom:26px;max-width:640px}
/* accueil */
.hero{min-height:calc(min(760px,92svh) - 62px);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;text-align:center;padding:7vh 0 60px}
.hero .logo{width:min(250px,56vw);margin:0 auto 22px;display:block;filter:drop-shadow(0 18px 26px rgba(60,10,40,.45));animation:float 6s ease-in-out infinite}
@keyframes float{50%{transform:translateY(-10px)}}
.hero h1{max-width:820px;color:#fff;text-shadow:0 4px 24px rgba(20,8,40,.7)}
.hero p{max-width:580px;margin:18px auto 30px;font-size:clamp(17px,2vw,19px);color:#F1EAFF;font-weight:550;text-shadow:0 2px 14px rgba(20,8,40,.85)}
.hero .btn.p{background:#0D141F;color:#fff;box-shadow:0 12px 30px -10px rgba(40,10,40,.6)}.hero .btn.s{background:#fff;color:#0D141F;box-shadow:none}
.hero .row{justify-content:center}
.games{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,440px),1fr));gap:22px}
.gc{display:flex;flex-direction:column;overflow:hidden;text-decoration:none;color:var(--tx);transition:transform .18s,border-color .18s}
a.gc:hover{transform:translateY(-3px);border-color:rgba(255,181,71,.45)}
.gc .cover{aspect-ratio:16/9;background:var(--s2);overflow:hidden}.gc .cover img{display:block;width:100%;height:100%;object-fit:cover}
.gc .body{padding:20px 22px 22px;display:flex;flex-direction:column;gap:10px;flex:1}
.gc .hd{display:flex;align-items:center;gap:14px}.gc .hd img{width:52px;height:52px;border-radius:13px}
.gc .hd small{display:block;color:var(--mu);font-size:13.5px;font-weight:600;margin-top:3px}
.gc .go{margin-top:auto;padding-top:6px;font-weight:700;color:var(--amber)}
.gc.soon{border-style:dashed;justify-content:center;align-items:center;text-align:center;padding:40px 26px;min-height:280px;background:transparent}
.gc.soon .door{width:54px;height:66px;border-radius:27px 27px 4px 4px;background:linear-gradient(var(--amber),var(--amber2));opacity:.85;margin-bottom:16px;box-shadow:0 0 40px rgba(255,181,71,.35)}
.studio{display:grid;grid-template-columns:1.2fr 1fr;gap:22px}
.studio .card{padding:30px 32px}.studio h3{margin-bottom:10px}
.vals{display:grid;gap:14px;margin:0;padding:0;list-style:none}
.vals li{display:flex;gap:12px;color:var(--mu)}.vals li b{color:var(--tx);display:block}
.vals li::before{content:'';flex:none;width:10px;height:10px;margin-top:8px;border-radius:3px;background:var(--amber);transform:rotate(45deg)}
.help{display:flex;flex-wrap:wrap;align-items:center;gap:18px 28px;padding:28px 32px}
.help>div{flex:1 1 320px}.help h3{margin-bottom:6px}
@media (max-width:860px){.studio{grid-template-columns:1fr}.studio .card,.help{padding:24px 22px}.sec{padding-top:48px}}
/* pages du studio (accueil, studio, aide, confidentialité, mentions) : fond illustré (fort Deepfort au crépuscule) sous le ciel animé */
.home,.flat{--bg:#1A1030;--s1:#1E1436;--s2:#2A1E48;--line:rgba(220,200,255,.14);--mu:#BDB2D3}
.home body,.flat body{position:relative;background:#1A1030}
.home .nav,.flat .nav{background:#140C26}
.head h1,.head p,.home .sec>h2,.home .sec>.mu,.home .sec>.eyebrow,.flat main>.wrap>h1,.flat main>.wrap>p{text-shadow:0 2px 14px rgba(20,8,40,.9),0 0 3px rgba(20,8,40,.6)}.head .mu,.home .sec>.mu{color:#E4DAF6}
.home .card,.flat .card{box-shadow:0 20px 40px -20px rgba(0,0,0,.6)}
/* page d'un jeu : reprend la direction artistique du jeu (Yummy Trip : carte du monde, bandeaux rouges, cartes crème, boutons jaunes, police Fredoka) */
.game body{background:#53A6CA;color:#3A2414}
.ybg{position:absolute;inset:0 0 auto;height:1150px;z-index:-1;background:url(/assets/yt-map.webp) 50% 0/cover no-repeat}
.ybg::after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(83,166,202,0) 65%,#53A6CA)}
@media (max-width:860px){.ybg{height:900px}}
.game .nav{background:linear-gradient(#EE6A3C,#D9472A);border-bottom:0;box-shadow:0 4px 0 #A8321D}
.game .nav a.lk.on{color:#FFE27A}.game .lang{background:rgba(0,0,0,.18)}.game .lang a{color:#FFE3D6}.game .lang a.on{background:#fff;color:#C33A22}
.yt-f{font-family:'YT Logo',var(--ff);font-weight:700;letter-spacing:0}
.crumb{display:inline-flex;gap:8px;align-items:center;margin:22px 0 0;padding:10px 16px;border-radius:14px;background:rgba(25,22,20,.82);color:#fff;text-decoration:none;font-weight:700;font-size:14.5px}
.gh{position:relative;margin-top:18px;display:grid;grid-template-columns:1.3fr .7fr;align-items:end;gap:0}
.gh .txt{background:#FFFBF2;border-radius:28px;padding:40px 44px 40px;box-shadow:0 6px 0 #E8D6B0,0 24px 50px -20px rgba(0,0,0,.45);align-self:center}
.gh .txt p{margin:18px 0 26px;font-size:clamp(17px,2vw,19px);color:#6B4A2E;max-width:540px}
.gh .chef{display:block;width:auto;height:440px;margin:0 auto -22px -30px;filter:drop-shadow(0 16px 26px rgba(0,0,0,.35))}
@media (max-width:860px){.gh{grid-template-columns:1fr;text-align:center}.gh .txt{padding:30px 22px 28px;order:2}.gh .txt p{margin-left:auto;margin-right:auto}.gh .row{justify-content:center}.gh .txt{position:relative;z-index:2}.gh .chef{height:250px;margin:0 auto -30px;position:relative;z-index:1}}
.ytlogo{display:inline-flex;flex-direction:column;align-items:center;font-family:'YT Logo',var(--ff);font-weight:700;line-height:.9;letter-spacing:0;font-size:clamp(56px,8vw,92px)}
.ytlogo .y{color:#FFC43A;background:linear-gradient(#FFF6BE 6%,#FFD04A 45%,#F5901E 90%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 .05em 0 #5A2608) drop-shadow(.03em 0 0 #5A2608) drop-shadow(-.03em 0 0 #5A2608) drop-shadow(0 -.03em 0 #5A2608) drop-shadow(0 .14em .14em rgba(0,0,0,.4))}
.ytlogo .t{margin-top:-.04em;padding:.06em .42em .1em;font-size:.6em;letter-spacing:.05em;color:#fff;background:linear-gradient(#FF7B57,#D8412F);border-radius:.32em;rotate:-4deg;box-shadow:inset 0 .05em 0 rgba(255,255,255,.4),0 .08em 0 #8E2217,0 .16em .22em rgba(0,0,0,.35)}
.stats{position:relative;z-index:2;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:22px}
.stat{padding:20px 20px 18px;background:#FFFBF2;border-radius:22px;box-shadow:0 5px 0 #E8D6B0,0 16px 30px -16px rgba(0,0,0,.4);text-align:center}
.stat b{display:block;font-size:40px;line-height:1;margin-bottom:8px;color:#D9472A}
.stat span{color:#6B4A2E;font-size:15px;line-height:1.4;display:block;font-weight:500}
@media (max-width:860px){.stats{grid-template-columns:1fr 1fr}}
.ysec{margin-top:34px;background:#FFFBF2;border-radius:28px;overflow:hidden;box-shadow:0 6px 0 #E8D6B0,0 24px 50px -20px rgba(0,0,0,.45)}
.ysec .band{background:linear-gradient(#EE6A3C,#D9472A);padding:18px 24px;text-align:center}
.ysec .band h2{color:#fff;font-size:clamp(26px,3.6vw,40px);line-height:1.1;text-shadow:0 3px 0 #7A2412}
.ysec .in{padding:24px 26px 28px}.ysec .in>p{color:#6B4A2E;max-width:760px;margin:0 auto 22px;text-align:center;font-size:17px}
.shots{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.shots img{display:block;width:100%;border-radius:16px;box-shadow:0 4px 0 #E8D6B0}
@media (max-width:860px){.shots{grid-template-columns:1fr 1fr}}@media (max-width:520px){.shots{grid-template-columns:1fr}.ysec .in{padding:18px 14px 22px}}
.ybtns{display:flex;flex-wrap:wrap;justify-content:center;gap:14px}
.ybtn{display:inline-flex;align-items:center;gap:10px;padding:15px 24px;border-radius:18px;text-decoration:none;font-size:19px;color:#3A2414;background:linear-gradient(#FFE27A,#FFC531);box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 5px 0 #D99A12;transition:transform .12s}
.ybtn:hover{transform:translateY(-2px)}.ybtn.alt{background:linear-gradient(#fff,#F3E6C8);box-shadow:inset 0 2px 0 #fff,0 5px 0 #CDB88C}
.game footer{background:rgba(25,22,20,.92);border-top:0}
/* carte Turncore sur l'accueil */
.gc .cover{position:relative}.soonb{position:absolute;top:12px;left:12px;font:800 15px/1 'Barlow SC',var(--ff);letter-spacing:.06em;text-transform:uppercase;color:#2A1406;background:linear-gradient(#FFD06A,#F2A03A 55%,#D97A1E);border:2px solid #8A4A12;padding:7px 12px 6px;border-radius:10px;box-shadow:0 3px 0 #5A2C08}
/* page Turncore : ambiance du jeu seulement (le jeu n'est pas figé) : forge, laiton, braises, bandeaux rouges, boutons or, Barlow Semi Condensed */
.tcg body{position:relative;min-height:100vh;background:#0167DC;color:#FFF7EA}
.tbg{position:absolute;inset:0;z-index:-1;overflow:hidden;background:#0167DC url(/assets/tc-fond.webp) 50% 100%/cover no-repeat}
@media (max-width:600px){.tbg{background-size:auto 1150px}}
.tbg .cl{position:absolute;width:var(--w,260px);height:calc(var(--w,260px) * .32);border-radius:999px;background:#fff;opacity:.9;filter:blur(2px);box-shadow:calc(var(--w,260px) * .22) calc(var(--w,260px) * -.1) 0 calc(var(--w,260px) * .02) #fff,calc(var(--w,260px) * -.2) calc(var(--w,260px) * -.05) 0 calc(var(--w,260px) * -.02) #fff;animation:drift var(--t,80s) linear infinite;animation-delay:var(--dl,0s)}
@keyframes drift{from{translate:-30vw 0}to{translate:130vw 0}}
.tbg .hills{position:absolute;left:0;right:0;bottom:0;width:100%;height:min(520px,60%)}
.tbg .bolt{position:absolute;width:var(--w,180px);filter:drop-shadow(0 0 6px #7FE4FF) drop-shadow(0 0 16px #3AA8FF);opacity:0;animation:zap var(--t,4.5s) steps(1) infinite;animation-delay:var(--dl,0s)}
@keyframes zap{0%,8%,14%{opacity:1}4%,11%,18%,100%{opacity:0}}

.tbg .gr{position:absolute;filter:drop-shadow(0 10px 18px rgba(20,40,80,.35));animation:spin var(--d,40s) linear infinite}
.tbg .gr.r{animation-direction:reverse}
@keyframes spin{to{rotate:360deg}}
.tbg .em{position:absolute;bottom:-10px;width:var(--s,6px);height:var(--s,6px);border-radius:50%;background:radial-gradient(circle,#FFFFFF,#9BEBFF 40%,rgba(60,170,255,0) 70%);animation:tcrise var(--t,9s) linear infinite;animation-delay:var(--dl,0s);opacity:0}
@keyframes tcrise{0%{transform:translate(0,0);opacity:0}10%{opacity:1}80%{opacity:.9}100%{transform:translate(var(--x,30px),-105vh);opacity:0}}
.tcg .nav{background:linear-gradient(#3D2C24,#2A1E1A);border-bottom:2px solid #5B3F2A;box-shadow:0 3px 0 #170C08}
.tcg .nav a.lk.on{color:#F3CF7A}.tcg .lang{background:rgba(0,0,0,.3)}.tcg .lang a{color:#E6CFAE}.tcg .lang a.on{background:linear-gradient(#F0B54E,#C9802A);color:#2A1608}
.bsc{font-family:'Barlow SC',var(--ff);font-weight:800;letter-spacing:.01em}
.plate{background:linear-gradient(180deg,#3D2C24,#2A1E1A);border:2px solid #5B3F2A;box-shadow:0 4px 0 #170C08,0 22px 44px -18px rgba(0,0,0,.6),inset 0 2px 0 rgba(255,220,170,.16)}
.tcg .crumb{background:linear-gradient(180deg,#3D2C24,#2A1E1A);border:2px solid #5B3F2A;box-shadow:0 3px 0 #170C08;color:#FFF7EA}
.tcg .gh{align-items:center}
.tcg .gh .txt{border-radius:22px;background:linear-gradient(180deg,#3D2C24,#2A1E1A);border:2px solid #6D4D32;box-shadow:0 5px 0 #170C08,0 24px 50px -18px rgba(0,0,0,.6),inset 0 2px 0 rgba(255,220,170,.18)}
.tcg .gh .txt p{color:#E9D6BB}
.tcname{display:flex;align-items:center;gap:18px}.tcname img{width:96px;height:96px;border-radius:24px;border:2px solid #8A5418;box-shadow:0 4px 0 #170C08,0 10px 20px rgba(0,0,0,.4)}
.tcname h1{margin:0;font-size:clamp(44px,6vw,68px);line-height:1;text-transform:uppercase;letter-spacing:.02em;background:linear-gradient(#FFF1B8 10%,#FFC43A 50%,#E8781E 90%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 0 #5A2C08) drop-shadow(0 8px 12px rgba(0,0,0,.4))}
.tctag{display:inline-block;margin-bottom:12px;padding:7px 14px 6px;border-radius:99px;font-size:15px;text-transform:uppercase;letter-spacing:.06em;color:#2A1406;background:linear-gradient(#FFD06A,#F2A03A 55%,#D97A1E);border:2px solid #8A4A12;box-shadow:0 3px 0 #5A2C08,inset 0 2px 0 rgba(255,250,220,.6)}
.core{position:relative;justify-self:center;width:min(330px,80%);aspect-ratio:1}
.core svg{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 16px 26px rgba(0,0,0,.5));animation:spin 30s linear infinite}
.core i{position:absolute;inset:31%;border-radius:50%;background:radial-gradient(circle at 40% 35%,#FFF6C8,#FFC43A 30%,#F07A12 65%,#8A3A08);border:6px solid #C9802A;box-shadow:0 0 0 4px #5A2C08,0 0 40px 10px rgba(255,160,40,.55),inset 0 -8px 16px rgba(120,40,0,.5);animation:beat 1.8s ease-in-out infinite}
@keyframes beat{50%{box-shadow:0 0 0 4px #5A2C08,0 0 70px 22px rgba(255,170,50,.8),inset 0 -8px 16px rgba(120,40,0,.5)}}
@media (max-width:860px){.tcname{justify-content:center}.tcname img{width:72px;height:72px;border-radius:18px}.core{width:200px;order:1;margin:6px 0 14px}}
.tcg .stats{grid-template-columns:repeat(3,1fr)}
.tcg .stat{text-align:left;display:flex;gap:14px;align-items:center;background:linear-gradient(180deg,#3D2C24,#2A1E1A);border:2px solid #5B3F2A;border-radius:18px;box-shadow:0 4px 0 #170C08,0 16px 30px -16px rgba(0,0,0,.55),inset 0 2px 0 rgba(255,220,170,.16)}
.tcg .stat svg{flex:none;width:46px;height:46px}
.tcg .stat b{font-size:24px;margin:0 0 2px;color:#F3CF7A;text-shadow:0 2px 0 #2A0E00}
.tcg .stat span{color:#E6CFAE;font-weight:600}.tcg .stat b span{font-size:inherit;color:inherit;font-weight:inherit;line-height:inherit}
@media (max-width:860px){.tcg .stats{grid-template-columns:1fr}}
.tsec{margin-top:34px;border-radius:22px;overflow:hidden}
.tsec .band{position:relative;background:linear-gradient(#C9392B,#8E1F17);border-bottom:3px solid #D9A54B;padding:16px 24px 14px;text-align:center}
.tsec .band h2{color:#FFF7EA;font-size:clamp(26px,3.6vw,40px);line-height:1.05;text-transform:uppercase;text-shadow:0 3px 0 #2A0E00}
.tsec .in{padding:24px 26px 28px}.tsec .in>p{color:#E9D6BB;max-width:700px;margin:0 auto 22px;text-align:center;font-size:17px}
@media (max-width:520px){.tsec .in{padding:18px 14px 22px}}
.tgo{display:inline-flex;align-items:center;gap:10px;padding:14px 24px;border-radius:16px;text-decoration:none;font-size:21px;color:#2A1406;background:linear-gradient(#FFD06A,#F2A03A 55%,#D97A1E);border:2px solid #8A4A12;box-shadow:0 4px 0 #5A2C08,0 8px 18px rgba(255,140,40,.3),inset 0 2px 0 rgba(255,250,220,.65);transition:transform .12s}
.tgo:hover{transform:translateY(-2px)}
.tcg footer{background:rgba(23,12,8,.94);border-top:2px solid #5B3F2A}
.tccover{position:relative;width:100%;height:100%;overflow:hidden;background:#0167DC url(/assets/tc-fond.webp) 50% 100%/cover no-repeat}
.tccover .gr{position:absolute;animation:spin var(--d,40s) linear infinite}.tccover .gr.r{animation-direction:reverse}
.tccover .core{position:absolute;left:50%;top:50%;width:46%;margin:0;translate:-50% -50%}
@media (prefers-reduced-motion:reduce){.tbg *,.tbg::before,.core *,.tccover *{animation:none!important}.tbg .em{display:none}}
/* galerie de captures (pages jeux à venir) */
.tshots{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.tshots figure{margin:0}.tshots img{display:block;width:100%;height:auto;border-radius:14px;border:2px solid #6D4D32;box-shadow:0 4px 0 #170C08}
.tshots figure:first-child{grid-column:1/-1}
.tshots figcaption{margin-top:7px;font-size:14.5px;color:#E6CFAE;text-align:center;font-weight:600}
@media (max-width:640px){.tshots{grid-template-columns:1fr}}
.tnote{display:block;margin-top:14px;text-align:center;font-size:13.5px;color:#C9B08C}
/* page Streetcrown : DA du jeu (Paris la nuit sous la neige, bleu nuit, cadres dorés Art déco, Cormorant Garamond) */
@font-face{font-family:'SC Serif';font-weight:600;font-display:swap;src:url(/assets/cormorant-600.woff2) format('woff2')}
.scg body{position:relative;min-height:100vh;background:#0E1230;color:#EFE3C4}
.sbg{position:fixed;inset:0;z-index:-1;overflow:hidden;background:linear-gradient(to bottom,rgba(14,18,48,.25),rgba(14,18,48,.05) 40%,rgba(10,12,32,.55)),url(/assets/sc-fond.webp) 50% 100%/cover no-repeat #2A2A6A}
@media (max-width:700px) and (orientation:portrait){.sbg{background-image:linear-gradient(to bottom,rgba(14,18,48,.2),rgba(14,18,48,0) 40%,rgba(10,12,32,.6)),url(/assets/sc-fond-m.webp)}}
.sbg .sn{position:absolute;top:-10px;width:var(--s);height:var(--s);border-radius:50%;background:#fff;opacity:.8;animation:snow var(--t) linear infinite;animation-delay:var(--dl)}
@keyframes snow{to{transform:translate(var(--x),105vh)}}
@media (prefers-reduced-motion:reduce){.sbg .sn{display:none}}
.scg .nav{background:linear-gradient(#141A44,#0E1230);border-bottom:2px solid #B8862E;box-shadow:0 3px 0 rgba(0,0,0,.4)}
.scg .nav a.lk.on{color:#F3DFA6}.scg .lang{background:rgba(0,0,0,.3)}.scg .lang a{color:#E9D7A6}.scg .lang a.on{background:linear-gradient(#F3DFA6,#C9A75C);color:#1A1430}
.scs{font-family:'SC Serif',Georgia,serif;font-weight:600;letter-spacing:.02em}
.gold{background:linear-gradient(180deg,#FFF6DC,#E6C97F 45%,#B8862E);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.frame{position:relative;background:linear-gradient(180deg,rgba(20,26,68,.94),rgba(12,16,44,.96));border:2px solid #C9A75C;border-radius:16px;box-shadow:0 0 0 4px rgba(14,18,48,.9),0 0 0 5px #8A6A2A,0 24px 50px -18px rgba(0,0,0,.7)}
.frame::before,.frame::after{content:'';position:absolute;left:50%;width:62px;height:12px;translate:-50% 0;background:linear-gradient(#F3DFA6,#B8862E);clip-path:polygon(0 50%,20% 0,80% 0,100% 50%,80% 100%,20% 100%)}
.frame::before{top:-8px}.frame::after{bottom:-8px}
.scg .crumb{background:rgba(14,18,48,.88);border:1.5px solid #C9A75C;color:#F3DFA6}
.scg .gh{align-items:center;grid-template-columns:1.25fr .75fr;gap:30px}
.scg .gh .txt{background:linear-gradient(180deg,rgba(20,26,68,.94),rgba(12,16,44,.96));padding:38px 40px;border-radius:16px}
.scg .gh .txt p{color:#E8DCBC}
.scname{display:flex;align-items:center;gap:18px}.scname img{width:96px;height:96px;border-radius:24px;border:2px solid #C9A75C;box-shadow:0 0 0 3px #0E1230,0 10px 22px rgba(0,0,0,.5)}
.scname h1{margin:0;font:800 clamp(44px,6.2vw,70px)/1 'Barlow SC',var(--ff);text-transform:uppercase;letter-spacing:.01em;filter:drop-shadow(0 3px 0 #3A2208) drop-shadow(0 10px 14px rgba(0,0,0,.5))}
.sctag{display:inline-block;margin-bottom:14px;padding:6px 14px;border-radius:99px;font-size:16px;color:#1A1430;background:linear-gradient(#F3DFA6,#C9A75C);border:1.5px solid #8A6A2A}
.sclead{font-size:clamp(20px,2.4vw,25px);line-height:1.3;margin:18px 0 6px;color:#F3DFA6}
.phone{justify-self:center;width:min(300px,78%);aspect-ratio:640/1136;border-radius:34px;padding:9px;background:linear-gradient(160deg,#F3DFA6,#B8862E 45%,#6A4A18);box-shadow:0 30px 60px -20px rgba(0,0,0,.8)}
.phone img{display:block;width:100%;height:100%;object-fit:cover;border-radius:26px}
@media (max-width:860px){.scg .gh{grid-template-columns:1fr;text-align:center}.scname{justify-content:center}.scname img{width:72px;height:72px;border-radius:18px}.scg .gh .txt{padding:28px 20px}.scg .gh .row{justify-content:center}.phone{width:220px}}
.scg .stats{grid-template-columns:repeat(4,1fr)}
.scg .stat{display:flex;flex-direction:column;align-items:center;gap:6px;padding:18px 14px 16px;background:linear-gradient(180deg,rgba(20,26,68,.94),rgba(12,16,44,.96));border:1.5px solid #C9A75C;border-radius:14px;box-shadow:0 14px 30px -16px rgba(0,0,0,.7)}
.scg .stat img{width:44px;height:44px}
.scg .stat b{font:600 27px/1.1 'SC Serif',Georgia,serif;color:#F3DFA6;margin:0}
.scg .stat span{color:#D9C9A0;font-size:14.5px}
@media (max-width:860px){.scg .stats{grid-template-columns:1fr 1fr}}
.ssec{margin-top:40px;padding:30px 26px 30px}
.ssec h2{text-align:center;font-size:clamp(28px,3.6vw,40px);margin-bottom:6px}
.ssec>p{color:#E8DCBC;max-width:700px;margin:0 auto 24px;text-align:center;font-size:17px}
.sshots{display:grid;grid-template-columns:repeat(6,1fr);gap:12px;align-items:center}
.sshots img,.sshots video{display:block;width:100%;height:auto;border-radius:12px;border:1.5px solid #C9A75C}
@media (max-width:980px){.sshots{grid-template-columns:repeat(3,1fr)}}@media (max-width:520px){.sshots{grid-template-columns:1fr 1fr}.ssec{padding:24px 14px}}
.sgo{display:inline-flex;align-items:center;gap:10px;padding:14px 26px;border-radius:12px;text-decoration:none;font-size:20px;color:#1A1430;background:linear-gradient(#FFF6DC,#E6C97F 45%,#B8862E);border:1.5px solid #6A4A18;box-shadow:0 4px 0 #3A2208,0 10px 22px rgba(230,201,127,.25);transition:transform .12s}
.sgo:hover{transform:translateY(-2px)}
.scg footer{background:rgba(8,10,28,.95);border-top:2px solid #8A6A2A}
.scc .soonb{color:#1A1430;background:linear-gradient(#FFF6DC,#E6C97F 45%,#B8862E);border-color:#6A4A18;box-shadow:0 3px 0 #3A2208;font-family:'Barlow SC',var(--ff)}
.gc .cover img{object-position:50% 70%}
.gc .cover .soonb{z-index:1}.ytsoon{font-family:'YT Logo',var(--ff);color:#3A2414;background:linear-gradient(#FFE27A,#FFC531);border-color:#D99A12;box-shadow:0 3px 0 #B57A0A;text-transform:none;letter-spacing:0}
/* page Sekaiden : DA du jeu (Cercle de pierre au crépuscule, bois, laiton, parchemin) */
.skg body{position:relative;min-height:100vh;background:#1C1230;color:#F3E3C2}
.kbg{position:absolute;top:58px;left:0;right:0;height:min(47vw,900px);z-index:-1;background:url(/assets/sk-fond.webp) 50% 0/cover no-repeat;-webkit-mask-image:linear-gradient(#000 62%,transparent);mask-image:linear-gradient(#000 62%,transparent)}
.skg .nav{background:linear-gradient(#4A2C18,#331D10);border-bottom:2px solid #C08A3E;box-shadow:0 3px 0 rgba(0,0,0,.4)}
.skg .nav a.lk.on{color:#FFD98A}.skg .lang{background:rgba(0,0,0,.3)}.skg .lang a{color:#EBD3A4}.skg .lang a.on{background:linear-gradient(#FFE2A0,#D09A48);color:#2C180C}
.skg .crumb{background:rgba(51,29,16,.92);border:1.5px solid #C08A3E;color:#FFE2A8}
.skg .gh{display:block;margin-top:calc(min(47vw,900px) - 130px)}
.wood{position:relative;border:2px solid #C08A3E;border-radius:14px;background:repeating-linear-gradient(180deg,rgba(0,0,0,.13) 0 2px,transparent 2px 46px),linear-gradient(180deg,#5A361E,#3A2113);box-shadow:0 0 0 4px #24130A,0 24px 50px -18px rgba(0,0,0,.75),inset 0 1px 0 rgba(255,220,160,.25)}
.wood::before,.wood::after{content:'';position:absolute;top:10px;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFE9B4,#B07A30 60%,#5A3812)}.wood::before{left:10px}.wood::after{right:10px}
.skg .gh .txt{max-width:860px;margin:0 auto;padding:34px 44px 36px;text-align:center;border-radius:14px;background:repeating-linear-gradient(180deg,rgba(0,0,0,.13) 0 2px,transparent 2px 46px),linear-gradient(180deg,#5A361E,#3A2113);box-shadow:0 0 0 4px #24130A,0 24px 50px -18px rgba(0,0,0,.75),inset 0 1px 0 rgba(255,220,160,.25)}
.skg .gh .txt p{color:#F0DDB8;max-width:660px;margin-left:auto;margin-right:auto}
.skg .gh .row{justify-content:center}
.kser{font-family:'SC Serif',Georgia,serif;font-weight:600;letter-spacing:.01em}
.ktag{display:inline-block;margin-bottom:12px;padding:6px 16px;border-radius:99px;font-size:17px;color:#0D2F33;background:linear-gradient(#B8FFF4,#45D3C8);border:1.5px solid #1A6A6C}
.skg h1{margin:0;font-size:clamp(34px,5.4vw,56px);line-height:1.05;color:#FFE2A0;text-shadow:0 3px 0 #24130A}
.kvh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.skg .stat{display:flex;flex-direction:column;align-items:center;gap:6px;padding:20px 14px 18px;background:linear-gradient(180deg,#FBEFD0,#EBD5A6);border:2px solid #9A6A30;border-radius:12px;box-shadow:0 0 0 3px #24130A,0 14px 30px -16px rgba(0,0,0,.7)}
.skg .stat .pic{display:grid;place-items:center;width:58px;height:58px;border-radius:12px;background:linear-gradient(#5A361E,#3A2113);border:1.5px solid #C08A3E}
.skg .stat img{width:40px;height:40px;image-rendering:pixelated}
.skg .stat b{font:600 27px/1.1 'SC Serif',Georgia,serif;color:#4A2810;margin:0}
.skg .stat span{color:#6B4526;font-size:14.5px}.skg .stat b span{font:inherit;color:inherit}
.ksec{margin-top:40px;padding:32px 28px}
.ksec h2{text-align:center;font-size:clamp(28px,3.6vw,40px);margin-bottom:6px;color:#FFE2A0}
.ksec>p{color:#F0DDB8;max-width:700px;margin:0 auto 24px;text-align:center;font-size:17px}
.kshots{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.kshots figure{margin:0}.kshots figure:first-child{grid-column:1/-1}
.kshots img{display:block;width:100%;height:auto;border-radius:10px;border:2px solid #C08A3E;box-shadow:0 0 0 3px #24130A}
.kshots figcaption{margin-top:10px;font-size:15px;color:#F6E2B8;text-align:center;font-weight:600}
.kgo{display:inline-flex;align-items:center;padding:14px 26px;border-radius:12px;text-decoration:none;font-size:20px;color:#2C180C;background:linear-gradient(#FFE9B4,#E0AE5A 50%,#B07A30);border:1.5px solid #5A3812;box-shadow:0 4px 0 #24130A;transition:transform .12s}
.kgo:hover{transform:translateY(-2px)}
.skg footer{background:#160D24;border-top:2px solid #8A5E28}
.skc .soonb{color:#0D2F33;background:linear-gradient(#B8FFF4,#45D3C8);border-color:#1A6A6C;box-shadow:0 3px 0 #0D3A3C}
@media (max-width:700px){.kbg{height:112vw;background-image:url(/assets/sk-fond-m.webp);background-position:50% 0}.skg .gh{margin-top:calc(112vw - 95px)}.skg .gh .txt{padding:30px 20px}.kshots{grid-template-columns:1fr}.ksec{padding:28px 14px}}
/* pages de texte */
.doc{max-width:860px;margin:28px auto 0;padding:40px 44px 44px}
.doc h1{font-size:clamp(28px,4.4vw,42px);margin-bottom:10px}
.doc h2{font-size:clamp(19px,2.4vw,23px);margin:34px 0 10px;letter-spacing:-.02em}
.doc p{margin:.55em 0;color:#D5DEEA}.doc p.b{margin:.3em 0 .3em .8em}
[dir=rtl] .doc p.b{margin:.3em .8em .3em 0}
.doc .garantie{border:1.5px solid var(--line);border-radius:12px;padding:8px 18px;margin:12px 0}
.doc .upd{color:var(--mu);font-size:14px}
.doc a{color:var(--amber);overflow-wrap:anywhere}
@media (max-width:640px){.doc{padding:28px 20px 30px}}
.langs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 26px}
.langs a{display:inline-block;padding:7px 11px;border-radius:9px;background:var(--s2);text-decoration:none;color:var(--tx);font-size:14px;font-weight:600}
.langs a.on{background:var(--tx);color:var(--bg)}
.js .policy section.hide{display:none}
/* aide et contact */
.sup{max-width:860px;margin:0 auto}
.sup .head{padding:44px 0 8px}.sup .head p{margin-top:12px;max-width:620px}
.sup .langs{margin:22px 0 0}
.blk{margin-top:22px;padding:28px 30px}
.blk h2{font-size:clamp(20px,2.4vw,24px);margin-bottom:14px;letter-spacing:-.02em}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chip{display:inline-flex;align-items:center;gap:10px;font:600 15px/1.2 var(--ff);color:var(--tx);cursor:pointer;padding:11px 15px;border:0;border-radius:12px;background:var(--s2);box-shadow:inset 0 0 0 1px var(--line)}
.chip:hover{background:#243349}.chip.on{background:var(--tx);color:var(--bg)}
.chip img{width:28px;height:28px;border-radius:8px}
details.q{border-top:1px solid var(--line)}details.q:last-of-type{border-bottom:1px solid var(--line)}
details.q summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:16px;align-items:center;padding:16px 2px;font-weight:700;font-size:16.5px}
details.q summary::-webkit-details-marker{display:none}
details.q summary::after{content:'+';flex:none;width:28px;height:28px;border-radius:8px;background:var(--s2);display:grid;place-items:center;font-weight:600;color:var(--amber)}
details.q[open] summary::after{content:'−'}
details.q .a{padding:0 2px 16px}.details.q .a p{margin:.5em 0}
.q .a p,.hint p{margin:.45em 0;color:#D5DEEA}.q .a p.b,.hint p.b{margin-left:.8em}
.q .a a,.hint a,.sf a{color:var(--amber);overflow-wrap:anywhere}
.hint{margin-top:14px;padding:14px 18px;border-radius:12px;background:var(--s2);border-left:3px solid var(--amber)}
.sf{display:grid;gap:14px;margin-top:18px}
.sf label{display:grid;gap:6px;font-weight:600;font-size:15px}
.sf input,.sf textarea{font:16px/1.4 var(--ff);color:var(--tx);padding:12px 14px;border-radius:12px;border:0;background:var(--bg);box-shadow:inset 0 0 0 1px rgba(190,210,240,.22);width:100%}
.sf input:focus,.sf textarea:focus{outline:2px solid var(--amber);outline-offset:1px}
.sf .btn{justify-self:start}.sf .btn:disabled{opacity:.6}
.sf .small{font-size:13.5px;color:var(--mu);margin:0}.sf .status{margin:0;font-weight:600;min-height:1.2em}
.hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
[hidden]{display:none!important}
@media (max-width:640px){.blk{padding:22px 20px}}
/* pied de page */
footer{margin-top:56px;border-top:1px solid var(--line);background:#0A1018}
footer .ft{display:flex;flex-wrap:wrap;align-items:center;gap:8px 22px;padding:26px 20px 34px;font-size:14px}
footer .ft a{color:var(--tx);text-decoration:none;opacity:.85}footer .ft a:hover{opacity:1;text-decoration:underline}
footer .ft .c{margin-right:auto;color:var(--mu)}
@media (max-width:720px){footer .ft{flex-direction:column;align-items:flex-start}}
html:not(.lang-en) .en-only,.lang-en .fr-only{display:none!important}`;

const ICO = {
  play: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M4 2.8v18.4c0 .5.6.8 1 .5l15.6-9.2c.4-.2.4-.8 0-1L5 2.3c-.4-.3-1 0-1 .5z"/></svg>',
  apple: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.8-1-2.8-4.1zM14 5.1c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z"/></svg>',
};
/* engrenage en laiton (motif de la DA Turncore) */
const gearPath = (n, ro, ri, rh) => { let d = ''; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, w = Math.PI / n;
  const pts = [[ri, a - w * .55], [ro, a - w * .32], [ro, a + w * .32], [ri, a + w * .55]];
  pts.forEach(([r, t], j) => { d += (i === 0 && j === 0 ? 'M' : 'L') + (50 + r * Math.cos(t)).toFixed(2) + ' ' + (50 + r * Math.sin(t)).toFixed(2); }); }
  return d + `Z M${50 + rh} 50 A${rh} ${rh} 0 1 0 ${50 - rh} 50 A${rh} ${rh} 0 1 0 ${50 + rh} 50Z`; };
let gid = 0;
const gear = (n = 12, hole = 14, style = '', cls = 'gr') => { const id = 'g' + (gid++); return `<svg class="${cls}" style="${style}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset=".45" stop-color="#E0A040"/><stop offset="1" stop-color="#8A5418"/></linearGradient></defs><path d="${gearPath(n, 48, 39, hole)}" fill="url(#${id})" fill-rule="evenodd" stroke="#5A2C08" stroke-width="2"/><circle cx="50" cy="50" r="${(hole + 24) / 2 + 6}" fill="none" stroke="#8A5418" stroke-width="3" opacity=".7"/></svg>`; };
const HILLS = `<svg class="hills" viewBox="0 0 1440 520" preserveAspectRatio="none" aria-hidden="true"><path d="M0 250 L120 170 L230 230 L360 120 L470 210 L600 150 L720 230 L860 110 L980 200 L1110 140 L1240 220 L1340 160 L1440 210 V520 H0Z" fill="#8FB7D8" opacity=".8"/><path d="M0 330 C180 250 330 300 480 270 S800 220 960 280 S1280 240 1440 290 V520 H0Z" fill="#7CC94A"/><path d="M0 400 C200 340 380 390 560 360 S900 320 1080 370 S1320 340 1440 360 V520 H0Z" fill="#5BAE3A"/><path d="M0 460 C240 420 460 470 700 440 S1150 410 1440 450 V520 H0Z" fill="#3E8A2E"/></svg>`;
const bolt = (style) => `<svg class="bolt" style="${style}" viewBox="0 0 100 160" aria-hidden="true"><path d="M60 0 L30 60 L55 62 L20 160 L80 50 L52 48 L75 0Z" fill="#E8FBFF" stroke="#5CC8FF" stroke-width="3" stroke-linejoin="round"/></svg>`;
const clouds = () => [[ '8%', 300, 90, -10], ['30%', 220, 70, -40], ['18%', 180, 110, -70], ['42%', 260, 95, -25]].map(([top, w, t, dl]) => `<i class="cl" style="top:${top};--w:${w}px;--t:${t}s;--dl:${dl}s"></i>`).join('');
const embers = () => Array.from({ length: 18 }, (_, i) => `<i class="em" style="left:${(i * 53 + 7) % 100}%;--s:${4 + (i * 7) % 7}px;--t:${7 + (i * 3) % 8}s;--dl:-${(i * 1.7) % 12}s;--x:${((i * 37) % 120) - 60}px"></i>`).join('');
const SCBG = `<div class="sbg" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<i class="sn" style="left:${(i * 37 + 11) % 100}%;--s:${2 + (i * 5) % 4}px;--t:${9 + (i * 7) % 9}s;--dl:-${(i * 1.9) % 14}s;--x:${((i * 29) % 80) - 40}px"></i>`).join('')}</div>`;
const TCBG = () => `<div class="tbg" aria-hidden="true">${embers()}</div>`;
const stores = (play, appstore) => `<div class="row">
  ${play ? `<a class="store" href="${esc(play)}" rel="noopener">${ICO.play}<span><small>${T('Disponible sur', 'Get it on')}</small><b>Google Play</b></span></a>` : `<span class="store">${ICO.play}<span><small>${T('Bientôt sur', 'Coming soon to')}</small><b>Google Play</b></span></span>`}
  ${appstore ? `<a class="store" href="${esc(appstore)}" rel="noopener">${ICO.apple}<span><small>${T('Télécharger dans', 'Download on the')}</small><b>App Store</b></span></a>` : `<span class="store">${ICO.apple}<span><small>${T('Bientôt sur', 'Coming soon to')}</small><b>App Store</b></span></span>`}
</div>`;
/* langue des pages FR/EN : ?lang=fr|en, sinon la langue du navigateur ; le choix est gardé dans les liens */
const LANG_JS = `<script>(function(){var q=(location.search.match(/[?&]lang=(fr|en)/)||[])[1],en=q?q==='en':!/^fr/i.test(navigator.language||'');var d=document.documentElement;if(en){d.classList.add('lang-en');d.lang='en'}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('.lang a').forEach(function(a){a.classList.toggle('on',(a.dataset.l==='en')===en)});if(q)document.querySelectorAll('a[href^="/"]').forEach(function(a){if(!/\\?/.test(a.getAttribute('href')))a.setAttribute('href',a.getAttribute('href').replace(/(#|$)/,'?lang='+q+'$1'))})})})();</script>`;

/* décor animé du studio : ciel en dégradé qui bouge, halos, nuages, étincelles qui montent, gemmes, vagues ; coupé si « mouvement réduit » */
const rnd = (i, k) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const WAVE = (fill) => `<svg class="wave" viewBox="0 0 2400 90" preserveAspectRatio="none"><path fill="${fill}" d="M0 50 Q150 10 300 50 T600 50 T900 50 T1200 50 T1500 50 T1800 50 T2100 50 T2400 50 V90 H0Z"/></svg>`;
const SCENE = `<div class="scene" aria-hidden="true">
  <i class="img"></i>
  ${[['18%', .22, 26, 0], ['42%', .14, 34, -9]].map(([b, o, d, dl]) => `<i class="mist" style="--b:${b};--o:${o};--d:${d}s;animation-delay:${dl}s"></i>`).join('')}
  <i class="shade"></i>
  ${Array.from({ length: 18 }, (_, i) => `<i class="tw" style="left:${(rnd(i, 7) * 100).toFixed(1)}%;top:${(rnd(i, 8) * 95).toFixed(1)}%;--s:${(2 + rnd(i, 9) * 3).toFixed(1)}px;--d:${(3 + rnd(i, 10) * 4).toFixed(1)}s;--dl:-${(rnd(i, 11) * 7).toFixed(1)}s"></i>`).join('')}
  ${Array.from({ length: 40 }, (_, i) => `<i class="sp" style="left:${(rnd(i, 1) * 100).toFixed(1)}%;--s:${(3 + rnd(i, 2) * 5).toFixed(1)}px;--d:${(10 + rnd(i, 3) * 12).toFixed(1)}s;--dl:-${(rnd(i, 4) * 22).toFixed(1)}s;--x:${((rnd(i, 5) - .5) * 160).toFixed(0)}px"></i>`).join('')}
</div>`;
const page = ({ title, desc, body, cls = 'flat', on = '', bilingual = true, extraHead = '' }) => `<!doctype html>
<html lang="fr" class="${cls}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0D141F">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(C.baseUrl)}/assets/logo-deepfort.webp">
<link rel="icon" href="/assets/logo-deepfort.webp">
<link rel="preload" href="/assets/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${CSS}</style>
${bilingual ? LANG_JS : ''}${extraHead}
</head>
<body>
${cls === 'game' ? '<div class="ybg" aria-hidden="true"></div>' : cls === 'tcg' ? TCBG() : cls === 'scg' ? SCBG : cls === 'skg' ? '<div class="kbg" aria-hidden="true"></div>' : SCENE}
<header class="nav"><div class="bar">
  <a class="brand" href="/studio/" title="Le studio"><img src="/assets/logo-deepfort.webp" alt="" width="46" height="36"><span>Deepfort Games</span></a>
  <a class="lk${on === 'accueil' ? ' on' : ''}" href="/">${bilingual ? T('Accueil', 'Home') : 'Accueil'}</a>
  <a class="lk${on === 'jeux' ? ' on' : ''}" href="/#jeux">${bilingual ? T('Jeux', 'Games') : 'Jeux'}</a>
  <a class="lk${on === 'aide' ? ' on' : ''}" href="/support/">${bilingual ? T('Aide<span class="xl"> et contact</span>', 'Help') : 'Aide<span class="xl"> et contact</span>'}</a>
  ${bilingual ? '<div class="lang"><a href="?lang=fr" data-l="fr">FR</a><a href="?lang=en" data-l="en">EN</a></div>' : ''}
</div></header>
${body}
<footer><div class="wrap ft">
  <span class="c">© 2026 ${esc(C.studio)}${filled(C.societe_court) ? ' · ' + esc(C.societe_court) : ''}</span>
  ${GAMES.filter(g => g.statut === 'sorti' || g.page).map(g => `<a href="/${g.id}/">${esc(g.name)}</a>`).join('\n  ')}
  <a href="/support/">${bilingual ? T('Aide et contact', 'Help and contact') : 'Aide et contact'}</a>
  ${WITH_PRIVACY.map(g => `<a href="/${g.id}/confidentialite/">${bilingual ? T('Confidentialité', 'Privacy') : 'Confidentialité'}${WITH_PRIVACY.length > 1 ? ' ' + esc(g.name) : ''}</a>`).join('\n  ')}
  <a href="/mentions-legales/">${bilingual ? T('Mentions légales', 'Legal notice') : 'Mentions légales'}</a>
</div></footer>
</body>
</html>
`;
const write = (rel, html) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };

/* ---------- accueil ---------- */
const gameCard = g => g.statut === 'sorti'
  ? `<a class="gc card" href="/${g.id}/">
      <div class="cover">${g.soon ? `<span class="soonb ytsoon">${T('Bientôt', 'Coming soon')}</span>` : ''}${g.shots.fr[0] ? `<img class="fr-only" src="/assets/${g.shots.fr[0]}" alt="" width="1920" height="1080" loading="lazy"><img class="en-only" src="/assets/${g.shots.en[0] || g.shots.fr[0]}" alt="" width="1920" height="1080" loading="lazy">` : ''}</div>
      <div class="body">
        <div class="hd">${g.icon ? `<img src="${g.icon}" alt="" width="52" height="52">` : ''}<div><h3>${esc(g.name)}</h3><small>${g.genre}</small></div></div>
        <p class="mu">${g.line}</p>
        <span class="go">${T('Découvrir le jeu →', 'Discover the game →')}</span>
      </div>
    </a>`
  : g.page ? `<a class="gc card ${g.cls || ''}" href="/${g.id}/">
      <div class="cover"><img src="${g.cover}" alt="" width="1600" height="900" loading="lazy"><span class="soonb">${T('Bientôt', 'Coming soon')}</span></div>
      <div class="body">
        <div class="hd"><img src="${g.icon}" alt="" width="52" height="52"><div><h3>${esc(g.name)}</h3><small>${g.genre}</small></div></div>
        <p class="mu">${g.line}</p>
        <span class="go">${T('Découvrir le jeu →', 'Discover the game →')}</span>
      </div>
    </a>`
  : `<div class="gc card soon"><div class="door"></div><h3>${esc(g.name)}</h3><p class="mu">${T('Prochain jeu du studio, bientôt disponible.', 'The studio’s next game, coming soon.')}</p></div>`;
write('index.html', page({
  title: 'Deepfort Games · studio de jeux mobiles', desc: 'Deepfort Games, studio indépendant de jeux mobiles. Yummy Trip : un tour du monde de la cuisine en 85 restaurants.',
  cls: 'home', on: 'accueil',
  body: `<main class="wrap">
  <section class="hero">
    <img class="logo" src="/assets/logo-deepfort.webp" alt="Deepfort Games" width="640" height="504">
    <h1>${T('Des jeux mobiles qu’on a envie de relancer.', 'Mobile games you want to play again.')}</h1>
    <p>${T('Deepfort Games est un studio indépendant. Nous faisons des jeux simples à prendre en main, colorés et soignés jusque dans les détails.', 'Deepfort Games is an independent studio. We make games that are easy to pick up, colorful and polished down to the details.')}</p>
    <div class="row"><a class="btn p" href="#jeux">${T('Voir nos jeux', 'See our games')}</a><a class="btn s" href="/support/">${T('Aide et contact', 'Help and contact')}</a></div>
  </section>
  <section class="sec" id="jeux">
    <span class="eyebrow">${T('Nos jeux', 'Our games')}</span>
    <h2>${T('Choisis ton aventure', 'Pick your adventure')}</h2>
    <p class="mu">${T('Chaque jeu a sa page : présentation, captures, aide et confidentialité.', 'Each game has its own page: overview, screenshots, help and privacy.')}</p>
    <div class="games">
      ${GAMES.map(gameCard).join('\n      ')}
    </div>
  </section>
  <section class="sec studio">
    <div class="card"><span class="eyebrow">${T('Le studio', 'The studio')}</span><h3>${T('Petit studio, jeux soignés', 'Small studio, polished games')}</h3>
      <p class="mu">${T('Deepfort Games est un petit studio indépendant. Chaque jeu est pensé pour des parties courtes, où chaque détail compte.', 'Deepfort Games is a small independent studio. Every game is built for short sessions, where every detail counts.')}</p></div>
    <div class="card"><ul class="vals">
      <li><span><b>${T('Pas de pub au début', 'No ads at the start')}</b>${T('Les premiers niveaux se jouent sans publicité.', 'The first levels are ad-free.')}</span></li>
      <li><span><b>${T('Achats facultatifs', 'Optional purchases')}</b>${T('Les achats restent toujours facultatifs.', 'Purchases always stay optional.')}</span></li>
      <li><span><b>${T('Jouable d’une main', 'One-handed play')}</b>${T('Des parties courtes, à lancer n’importe où.', 'Short sessions you can start anywhere.')}</span></li>
    </ul></div>
  </section>
  <section class="sec">
    <div class="card help"><div><h3>${T('Une question, un souci dans un jeu ?', 'A question or a problem in a game?')}</h3><p class="mu">${T('Les réponses aux questions fréquentes et un formulaire pour nous écrire. Nous répondons en français et en anglais.', 'Answers to common questions and a form to write to us. We answer in English and French.')}</p></div>
      <a class="btn p" href="/support/">${T('Aide et contact', 'Help and contact')}</a></div>
  </section>
</main>`,
}));

/* ---------- page du studio (lien « Deepfort Games » du menu) ---------- */
write('studio/index.html', page({
  title: 'Le studio · Deepfort Games', desc: 'Deepfort Games, studio indépendant de jeux mobiles basé à Lyon : qui nous sommes, nos jeux, comment nous joindre.',
  cls: 'home', on: 'studio',
  body: `<main class="wrap">
  <section class="hero">
    <img class="logo" src="/assets/logo-deepfort.webp" alt="Deepfort Games" width="640" height="504">
    <h1>${T('Le studio', 'The studio')}</h1>
    <p>${T('Deepfort Games est un petit studio indépendant de jeux mobiles, basé à Lyon. Nous faisons des jeux simples à prendre en main, colorés et soignés jusque dans les détails, pensés pour des parties courtes.', 'Deepfort Games is a small independent mobile game studio based in Lyon, France. We make games that are easy to pick up, colorful and polished down to the details, built for short sessions.')}</p>
  </section>
  <section class="sec studio">
    <div class="card"><span class="eyebrow">${T('Nos jeux', 'Our games')}</span><h3>${T('Ce qu’on fabrique', 'What we make')}</h3>
      <ul class="vals">
        ${GAMES.map(g => `<li><span><b><a href="/${g.id}/" style="color:inherit">${esc(g.name)}</a></b>${g.genre}${g.statut === 'bientot' ? ' · ' + T('en fabrication', 'in the works') : ''}</span></li>`).join('\n        ')}
      </ul></div>
    <div class="card"><span class="eyebrow">${T('Notre façon de faire', 'How we work')}</span><ul class="vals">
      <li><span><b>${T('Pas de pub au début', 'No ads at the start')}</b>${T('Les premiers niveaux se jouent sans publicité.', 'The first levels are ad-free.')}</span></li>
      <li><span><b>${T('Achats facultatifs', 'Optional purchases')}</b>${T('Les achats restent toujours facultatifs.', 'Purchases always stay optional.')}</span></li>
      <li><span><b>${T('Jouable d’une main', 'One-handed play')}</b>${T('Des parties courtes, à lancer n’importe où.', 'Short sessions you can start anywhere.')}</span></li>
    </ul></div>
  </section>
  <section class="sec">
    <div class="card help"><div><h3>${T('Nous écrire', 'Write to us')}</h3><p class="mu">${T('Une question sur un jeu, une idée, une demande pro ? Nous répondons en français et en anglais.', 'A question about a game, an idea, a business request? We answer in English and French.')}</p></div>
      <a class="btn p" href="/support/">${T('Aide et contact', 'Help and contact')}</a></div>
  </section>
</main>`,
}));

/* ---------- page de chaque jeu (Yummy Trip) ---------- */
{
  const g = GAMES[0];
  const shotHtml = l => g.shots[l].length ? `<div class="shots ${l}-only">${g.shots[l].map(s => `<img src="/assets/${s}" alt="Yummy Trip" loading="lazy" width="1920" height="1080">`).join('')}</div>` : '';
  write('yummy-trip/index.html', page({
    title: 'Yummy Trip · jeu de cuisine · Deepfort Games', desc: 'Yummy Trip : cuisine et sers dans 85 restaurants de 17 pays, du hot-dog à la grande table.',
    cls: 'game', on: 'jeux',
    body: `<main class="wrap">
  <a class="crumb" href="/#jeux">‹ ${T('Tous les jeux', 'All games')}</a>
  <section class="gh">
    <div class="txt">
      <span class="ytlogo" translate="no" aria-label="Yummy Trip"><span class="y">Yummy</span><span class="t">Trip</span></span>
      <p>${T('Un tour du monde de la cuisine, un resto à la fois. Tu démarres avec un petit chariot à hot-dogs au coin d’une rue de New York : les clients commandent, tu cuisines, tu sers… et plus tu vas vite, plus les pourboires tombent !', 'A cooking trip around the world, one restaurant at a time. You start with a little hot dog cart on a New York street corner: customers order, you cook, you serve… and the faster you are, the bigger the tips!')}</p>
      ${stores(g.play, g.appstore)}
    </div>
    ${has('yt-chef.webp') ? '<img class="chef" src="/assets/yt-chef.webp" alt="" width="438" height="620">' : ''}
  </section>
  <div class="stats">
    <div class="stat"><b class="yt-f">17</b><span>${T('pays, de New York au Japon', 'countries, from New York to Japan')}</span></div>
    <div class="stat"><b class="yt-f">85</b><span>${T('restaurants, du stand de rue à la grande table', 'restaurants, from street stall to fine dining')}</span></div>
    <div class="stat"><b class="yt-f">2 550</b><span>${T('niveaux : défis chrono, rushs, niveaux détente', 'levels: time challenges, rushes, chill levels')}</span></div>
    <div class="stat"><b class="yt-f">16</b><span>${T('langues, et ça se joue sans connexion', 'languages, and it plays offline')}</span></div>
  </div>
  <section class="ysec">
    <div class="band"><h2 class="yt-f">${T('Cuisine, améliore, voyage !', 'Cook, upgrade, travel!')}</h2></div>
    <div class="in">
      <p>${T('Améliore ta cuisine, tes ingrédients et ta déco, débloque de nouveaux pays et décroche les 3 étoiles. Gratuit, avec des publicités et des achats intégrés facultatifs.', 'Upgrade your kitchen, ingredients and decor, unlock new countries and earn all 3 stars. Free to play, with ads and optional in-app purchases.')}</p>
      ${shotHtml('fr')}${shotHtml('en')}
    </div>
  </section>
  <section class="ysec">
    <div class="band"><h2 class="yt-f">${T('Besoin d’aide ?', 'Need help?')}</h2></div>
    <div class="in">
      <p>${T('Achats, progression, publicité : les réponses sont dans l’aide du jeu, avec un formulaire pour nous écrire.', 'Purchases, progress, ads: the answers are in the game’s help page, with a form to write to us.')}</p>
      <div class="ybtns"><a class="ybtn yt-f" href="/support/?jeu=yummy-trip">${T('Aide et FAQ', 'Help and FAQ')}</a><a class="ybtn alt yt-f" href="/yummy-trip/confidentialite/">${T('Confidentialité', 'Privacy')}</a></div>
    </div>
  </section>
</main>`,
  }));
}

/* ---------- page Turncore (à venir) : même modèle que Yummy Trip, mais rien du jeu (personnages, tours, décors) tant qu'il n'est pas figé : seulement le logo et l'ambiance ---------- */
{
  const pill = (svg, fr, en, dfr, den) => `<div class="stat">${svg}<div><b class="bsc">${T(fr, en)}</b><span>${T(dfr, den)}</span></div></div>`;
  const ic = inner => `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#2A160E" stroke="#D9A54B" stroke-width="2.5"/>${inner}</svg>`;
  write('turncore/index.html', page({
    title: 'Turncore · tower defense · Deepfort Games', desc: 'Turncore, le prochain jeu de Deepfort Games : un tower defense sur mobile, en fabrication.',
    cls: 'tcg', on: 'jeux',
    body: `<main class="wrap">
  <a class="crumb" href="/#jeux">‹ ${T('Tous les jeux', 'All games')}</a>
  <section class="gh">
    <div class="txt">
      <span class="tctag bsc">${T('En fabrication', 'In the works')}</span>
      <div class="tcname"><img src="/assets/tc-icon.webp" alt="" width="96" height="96"><h1 class="bsc" translate="no">Turncore</h1></div>
      <p>${T('Le prochain jeu du studio : un tower defense plein de fracas, d’engrenages et d’étincelles. Prépare tes défenses, la Forge s’allume bientôt.', 'The studio’s next game: a tower defense full of clatter, gears and sparks. Get your defenses ready, the Forge lights up soon.')}</p>
      ${stores()}
    </div>
  </section>
  <div class="stats">
    ${pill(ic('<path d="M14 34h20M17 34V20h14v14M15 20h18l-2-6H17z" fill="#F3CF7A" stroke="#5A2C08" stroke-width="1.5" stroke-linejoin="round"/>'), 'Construis', 'Build', 'tes défenses le long des routes', 'your defenses along the roads')}
    ${pill(ic('<path d="M24 12l9 10h-5v12h-8V22h-5z" fill="#F3CF7A" stroke="#5A2C08" stroke-width="1.5" stroke-linejoin="round"/>'), 'Améliore', 'Upgrade', 'chaque défense pendant la partie', 'every defense during the match')}
    ${pill(ic('<path d="M26 10L15 27h8l-3 11 13-18h-8z" fill="#F3CF7A" stroke="#5A2C08" stroke-width="1.5" stroke-linejoin="round"/>'), 'Repousse', 'Hold the line', 'les vagues de la Forge-Mère', 'against the Forge Mother’s waves')}
  </div>
  <section class="tsec plate">
    <div class="band"><h2 class="bsc">${T('Dans le jeu', 'In the game')}</h2></div>
    <div class="in">
      <p>${T('Un aperçu de la version en cours : la base qui tourne sur son engrenage géant, les mondes à débloquer, les cartes et leurs défis, les améliorations de tours et le Cœur du Turncore, au fond du Volcan.', 'A look at the current build: the base spinning on its giant gear, the worlds to unlock, the maps and their challenges, tower upgrades and the Heart of the Turncore, deep in the Volcano.')}</p>
      <div class="tshots">
        ${[['1_hub', 'La base, posée sur son engrenage géant', 'Your base, set on its giant gear'], ['2_mondes', 'Six mondes à débloquer au fil de l’histoire', 'Six worlds to unlock through the story'], ['3_cartes', 'Le Volcan et ses cinq cartes', 'The Volcano and its five maps'], ['4_ameliorations', 'Chaque tour s’améliore pendant la partie', 'Every tower levels up during the match'], ['5_coeur', 'Le Cœur du Turncore, au bout du Volcan', 'The Heart of the Turncore, deep in the Volcano']].map(([f, fr, en]) => `<figure><img src="/assets/tc-jeu_${f}.webp" alt="${esc(fr)}" width="1600" height="738" loading="lazy"><figcaption>${T(fr, en)}</figcaption></figure>`).join('')}
      </div>
      <span class="tnote">${T('Images de la version en cours de développement : le jeu peut encore changer.', 'Images from the build in progress: the game may still change.')}</span>
    </div>
  </section>
  <section class="tsec plate">
    <div class="band"><h2 class="bsc">${T('Bientôt sur mobile', 'Coming soon to mobile')}</h2></div>
    <div class="in">
      <p>${T('Turncore est en cours de fabrication. La date de sortie arrivera ici. Une question d’ici là ? Le studio répond en français et en anglais.', 'Turncore is being built. The release date will show up here. A question until then? The studio answers in English and French.')}</p>
      <div class="ybtns"><a class="tgo bsc" href="/support/">${T('Aide et contact', 'Help and contact')}</a></div>
    </div>
  </section>
</main>`,
  }));
}

/* ---------- page Streetcrown (à venir) : DA du jeu (Paris la nuit, bleu nuit et or, cadres Art déco), vraies captures de la version en cours ---------- */
{
  const stat = (ic, fr, en, dfr, den) => `<div class="stat"><img src="/assets/sc-ui_${ic}.webp" alt="" width="44" height="44"><b>${T(fr, en)}</b><span>${T(dfr, den)}</span></div>`;
  const SHOTS = [['1_menu', 'Le menu : les toits de Paris sous la neige', 'Main menu: Paris rooftops in the snow'], ['2_personnages', 'Choisis avec qui repartir de zéro', 'Pick who starts over'], ['3_orientation', 'Choisis la vie à tenter', 'Pick the life to try'], ['4_partie', 'En partie : chaque scène est animée', 'In game: every scene is animated', 'video'], ['5_porche', 'Trois semaines sous un porche', 'Three weeks under a porch'], ['6_choix', 'Chaque scène se termine par un choix', 'Every scene ends with a choice']];
  write('streetcrown/index.html', page({
    title: 'Streetcrown · histoire à choix · Deepfort Games', desc: 'Streetcrown, le prochain jeu de Deepfort Games : à la rue, sans un sou, remonte jusqu’au sommet. Chaque choix compte.',
    cls: 'scg', on: 'jeux',
    body: `<main class="wrap">
  <a class="crumb" href="/#jeux">‹ ${T('Tous les jeux', 'All games')}</a>
  <section class="gh">
    <div class="txt frame">
      <span class="sctag scs">${T('En fabrication', 'In the works')}</span>
      <div class="scname"><img src="/assets/sc-icon.webp" alt="" width="96" height="96"><h1 class="gold" translate="no">Streetcrown</h1></div>
      <p class="sclead scs">${T('De la rue au sommet.', 'From the street to the top.')}</p>
      <p>${T('Ruiné, à la rue depuis trois semaines, avec trois euros en poche. Chaque scène se termine par un choix : aider, revendre, négocier, tenter le coup… Tes décisions font monter ou fondre ton argent, ta santé et ta réputation. À toi de voir jusqu’où tu iras.', 'Broke, sleeping rough for three weeks, three euros in your pocket. Every scene ends with a choice: help out, resell, negotiate, take a chance… Your decisions grow or drain your money, health and reputation. How far will you go?')}</p>
      ${stores()}
    </div>
    <div class="phone"><img src="/assets/sc-phone-choix.webp" alt="${esc('Streetcrown : une scène et ses choix')}" width="640" height="1136"></div>
  </section>
  <div class="stats">
    ${stat('argent', 'Argent', 'Money', 'pars de 3 € et fais-les fructifier', 'start with €3 and make it grow')}
    ${stat('sante', 'Santé', 'Health', 'la rue use, prends soin de toi', 'the street wears you down')}
    ${stat('reputation', 'Réputation', 'Reputation', 'on se souvient de tes choix', 'people remember your choices')}
    ${stat('amour', 'Rencontres', 'People', 'une galerie de personnages à Paris', 'a cast of characters across Paris')}
  </div>
  <section class="ssec frame">
    <h2 class="scs gold">${T('Dans le jeu', 'In the game')}</h2>
    <p>${T('Une histoire racontée en scènes animées, dans un Paris d’hiver. Plusieurs vies à tenter, chacune avec son personnage.', 'A story told in animated scenes, in a wintry Paris. Several lives to try, each with its own character.')}</p>
    <div class="sshots">${SHOTS.map(([f, fr, en, vid]) => vid
      ? `<video src="/assets/sc-jeu_${f}.mp4" poster="/assets/sc-jeu_${f}.webp" autoplay muted loop playsinline preload="metadata" width="390" height="844" title="${esc(fr)}" aria-label="${esc(fr)}"></video>`
      : `<img src="/assets/sc-jeu_${f}.webp" alt="${esc(fr)}" title="${esc(fr)}" width="640" height="1385" loading="lazy">`).join('')}</div>
    <span class="tnote" style="color:#BFAE86">${T('Images de la version en cours de développement : le jeu peut encore changer.', 'Images from the build in progress: the game may still change.')}</span>
  </section>
  <section class="ssec frame">
    <h2 class="scs gold">${T('Bientôt sur mobile', 'Coming soon to mobile')}</h2>
    <p>${T('Streetcrown sortira sur iPhone et Android. Une question, envie de tester le jeu avant sa sortie ? Écris-nous.', 'Streetcrown is coming to iPhone and Android. A question, or want to test the game before release? Write to us.')}</p>
    <div class="ybtns"><a class="sgo scs" href="/support/?jeu=streetcrown">${T('Aide et contact', 'Help and contact')}</a><a class="sgo scs" href="/streetcrown/confidentialite/">${T('Confidentialité', 'Privacy')}</a></div>
  </section>
</main>`,
  }));
}

/* ---------- page Sekaiden (à venir) : DA du jeu (écran de chargement validé, bois et parchemin), vraies captures de la version 7. Ne jamais y raconter la suite de l'histoire. ---------- */
{
  const stat = (ic, fr, en, dfr, den) => `<div class="stat"><i class="pic"><img src="/assets/sk-ui_${ic}.webp" alt="" width="40" height="40"></i><b>${T(fr, en)}</b><span>${T(dfr, den)}</span></div>`;
  const SHOTS = [['1_combat', 'Des combats au tour par tour, en un contre un', 'Turn-based fights, one on one'], ['2_dojo', 'Maître Anselme et son dojo', 'Master Anselme and his dojo'], ['3_equipiers', 'Qui partira avec toi ?', 'Who will come with you?'], ['4_foret', 'La forêt et son étang noir', 'The forest and its black pond'], ['5_gorges', 'Les Gorges Rouges', 'The Red Gorges']];
  write('sekaiden/index.html', page({
    title: 'Sekaiden · jeu de rôle en pixel art · Deepfort Games', desc: 'Sekaiden, un jeu de rôle mobile en pixel art de Deepfort Games, en fabrication : éveille ton aura, forme ton équipe, gagne tes duels.',
    cls: 'skg', on: 'jeux',
    body: `<main class="wrap">
  <a class="crumb" href="/#jeux">‹ ${T('Tous les jeux', 'All games')}</a>
  <section class="gh">
    <div class="txt wood">
      <span class="ktag kser">${T('En fabrication', 'In the works')}</span>
      <h1 class="kser"><span class="kvh" translate="no">Sekaiden : </span>${T('Éveille ton aura.', 'Awaken your aura.')}</h1>
      <p>${T('Dans ce monde, chacun cache une force en soi : son aura. Ce soir, dans la ville de la Croisée, c’est ton tour d’entrer dans le Cercle. Mais rien ne se passe comme prévu. Prends la route, gagne la confiance de combattants tous différents et forme ton équipe.', 'In this world, everyone hides a strength within: their aura. Tonight, in the town of la Croisée, it is your turn to enter the Circle. But nothing goes as planned. Take the road, earn the trust of fighters who are all different and build your team.')}</p>
      ${stores()}
    </div>
  </section>
  <div class="stats">
    ${stat('histoire', 'Explore', 'Explore', 'une ville, une forêt, des gorges et leurs secrets', 'a town, a forest, gorges and their secrets')}
    ${stat('equipe', 'Rassemble', 'Gather', 'une équipe de six, recrutée par la confiance', 'a team of six, won over by trust')}
    ${stat('carnet', 'Douze Voies', 'Twelve Paths', 'feu, eau, lame, ombre… chacune a ses forces', 'fire, water, blade, shadow… each has its strengths')}
    ${stat('eveil', 'L’Éveil', 'Awakening', 'quand l’aura déborde en plein duel', 'when an aura overflows mid-duel')}
  </div>
  <section class="ksec wood">
    <h2 class="kser">${T('Dans le jeu', 'In the game')}</h2>
    <p>${T('Un monde inventé, dessiné en pixel art et vu de haut. Tu te promènes librement, puis chaque duel se joue de près.', 'An invented world, drawn in pixel art and seen from above. You roam freely, then every duel plays out up close.')}</p>
    <div class="kshots">${SHOTS.map(([f, fr, en]) => `<figure><img src="/assets/sk-jeu_${f}.webp" alt="${esc(fr)}" width="1688" height="780" loading="lazy"><figcaption>${T(fr, en)}</figcaption></figure>`).join('')}</div>
    <span class="tnote">${T('Images de la version en cours de développement : le jeu peut encore changer.', 'Images from the build in progress (in French): the game may still change.')}</span>
  </section>
  <section class="ksec wood">
    <h2 class="kser">${T('Bientôt sur mobile et tablette', 'Coming soon to phones and tablets')}</h2>
    <p>${T('Sekaiden est prévu sur iPhone, iPad et Android. Jeu gratuit, avec publicités et achats facultatifs, dont des tirages au hasard. La date de sortie arrivera ici.', 'Sekaiden is planned for iPhone, iPad and Android. Free to play, with ads and optional purchases, including random draws. The release date will show up here.')}</p>
    <div class="ybtns"><a class="kgo kser" href="/support/?jeu=sekaiden">${T('Aide et contact', 'Help and contact')}</a><a class="kgo kser" href="/sekaiden/confidentialite/">${T('Confidentialité', 'Privacy')}</a><a class="kgo kser" href="/sekaiden/conditions/">${T('Conditions', 'Terms')}</a></div>
  </section>
</main>`,
  }));
}

/* ---------- politique de confidentialité de chaque jeu (16 langues) ---------- */
const polJs = L => `<script>document.documentElement.classList.add('js');
(function(){var L=${JSON.stringify(L)};function pick(){var h=(location.hash||'').slice(1),q=(location.search.match(/[?&]lang=([a-z]{2})/)||[])[1],n=(navigator.language||'fr').slice(0,2).toLowerCase();var c=L.indexOf(h)>=0?h:L.indexOf(q)>=0?q:L.indexOf(n)>=0?n:'fr';document.querySelectorAll('.policy section').forEach(function(s){s.classList.toggle('hide',s.id!==c)});document.querySelectorAll('.langs a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+c)});}
window.addEventListener('hashchange',pick);document.addEventListener('DOMContentLoaded',pick);})();</script>`;
/* tout jeu qui a une politique (sorti ou à venir) ; langues = celles de sa politique (Turncore, Streetcrown : fr, en) */
for (const g of WITH_PRIVACY) {
  const GL = LANGS.filter(c => g.privacy[c]);
  const pol = GL.map(code => {
    const P = g.privacy[code];
    return `<section id="${code}" lang="${code}" dir="${code === 'ar' ? 'rtl' : 'ltr'}">
  <h1>${esc(P.title)}</h1>
  <p class="upd">${esc(P.updated)}</p>
  ${P.s.map(([h, ps]) => `<h2>${esc(h)}</h2>\n  ${ps.map(p => p.startsWith('• ') || p.startsWith('・') ? `<p class="b">${linkify(fill(esc(p)))}</p>` : `<p>${linkify(fill(esc(p)))}</p>`).join('\n  ')}`).join('\n  ')}
</section>`;
  }).join('\n');
  write(`${g.id}/confidentialite/index.html`, page({
    title: `${g.name} · Politique de confidentialité / Privacy policy`, desc: g.privacy.fr.desc || `Politique de confidentialité de ${g.name} (Deepfort Games)${g.id === 'yummy-trip' ? ' : publicité Google AdMob, achats intégrés, données stockées sur le téléphone' : ''}.`,
    bilingual: false, extraHead: polJs(GL),
    body: `<main class="wrap"><div class="doc policy card">
  <nav class="langs" aria-label="Langue / Language">${GL.map(c => `<a href="#${c}" lang="${c}">${esc(g.privacy[c].name)}</a>`).join('')}</nav>
  ${pol}
</div></main>`,
  }));
}

/* ---------- conditions d'utilisation et de vente (jeux qui en ont : g.conditions, fr et en) ---------- */
for (const g of GAMES.filter(x => x.conditions)) {
  const GL = LANGS.filter(c => g.conditions[c]);
  const par = (p, code) => p === '{{GARANTIE}}' ? `<div class="garantie">${GARANTIE.map(x => `<p>${esc(x)}</p>`).join('')}</div>`
    : p === '{{MEDIATEUR}}' ? `<p>${filled(C.mediateur) ? linkify(esc(C.mediateur)) : esc(MEDIATEUR_ATTENTE[code])}</p>` : `<p>${linkify(fill(esc(p)))}</p>`;
  write(`${g.id}/conditions/index.html`, page({
    title: `${g.name} · Conditions d’utilisation et de vente / Terms`, desc: g.conditions.fr.desc,
    bilingual: false, extraHead: polJs(GL),
    body: `<main class="wrap"><div class="doc policy card">
  <nav class="langs" aria-label="Langue / Language">${GL.map(c => `<a href="#${c}" lang="${c}">${esc(g.conditions[c].name)}</a>`).join('')}</nav>
  ${GL.map(code => `<section id="${code}" lang="${code}">
  <h1>${esc(g.conditions[code].title)}</h1>
  <p class="upd">${esc(g.conditions[code].updated)}</p>
  ${g.conditions[code].s.map(([h, ps]) => `<h2>${esc(h)}</h2>\n  ${ps.map(p => par(p, code)).join('\n  ')}`).join('\n  ')}
</section>`).join('\n')}
</div></main>`,
  }));
}

/* ---------- Aide et contact (/support/) : jeu > FAQ du jeu > formulaire, 16 langues ----------
   Le jeu ouvre https://deepfortgames.com/support/?jeu=yummy-trip&v=1.0.0&p=android&id=XXXX&lang=fr
   (tous les paramètres sont facultatifs) : le jeu est présélectionné et les infos partent avec le message.
   Envoi : Web3Forms si C.web3forms_key est rempli (vers l'adresse liée à la clé), sinon l'appli mail du joueur vers C.email. */
const TOPICS = ['achat', 'restaurer', 'progression', 'pubs', 'bug', 'autre'];
const noNum = s => s.replace(/^\s*\d+[.)、]\s*/, '');
const para = p => `<p${/^\d\. /.test(p) ? ' class="b"' : ''}>${linkify(fill(esc(p)))}</p>`;
const faqHtml = (g, code, U) => `<div class="faq" data-game="${g.id}" hidden>${g.faq[code].q.map(([q, ps], i) => {
  const a = [...ps];
  if (i === 0 && g.id === 'yummy-trip') a.splice(3, 1, U.receipt); /* « écris-nous à … » devient « écris-nous ci-dessous » */
  return `<details class="q"><summary>${esc(q)}</summary><div class="a">${a.map(para).join('')}</div></details>`;
}).join('')}</div>`;
const hints = U => ({ achat: U.receipt, bug: U.bugHint, autre: U.otherHint });
const sup = LANGS.map(code => {
  const U = SUPPORT_UI[code], H = hints(U);
  return `<section id="${code}" lang="${code}" dir="${code === 'ar' ? 'rtl' : 'ltr'}">
  <div class="head"><span class="eyebrow">Deepfort Games</span><h1>${esc(U.title)}</h1><p class="mu">${esc(U.intro)}</p></div>
  <div class="card blk">
    <h2>${esc(noNum(U.s1))}</h2>
    <div class="chips games">${HELP.map(g => `<button type="button" class="chip" data-game="${g.id}">${g.icon ? `<img src="${g.icon}" alt="" width="28" height="28">` : ''}${esc(g.name)}</button>`).join('')}</div>
  </div>
  <div class="card blk step2" hidden>
    <h2>${esc(HELP[0].faq[code].faq)}</h2>
    ${HELP.map(g => faqHtml(g, code, U)).join('')}
  </div>
  <div class="card blk contact" hidden>
    <h2>${esc(U.write)}</h2>
    <p class="mu">${esc(U.more)} ${esc(noNum(U.s2))}</p>
    <div class="chips topics" style="margin-top:14px">${TOPICS.map(t => `<button type="button" class="chip" data-topic="${t}" data-fr="${esc(SUPPORT_UI.fr['t_' + t])}">${esc(U['t_' + t])}</button>`).join('')}</div>
    ${Object.entries(H).map(([t, h]) => `<div class="hint" data-topic="${t}" hidden>${para(h)}</div>`).join('')}
    <form class="sf" novalidate>
      <label>${esc(U.email)}<input type="email" name="email" autocomplete="email" required></label>
      <label>${esc(U.message)}<textarea name="message" rows="6" required></textarea></label>
      <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="small">${esc(U.auto)}</p>
      <button class="btn p" type="submit" data-sending="${esc(U.sending)}">${esc(U.send)}</button>
      <p class="status" role="status" data-sent="${esc(U.sent)}" data-error="${esc(fill(U.error).replace(/<[^>]+>/g, ''))}"></p>
      <p class="small">${esc(U.note)} <a class="pol" href="/${WITH_PRIVACY[0].id}/confidentialite/#${code}">${esc(U.policy)}</a></p>
    </form>
  </div>
</section>`;
}).join('\n');
const SUP_CFG = { key: C.web3forms_key || '', to: C.email, games: Object.fromEntries(HELP.map(g => [g.id, g.name])), pol: HELP.filter(g => g.privacy).map(g => g.id) };
const supJs = `<script>(function(){var CFG=${JSON.stringify(SUP_CFG)};
var Q={};location.search.slice(1).split('&').forEach(function(kv){if(!kv)return;var i=kv.indexOf('=');Q[decodeURIComponent(i<0?kv:kv.slice(0,i))]=decodeURIComponent((i<0?'':kv.slice(i+1)).replace(/\\+/g,' ')).slice(0,60)});
var only=Object.keys(CFG.games).length===1?Object.keys(CFG.games)[0]:null;
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('.policy section').forEach(function(S){
  var game=null,topic=null,step2=S.querySelector('.step2'),contact=S.querySelector('.contact');
  function pickGame(g){game=g;S.querySelectorAll('.games .chip').forEach(function(b){b.classList.toggle('on',b.dataset.game===g)});
    S.querySelectorAll('.faq').forEach(function(f){f.hidden=f.dataset.game!==g});
    var pl=S.querySelector('a.pol');if(pl)pl.setAttribute('href','/'+(CFG.pol.indexOf(g)>=0?g:CFG.pol[0])+'/confidentialite/#'+S.id);
    step2.hidden=false;contact.hidden=false;}
  S.querySelectorAll('.games .chip').forEach(function(b){b.onclick=function(){pickGame(b.dataset.game)}});
  S.querySelectorAll('.topics .chip').forEach(function(b){b.onclick=function(){topic=b.dataset.topic;S.querySelectorAll('.topics .chip').forEach(function(x){x.classList.toggle('on',x===b)});
    S.querySelectorAll('.hint').forEach(function(h){h.hidden=h.dataset.topic!==topic});}});
  if(CFG.games[Q.jeu])pickGame(Q.jeu);else if(only)pickGame(only);
  var f=S.querySelector('form'),st=f.querySelector('.status'),btn=f.querySelector('button');
  f.onsubmit=function(e){e.preventDefault();if(!f.reportValidity())return;if(f.botcheck.checked)return;
    var tb=S.querySelector('.topics .chip.on'),name=CFG.games[game]||'Deepfort Games',plat=Q.p?Q.p.charAt(0).toUpperCase()+Q.p.slice(1):'';
    var subject='['+name+']'+(Q.v?' v'+Q.v:'')+(plat?' '+plat:'')+(Q.id?' #'+Q.id:'')+' · '+(tb?tb.dataset.fr:'Contact');
    var info='Jeu : '+name+'\\nVersion : '+(Q.v||'?')+'\\nPlateforme : '+(plat||'?')+'\\nID : '+(Q.id||'?')+'\\nLangue : '+S.id+'\\nSujet : '+(tb?tb.dataset.fr:'?');
    if(!CFG.key){location.href='mailto:'+CFG.to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(f.message.value+'\\n\\n---\\n'+info);return;}
    var t=btn.textContent;btn.disabled=true;btn.textContent=btn.dataset.sending;st.textContent='';
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:CFG.key,subject:subject,from_name:'Support '+name,email:f.email.value,replyto:f.email.value,message:f.message.value+'\\n\\n---\\n'+info,botcheck:false})})
    .then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;f.reset();st.textContent=st.dataset.sent;})
    .catch(function(){st.textContent=st.dataset.error;}).then(function(){btn.disabled=false;btn.textContent=t;});};
});});})();</script>`;
write('support/index.html', page({
  title: 'Aide et contact · Deepfort Games', desc: 'Aide et contact pour les jeux Deepfort Games : questions fréquentes par jeu et formulaire de contact. Help and contact.',
  bilingual: false, on: 'aide', extraHead: polJs(LANGS) + supJs,
  body: `<main class="wrap"><div class="sup policy">
  <nav class="langs" aria-label="Langue / Language">${LANGS.map(c => `<a href="#${c}" lang="${c}">${esc(SUPPORT_UI[c].name)}</a>`).join('')}</nav>
  ${sup}
</div></main>`,
}));
/* ancienne adresse de la page support de Yummy Trip : renvoie vers l'espace commun */
write('yummy-trip/support/index.html', `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Yummy Trip · Support</title><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=/support/?jeu=yummy-trip"><link rel="canonical" href="${esc(C.baseUrl)}/support/?jeu=yummy-trip">
<script>location.replace('/support/'+(location.search?location.search+'&':'?')+'jeu=yummy-trip'+location.hash)</script></head><body><a href="/support/?jeu=yummy-trip">Support</a></body></html>`);

/* ---------- mentions légales (les lignes encore « à compléter » ne s'affichent pas) ---------- */
const editeur = filled(C.societe) ? esc(C.societe) : [esc(C.studio), filled(C.societe_court) ? esc(C.societe_court) : ''].filter(Boolean).join(' · ');
const editeurEn = filled(C.societe_en) ? esc(C.societe_en) : editeur;
const idsFr = [filled(C.siret) ? `SIRET : ${esc(C.siret)}` : '', filled(C.tva_intra) ? `TVA intracommunautaire : ${esc(C.tva_intra)}` : ''].filter(Boolean).join(' · ');
const idsEn = [filled(C.siret) ? `SIRET: ${esc(C.siret)}` : '', filled(C.tva_intra) ? `EU VAT no.: ${esc(C.tva_intra)}` : ''].filter(Boolean).join(' · ');
const contactLine = [mail ? `E-mail : ${mail}` : '', filled(C.telephone) ? `Téléphone : ${esc(C.telephone)}` : ''].filter(Boolean).join(' · ');
const dirPub = filled(C.directeur_publication) ? esc(C.directeur_publication) : '';
const orgLd = filled(C.siren) ? `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Organization', name: C.studio, legalName: C.studio, url: C.baseUrl,
  logo: C.baseUrl + '/assets/logo-deepfort.webp', email: filled(C.email) ? C.email : undefined,
  identifier: [{ '@type': 'PropertyValue', propertyID: 'SIREN', value: C.siren.replace(/\s/g, '') }].concat(filled(C.siret) ? [{ '@type': 'PropertyValue', propertyID: 'SIRET', value: C.siret.replace(/\s/g, '') }] : []),
  vatID: filled(C.tva_intra) ? C.tva_intra.replace(/\s/g, '') : undefined,
  address: { '@type': 'PostalAddress', streetAddress: '64 rue Waldeck-Rousseau', postalCode: '69006', addressLocality: 'Lyon', addressCountry: 'FR' },
}).replace(/</g, '\\u003c')}</script>` : '';
write('mentions-legales/index.html', page({
  title: 'Mentions légales · Deepfort Games', desc: 'Mentions légales du site et des jeux Deepfort Games.',
  bilingual: false, extraHead: orgLd,
  body: `<main class="wrap"><div class="doc card">
  <h1>Mentions légales</h1>
  <h2>Éditeur</h2>
  <p>${editeur}${idsFr ? ' · ' + idsFr : ''}</p>
  ${contactLine ? `<p>${contactLine}</p>` : ''}
  ${dirPub ? `<p>Directeur de la publication : ${dirPub}</p>` : ''}
  <p>Les jeux ${GAMES.map(g => esc(g.name)).join(', ').replace(/, ([^,]*)$/, ' et $1')} sont édités par ${esc(C.studio)}, qui en est seul responsable.</p>
  <h2>Hébergement</h2>
  <p>GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis, téléphone : +1 877 448 4820 (<a href="https://pages.github.com" rel="noopener">pages.github.com</a>).</p>
  <h2>Propriété intellectuelle</h2>
  <p>Les jeux, textes, images et logos de ce site appartiennent à ${esc(C.studio)}, sauf mention contraire. Polices : Inter, Fredoka, Barlow Semi Condensed et Cormorant Garamond (SIL Open Font License), incluses dans le site.</p>
  <h2>Données personnelles</h2>
  <p>Ce site ne dépose aucun cookie, n’utilise aucun outil de mesure d’audience et ne charge rien depuis un autre site. Responsable du traitement : ${esc(C.studio)}${mail ? ` (${mail})` : ''}.</p>
  <p>Formulaire « Aide et contact » : si vous nous écrivez, nous recevons votre adresse e-mail, votre message, le jeu et le sujet choisis et, si vous venez d’un jeu, sa version et votre type d’appareil. Le message est transmis par le service Web3Forms (<a href="https://web3forms.com/privacy" rel="noopener">politique de confidentialité</a>), qui nous le fait suivre par e-mail. Ces informations servent uniquement à vous répondre (base : notre intérêt légitime à traiter votre demande) et sont gardées au plus 3 ans après notre dernier échange. Web3Forms et GitHub peuvent traiter des données hors de l’Union européenne, avec les garanties prévues par le droit européen.</p>
  <p>Vous pouvez demander l’accès à vos données, leur rectification, leur effacement ou vous opposer à leur utilisation en écrivant à ${mail || esc(C.studio)}. Vous pouvez aussi saisir la CNIL (<a href="https://www.cnil.fr" rel="noopener">cnil.fr</a>).</p>
  <p>Pour les jeux, voir ${WITH_PRIVACY.map(g => `la <a href="/${g.id}/confidentialite/">politique de confidentialité de ${esc(g.name)}</a>`).join(', ')}.</p>
  <h2 lang="en">Legal notice (English)</h2>
  <p lang="en">Publisher: ${editeurEn}.${idsEn ? ` ${idsEn}.` : ''}${mail ? ` Contact: ${mail}.` : ''}${dirPub ? ` Publication director: ${dirPub.replace('président', 'President')}.` : ''} Hosting: GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA, +1 877 448 4820). This site sets no cookies and uses no analytics. Messages sent with the help form go through Web3Forms, are used only to answer you and are kept at most 3 years; you can ask for access, correction or deletion at the address above.</p>
</div></main>`,
}));

/* ---------- app-ads.txt (AdMob), 404, .nojekyll, CNAME, robots ---------- */
fs.writeFileSync(path.join(OUT, 'app-ads.txt'), C.admob_publisher_id
  ? `google.com, ${C.admob_publisher_id}, DIRECT, f08c47fec0942fa0\n`
  : `# app-ads.txt de Deepfort Games : à compléter quand le compte AdMob existera.\n# Ligne à mettre (copiée depuis AdMob > Applis > app-ads.txt) :\n# google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0\n`);
write('404.html', page({ title: 'Page introuvable · Deepfort Games', desc: 'Page introuvable', body: `<main class="wrap"><section class="doc card" style="text-align:center"><h1>404</h1><p>${T('Cette page n’existe pas.', 'This page does not exist.')}</p><p style="margin-top:20px"><a class="btn p" href="/">${T('Retour à l’accueil', 'Back to home')}</a></p></section></main>` }));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
const HOST = new URL(C.baseUrl).hostname;
if (!HOST.endsWith('.github.io')) fs.writeFileSync(path.join(OUT, 'CNAME'), HOST + '\n');
fs.writeFileSync(path.join(OUT, 'robots.txt'), 'User-agent: *\nAllow: /\nDisallow: /source/\n');

const todos = Object.entries(C).filter(([k, v]) => typeof v === 'string' && /^\[.*\]$/.test(v)).map(([k]) => k);
console.log(`[build] site prêt : ${GAMES.length} jeu(x), captures ${RELEASED.map(g => `${g.name} FR ${g.shots.fr.length}/EN ${g.shots.en.length}`).join(', ')}. Non remplis (cachés) : ${todos.join(', ') || 'aucun'}`);
if (MANQUANTES.length) console.log(`[build] textes Turncore/Streetcrown encore en anglais : ${MANQUANTES.join(", ")}`);
