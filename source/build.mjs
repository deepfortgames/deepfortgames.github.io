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

/* ---------- les jeux ----------
   Pour ajouter un jeu : une entrée ici (statut 'sorti' ou 'bientot'), ses images dans assets/,
   et, quand il sort, sa FAQ et sa politique dans textes/ (même forme que Yummy Trip). */
const shotsOf = (prefix, l) => fs.readdirSync(A).filter(f => f.startsWith(`${prefix}-${l}_`) && /\.(jpg|png|webp)$/.test(f)).sort().slice(0, 6);
const GAMES = [
  {
    id: 'yummy-trip', name: 'Yummy Trip', statut: 'sorti',
    icon: has('yummy-trip-icone.png') ? '/assets/yummy-trip-icone.png' : '',
    shots: { fr: shotsOf('yt', 'fr'), en: shotsOf('yt', 'en') },
    genre: T('Cuisine · Gestion du temps', 'Cooking · Time management'),
    line: T('Du chariot à hot-dogs de New York aux grandes tables du monde entier : cuisine, sers et gagne tes pourboires dans 85 restaurants.', 'From a New York hot dog cart to the world’s finest tables: cook, serve and earn tips in 85 restaurants.'),
    play: C.play_url, appstore: C.appstore_url,
    faq: YT_FAQ, privacy: YT_PRIVACY,
  },
  { id: 'turncore', name: 'Turncore', statut: 'bientot', page: true, logo: '/assets/tc-logo.webp', cover: '/assets/tc-keyart.webp',
    genre: T('Tower defense', 'Tower defense'),
    line: T('Pose les robots de la vallée, améliore-les sur trois voies et repousse les machines de la Forge-Mère.', 'Place the valley’s robots, upgrade them along three paths and push back the Forge Mother’s machines.') },
];
const RELEASED = GAMES.filter(g => g.statut === 'sorti');

/* ---------- styles ---------- */
const UR = { latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
  cyrillic: 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116' };
const CSS = `${Object.keys(UR).map(s => `@font-face{font-family:Inter;font-weight:100 900;font-display:swap;src:url(/assets/inter-${s}.woff2) format('woff2');unicode-range:${UR[s]}}`).join('')}
@font-face{font-family:'Lilita One';font-display:swap;src:url(/assets/lilita-one.woff2) format('woff2')}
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
.home .scene{--sh:min(900px,100svh)}
.flat .scene{--sh:300px}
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
@media (prefers-reduced-motion:reduce){.scene,.scene *{animation:none!important}.scene .sp{display:none}.hero .logo{animation:none!important}}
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
@media (max-width:640px){.brand span{display:none}.nav a.lk{padding:9px 9px;font-size:14px}}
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
.hero{min-height:calc(min(860px,100svh) - 62px);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;text-align:center;padding:7vh 0 150px}
.hero .logo{width:min(250px,56vw);margin:0 auto 22px;display:block;filter:drop-shadow(0 18px 26px rgba(60,10,40,.45));animation:float 6s ease-in-out infinite}
@keyframes float{50%{transform:translateY(-10px)}}
.hero h1{max-width:820px;color:#1A1236}
.hero p{max-width:580px;margin:18px auto 30px;font-size:clamp(17px,2vw,19px);color:#2E1A3E;font-weight:550}
.hero .btn.p{background:#0D141F;color:#fff;box-shadow:0 12px 30px -10px rgba(40,10,40,.6)}.hero .btn.s{background:#fff;color:#0D141F;box-shadow:none}
.hero .row{justify-content:center}
.games{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:22px}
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
.gh .chef{display:block;width:auto;height:440px;margin:0 auto -6px -30px;filter:drop-shadow(0 16px 26px rgba(0,0,0,.35))}
@media (max-width:860px){.gh{grid-template-columns:1fr;text-align:center}.gh .txt{padding:30px 22px 28px;order:2}.gh .txt p{margin-left:auto;margin-right:auto}.gh .row{justify-content:center}.gh .chef{height:250px;margin:0 auto -30px;position:relative;z-index:1}}
.ytlogo{display:inline-flex;flex-direction:column;align-items:center;font-family:'YT Logo',var(--ff);font-weight:700;line-height:.9;letter-spacing:0;font-size:clamp(56px,8vw,92px)}
.ytlogo .y{color:#FFC43A;background:linear-gradient(#FFF6BE 6%,#FFD04A 45%,#F5901E 90%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 .05em 0 #5A2608) drop-shadow(.03em 0 0 #5A2608) drop-shadow(-.03em 0 0 #5A2608) drop-shadow(0 -.03em 0 #5A2608) drop-shadow(0 .14em .14em rgba(0,0,0,.4))}
.ytlogo .t{margin-top:-.04em;padding:.06em .42em .1em;font-size:.6em;letter-spacing:.05em;color:#fff;background:linear-gradient(#FF7B57,#D8412F);border-radius:.32em;rotate:-4deg;box-shadow:inset 0 .05em 0 rgba(255,255,255,.4),0 .08em 0 #8E2217,0 .16em .22em rgba(0,0,0,.35)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:22px}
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
.gc .cover{position:relative}.soonb{position:absolute;top:12px;left:12px;font:400 15px/1 'Lilita One',var(--ff);letter-spacing:.04em;text-transform:uppercase;color:#1a1033;background:linear-gradient(#ffe27a,#ffc61a);padding:8px 12px 7px;border-radius:10px;box-shadow:0 3px 0 #e07800}
.tcc .hd .lg{width:auto;height:58px;border-radius:0}.tcc .gn{color:var(--mu);font-size:13.5px;font-weight:600}
/* page Turncore : direction artistique du jeu (bleu-violet du titre, jaune soleil, Lilita One, contour encre, robots au cœur ambré) */
.tc body{background:#2a1795;color:#fff}
.tc .nav{background:linear-gradient(#3f7cff,#2f56e0);border-bottom:0;box-shadow:0 4px 0 #1a1033}
.tc .nav a.lk.on{color:#ffe27a}.tc .lang{background:rgba(10,5,40,.3)}.tc .lang a{color:#dbe6ff}.tc .lang a.on{background:#fff;color:#2a1795}
.lil{font-family:'Lilita One',var(--ff);font-weight:400;letter-spacing:.01em}
.ink{color:#fff;text-shadow:0 3px 0 #1a1033,2px 0 0 #1a1033,-2px 0 0 #1a1033,0 -2px 0 #1a1033,2px 2px 0 #1a1033,-2px 2px 0 #1a1033,0 6px 14px rgba(10,5,40,.45)}
.tch{position:relative;overflow:hidden;min-height:min(720px,92svh);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;padding:40px 20px 70px;background:#38b6ff url(/assets/tc-keyart.webp) 50% 35%/cover}
.tch::before{content:'';position:absolute;inset:0;background:linear-gradient(rgba(47,123,255,0) 30%,rgba(47,86,224,.55) 70%,#2f56e0)}
.tch>*{position:relative}
.tch .crumb{position:absolute;top:18px;left:max(20px,calc(50% - 540px));margin:0;background:rgba(26,16,51,.75)}
.tch .lg{width:min(520px,84vw);height:auto;filter:drop-shadow(0 10px 0 rgba(26,16,51,.35)) drop-shadow(0 18px 30px rgba(10,5,40,.45));animation:tcf 5s ease-in-out infinite}
@keyframes tcf{50%{transform:translateY(-10px) rotate(-1deg)}}
.tch h1{font-size:clamp(30px,5vw,54px);margin:14px 0 10px}
.tch p{max-width:620px;font-size:clamp(17px,2vw,19.5px);font-weight:600;text-shadow:0 2px 8px rgba(10,5,40,.6)}
.tch .row{justify-content:center;margin-top:24px}
.tc main{padding:0}
.tcpill{text-decoration:none;display:inline-flex;align-items:center;gap:10px;padding:14px 22px 13px;border-radius:16px;font:400 20px/1 'Lilita One',var(--ff);letter-spacing:.03em;color:#1a1033;background:linear-gradient(#ffe27a,#ffc61a);box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 5px 0 #e07800,0 14px 24px -10px rgba(10,5,40,.6)}
.tcpill.b{color:#fff;background:linear-gradient(#5a8cff,#2c37a6);box-shadow:inset 0 2px 0 rgba(255,255,255,.35),0 5px 0 #141a5c,0 14px 24px -10px rgba(10,5,40,.6)}
.tcs{position:relative;overflow:hidden;padding:64px 0 70px;background:linear-gradient(160deg,var(--a),var(--b))}
.tcs.t1{--a:#2f56e0;--b:#5a1fc9}.tcs.t2{--a:#ff9d2e;--b:#c8236c}.tcs.t3{--a:#16d39a;--b:#0b5c8f}
.tcs::before{content:'';position:absolute;left:50%;top:50%;width:2400px;height:2400px;margin:-1200px 0 0 -1200px;background:repeating-conic-gradient(rgba(255,255,255,.07) 0 6deg,rgba(255,255,255,0) 6deg 18deg);animation:spin 80s linear infinite}
.tcs .wrap{position:relative}
.tcs h2{font-size:clamp(32px,4.6vw,52px);text-align:center;margin-bottom:10px}
.tcs .lead{text-align:center;max-width:640px;margin:0 auto 34px;font-size:18px;font-weight:600;color:rgba(255,255,255,.92)}
@keyframes spin{to{transform:rotate(360deg)}}
.gear{position:absolute;width:var(--s);height:var(--s);opacity:.18;animation:spin var(--d) linear infinite;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='%23fff' d='M43 4h14l2 11 8 3 9-6 10 10-6 9 3 8 11 2v14l-11 2-3 8 6 9-10 10-9-6-8 3-2 11H43l-2-11-8-3-9 6-10-10 6-9-3-8-11-2V43l11-2 3-8-6-9 10-10 9 6 8-3z'/%3E%3Ccircle cx='50' cy='50' r='16' fill='%23000' fill-opacity='.35'/%3E%3C/svg%3E") 50%/contain no-repeat}
.robots{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.rb{position:relative;padding:18px 18px 20px;border-radius:24px;text-align:center;background:linear-gradient(#4a6bff,#2c37a6);box-shadow:inset 0 2px 0 rgba(255,255,255,.3),0 6px 0 #141a5c,0 20px 30px -14px rgba(10,5,40,.6)}
.rb .pic{height:170px;display:grid;place-items:end center;border-radius:18px;background:radial-gradient(circle at 50% 70%,rgba(255,216,74,.45),rgba(255,216,74,0) 60%)}
.rb .pic img{max-height:160px;width:auto;animation:bob 2.6s ease-in-out infinite;animation-delay:var(--dl)}
@keyframes bob{50%{transform:translateY(-8px)}}
.rb h3{font-size:26px;margin:12px 0 6px}.rb p{font-size:15px;color:#e3e8ff;margin-bottom:10px}.rb i{display:block;font-size:14px;color:#ffe27a;font-style:italic}
@media (max-width:960px){.robots{grid-template-columns:1fr 1fr}}@media (max-width:520px){.robots{grid-template-columns:1fr}}
.duo{display:grid;grid-template-columns:.9fr 1.1fr;gap:26px;align-items:center}
.duo .nell{position:relative;text-align:center}.duo .nell img{width:min(420px,90%);filter:drop-shadow(0 16px 24px rgba(60,5,40,.5));animation:bob 4s ease-in-out infinite}
.bubble{padding:26px 28px;border-radius:24px;background:#fff;color:#2a2152;box-shadow:0 6px 0 #e2dcff,0 22px 40px -16px rgba(40,5,40,.6)}
.bubble h3{font-size:30px;color:#c8236c;margin-bottom:6px}.bubble p{font-size:17px;margin-bottom:14px}
.foes{display:flex;gap:16px;margin-top:8px}.foe{flex:1;display:flex;gap:12px;align-items:center;padding:12px;border-radius:16px;background:#f6f4ff}
.foe img{width:64px;height:64px;object-fit:contain;animation:bob 3s ease-in-out infinite}.foe b{display:block;font-family:'Lilita One',var(--ff);font-weight:400;font-size:21px;color:#2a2152}.foe span{font-size:15px;color:#6d64a3;line-height:1.35;display:block}
@media (max-width:860px){.duo{grid-template-columns:1fr}.foes{flex-direction:column}}
.feats{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.ft3{padding:24px;border-radius:22px;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)}
.ft3 b{display:block;font-family:'Lilita One',var(--ff);font-weight:400;font-size:24px;margin-bottom:6px}.ft3 span{color:rgba(255,255,255,.9)}
@media (max-width:860px){.feats{grid-template-columns:1fr}}
.tc footer{margin-top:0;background:#1a1033;border-top:0}
@media (prefers-reduced-motion:reduce){.tch .lg,.tcs::before,.gear,.rb .pic img,.duo .nell img,.foe img{animation:none!important}}
/* pages de texte */
.doc{max-width:860px;margin:28px auto 0;padding:40px 44px 44px}
.doc h1{font-size:clamp(28px,4.4vw,42px);margin-bottom:10px}
.doc h2{font-size:clamp(19px,2.4vw,23px);margin:34px 0 10px;letter-spacing:-.02em}
.doc p{margin:.55em 0;color:#D5DEEA}.doc p.b{margin:.3em 0 .3em .8em}
[dir=rtl] .doc p.b{margin:.3em .8em .3em 0}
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
  <i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i>
  ${[[9, '9%', .45, 70, -10], [6, '22%', .3, 95, -60], [12, '3%', .25, 120, -30], [7, '58%', .3, 85, -40]].map(([h, t, o, d, dl]) => `<i class="cl" style="--h:${h * 6}px;top:${t};--o:${o};--d:${d}s;--dl:${dl}s"></i>`).join('')}
  ${Array.from({ length: 22 }, (_, i) => `<i class="sp" style="left:${(rnd(i, 1) * 100).toFixed(1)}%;--s:${(3 + rnd(i, 2) * 5).toFixed(1)}px;--d:${(7 + rnd(i, 3) * 9).toFixed(1)}s;--dl:-${(rnd(i, 4) * 16).toFixed(1)}s;--x:${((rnd(i, 5) - .5) * 120).toFixed(0)}px"></i>`).join('')}
  ${[[8, 22, 34], [86, 30, 26], [16, 62, 20], [78, 66, 30], [50, 12, 16]].map(([l, t, sz], i) => `<i class="gem" style="left:${l}%;top:${t}%;--s:${sz}px;--d:${5 + i * 1.3}s;--dl:-${i}s"></i>`).join('')}
  ${WAVE('rgba(13,20,31,.6)').replace('class="wave"', 'class="wave w2"')}${WAVE('#0D141F')}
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
${cls === 'game' ? '<div class="ybg" aria-hidden="true"></div>' : cls === 'tc' ? '' : SCENE}
<header class="nav"><div class="bar">
  <a class="brand" href="/"><img src="/assets/logo-deepfort.webp" alt="" width="46" height="36"><span>Deepfort Games</span></a>
  <a class="lk${on === 'jeux' ? ' on' : ''}" href="/#jeux">${bilingual ? T('Jeux', 'Games') : 'Jeux · Games'}</a>
  <a class="lk${on === 'aide' ? ' on' : ''}" href="/support/">${bilingual ? T('Aide et contact', 'Help') : 'Aide · Help'}</a>
  ${bilingual ? '<div class="lang"><a href="?lang=fr" data-l="fr">FR</a><a href="?lang=en" data-l="en">EN</a></div>' : ''}
</div></header>
${body}
<footer><div class="wrap ft">
  <span class="c">© 2026 ${esc(C.studio)}${filled(C.societe_court) ? ' · ' + esc(C.societe_court) : ''}</span>
  ${RELEASED.map(g => `<a href="/${g.id}/">${esc(g.name)}</a>`).join('\n  ')}
  <a href="/support/">${bilingual ? T('Aide et contact', 'Help and contact') : 'Aide et contact'}</a>
  ${RELEASED.map(g => `<a href="/${g.id}/confidentialite/">${bilingual ? T('Confidentialité', 'Privacy') : 'Confidentialité'}${RELEASED.length > 1 ? ' ' + esc(g.name) : ''}</a>`).join('\n  ')}
  <a href="/mentions-legales/">${bilingual ? T('Mentions légales', 'Legal notice') : 'Mentions légales'}</a>
</div></footer>
</body>
</html>
`;
const write = (rel, html) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };

/* ---------- accueil ---------- */
const gameCard = g => g.statut === 'sorti'
  ? `<a class="gc card" href="/${g.id}/">
      <div class="cover">${g.shots.fr[0] ? `<img class="fr-only" src="/assets/${g.shots.fr[0]}" alt="" width="1920" height="1080" loading="lazy"><img class="en-only" src="/assets/${g.shots.en[0] || g.shots.fr[0]}" alt="" width="1920" height="1080" loading="lazy">` : ''}</div>
      <div class="body">
        <div class="hd">${g.icon ? `<img src="${g.icon}" alt="" width="52" height="52">` : ''}<div><h3>${esc(g.name)}</h3><small>${g.genre}</small></div></div>
        <p class="mu">${g.line}</p>
        <span class="go">${T('Découvrir le jeu →', 'Discover the game →')}</span>
      </div>
    </a>`
  : g.page ? `<a class="gc card tcc" href="/${g.id}/">
      <div class="cover"><img src="${g.cover}" alt="" width="1600" height="900" loading="lazy"><span class="soonb">${T('Bientôt', 'Coming soon')}</span></div>
      <div class="body">
        <div class="hd"><img class="lg" src="${g.logo}" alt="${esc(g.name)}" width="640" height="244"></div>
        <small class="gn">${g.genre}</small>
        <p class="mu">${g.line}</p>
        <span class="go">${T('Découvrir le jeu →', 'Discover the game →')}</span>
      </div>
    </a>`
  : `<div class="gc card soon"><div class="door"></div><h3>${esc(g.name)}</h3><p class="mu">${T('Prochain jeu du studio, bientôt disponible.', 'The studio’s next game, coming soon.')}</p></div>`;
write('index.html', page({
  title: 'Deepfort Games · studio de jeux mobiles', desc: 'Deepfort Games, studio indépendant de jeux mobiles. Yummy Trip : un tour du monde de la cuisine en 85 restaurants.',
  cls: 'home',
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

/* ---------- page Turncore (à venir) : univers du jeu, logo, robots, Nell et la Forge-Mère ---------- */
{
  const gears = [[4, 12, 120, 40], [88, 8, 90, 30], [92, 70, 140, 50], [6, 78, 70, 26]].map(([l, t, sz, d], i) => `<i class="gear" style="left:${l}%;top:${t}%;--s:${sz}px;--d:${d}s;${i % 2 ? 'animation-direction:reverse' : ''}"></i>`).join('');
  const robot = (img, name, fr, en, sfr, sen, i) => `<div class="rb"><div class="pic"><img src="/assets/tc-${img}.webp" alt="" loading="lazy" style="--dl:-${i * .6}s"></div><h3 class="lil ink">${name}</h3><p>${T(fr, en)}</p><i>${T(sfr, sen)}</i></div>`;
  write('turncore/index.html', page({
    title: 'Turncore · tower defense · Deepfort Games', desc: 'Turncore, le prochain jeu de Deepfort Games : un tower defense où les robots de la vallée défendent Rivebrune contre la Forge-Mère.',
    cls: 'tc', on: 'jeux',
    body: `<main>
  <section class="tch">
    <a class="crumb" href="/#jeux">‹ ${T('Tous les jeux', 'All games')}</a>
    <img class="lg" src="/assets/tc-logo.webp" alt="Turncore" width="640" height="244">
    <h1 class="lil ink">${T('Défends la vallée de Rivebrune !', 'Defend the Rivebrune valley!')}</h1>
    <p>${T('Un tower defense où tu poses librement les robots de la vallée, les améliores sur trois voies et repousses les machines de la Forge-Mère.', 'A tower defense game where you freely place the valley’s robots, upgrade them along three paths and push back the Forge Mother’s machines.')}</p>
    <div class="row"><span class="tcpill">${T('Bientôt sur mobile', 'Coming soon to mobile')}</span><a class="tcpill b" href="#robots">${T('Voir les robots', 'Meet the robots')}</a></div>
  </section>
  <section class="tcs t1" id="robots">${gears}
    <div class="wrap">
      <h2 class="lil ink">${T('Les robots de la vallée', 'The valley’s robots')}</h2>
      <p class="lead">${T('Avant la guerre, ils travaillaient à la ferme. Nell les a recâblés pour défendre Rivebrune.', 'Before the war, they worked on the farm. Nell rewired them to defend Rivebrune.')}</p>
      <div class="robots">
        ${robot('herisson', 'Hérisson', 'Crache des clous tout autour de lui.', 'Sprays nails all around it.', 'Il gardait le poulailler de madame Rose. Les renards ne s’en approchaient plus.', 'He guarded Mrs. Rose’s henhouse. No fox ever came near it again.', 0)}
        ${robot('tesla', 'Tesla', 'Un robot-bobine qui lance des éclairs en chaîne.', 'A coil robot that throws chain lightning.', 'Il alimentait les lampes du village. Barnabé l’a un peu trop bien réglé.', 'He powered the village lamps. Barnabé tuned him a little too well.', 1)}
        ${robot('epouvantail', 'Épouvantail', 'Un tireur d’élite : il tire partout sur la carte.', 'A sharpshooter: it can hit anywhere on the map.', 'Il effrayait les corbeaux. Les robots, eux, ne rient plus du tout.', 'He used to scare off crows. The robots aren’t laughing either.', 2)}
        ${robot('titan', 'Titan', 'Le super-robot de la vallée : il tire plus vite que tout.', 'The valley’s super robot: it outshoots everything.', 'Personne ne sait qui l’a construit. Il est arrivé un soir, un cœur ambré dans la poitrine.', 'No one knows who built him. He showed up one night, an amber core in his chest.', 3)}
      </div>
    </div>
  </section>
  <section class="tcs t2">${gears}
    <div class="wrap duo">
      <div class="nell"><img src="/assets/tc-nell.webp" alt="Nell" width="442" height="466" loading="lazy"></div>
      <div class="bubble">
        <h3 class="lil">${T('Nell contre la Forge-Mère', 'Nell versus the Forge Mother')}</h3>
        <p>${T('Nell, la mécanicienne du village : sa clé à molette revient comme un boomerang, et elle construit des mini-tourelles. En face, la Forge-Mère envoie ses robots de guerre sur les routes de la vallée.', 'Nell, the village mechanic: her wrench comes back like a boomerang, and she builds mini-turrets. Against her, the Forge Mother sends her war robots down the valley roads.')}</p>
        <div class="foes">
          <div class="foe"><img src="/assets/tc-trot.webp" alt="" loading="lazy"><div><b>${T('Trotteur', 'Trotter')}</b><span>${T('Il marche droit sur ton atelier.', 'It marches straight for your workshop.')}</span></div></div>
          <div class="foe"><img src="/assets/tc-zeppelin.webp" alt="" loading="lazy" style="animation-delay:-1s"><div><b>${T('Zeppelin de fer', 'Iron Zeppelin')}</b><span>${T('Il lâche des Blindés quand il tombe.', 'It drops Ironclads when it goes down.')}</span></div></div>
        </div>
      </div>
    </div>
  </section>
  <section class="tcs t3">${gears}
    <div class="wrap">
      <h2 class="lil ink">${T('Ta défense, tes règles', 'Your defense, your rules')}</h2>
      <p class="lead">${T('Turncore est en fabrication. Il arrive bientôt sur téléphone.', 'Turncore is being built. It’s coming soon to phones.')}</p>
      <div class="feats">
        <div class="ft3"><b>${T('Pose où tu veux', 'Place anywhere')}</b><span>${T('Pas de cases : chaque robot se pose librement sur la carte.', 'No grid: every robot can go anywhere on the map.')}</span></div>
        <div class="ft3"><b>${T('Trois voies', 'Three paths')}</b><span>${T('Chaque robot s’améliore sur trois voies, pendant la partie.', 'Every robot upgrades along three paths, during the match.')}</span></div>
        <div class="ft3"><b>${T('Des boss géants', 'Giant bosses')}</b><span>${T('Reine du Givre, Grand Foreur, Jumeaux : la Forge ne recule devant rien.', 'Frost Queen, Great Driller, the Twins: the Forge stops at nothing.')}</span></div>
      </div>
    </div>
  </section>
</main>`,
  }));
}

/* ---------- politique de confidentialité de chaque jeu (16 langues) ---------- */
const polJs = `<script>document.documentElement.classList.add('js');
(function(){var L=${JSON.stringify(LANGS)};function pick(){var h=(location.hash||'').slice(1),q=(location.search.match(/[?&]lang=([a-z]{2})/)||[])[1],n=(navigator.language||'fr').slice(0,2).toLowerCase();var c=L.indexOf(h)>=0?h:L.indexOf(q)>=0?q:L.indexOf(n)>=0?n:'fr';document.querySelectorAll('.policy section').forEach(function(s){s.classList.toggle('hide',s.id!==c)});document.querySelectorAll('.langs a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+c)});}
window.addEventListener('hashchange',pick);document.addEventListener('DOMContentLoaded',pick);})();</script>`;
for (const g of RELEASED) {
  const pol = LANGS.map(code => {
    const P = g.privacy[code];
    return `<section id="${code}" lang="${code}" dir="${code === 'ar' ? 'rtl' : 'ltr'}">
  <h1>${esc(P.title)}</h1>
  <p class="upd">${esc(P.updated)}</p>
  ${P.s.map(([h, ps]) => `<h2>${esc(h)}</h2>\n  ${ps.map(p => p.startsWith('• ') || p.startsWith('・') ? `<p class="b">${linkify(fill(esc(p)))}</p>` : `<p>${linkify(fill(esc(p)))}</p>`).join('\n  ')}`).join('\n  ')}
</section>`;
  }).join('\n');
  write(`${g.id}/confidentialite/index.html`, page({
    title: `${g.name} · Politique de confidentialité / Privacy policy`, desc: `Politique de confidentialité de ${g.name} (Deepfort Games) : publicité Google AdMob, achats intégrés, données stockées sur le téléphone.`,
    bilingual: false, extraHead: polJs,
    body: `<main class="wrap"><div class="doc policy card">
  <nav class="langs" aria-label="Langue / Language">${LANGS.map(c => `<a href="#${c}" lang="${c}">${esc(g.privacy[c].name)}</a>`).join('')}</nav>
  ${pol}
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
  if (i === 0) a.splice(3, 1, U.receipt); /* « écris-nous à … » devient « écris-nous ci-dessous » */
  return `<details class="q"><summary>${esc(q)}</summary><div class="a">${a.map(para).join('')}</div></details>`;
}).join('')}</div>`;
const hints = U => ({ achat: U.receipt, bug: U.bugHint, autre: U.otherHint });
const sup = LANGS.map(code => {
  const U = SUPPORT_UI[code], H = hints(U);
  return `<section id="${code}" lang="${code}" dir="${code === 'ar' ? 'rtl' : 'ltr'}">
  <div class="head"><span class="eyebrow">Deepfort Games</span><h1>${esc(U.title)}</h1><p class="mu">${esc(U.intro)}</p></div>
  <div class="card blk">
    <h2>${esc(noNum(U.s1))}</h2>
    <div class="chips games">${RELEASED.map(g => `<button type="button" class="chip" data-game="${g.id}">${g.icon ? `<img src="${g.icon}" alt="" width="28" height="28">` : ''}${esc(g.name)}</button>`).join('')}</div>
  </div>
  <div class="card blk step2" hidden>
    <h2>${esc(RELEASED[0].faq[code].faq)}</h2>
    ${RELEASED.map(g => faqHtml(g, code, U)).join('')}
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
      <p class="small">${esc(U.note)} <a class="pol" href="/${RELEASED[0].id}/confidentialite/#${code}">${esc(U.policy)}</a></p>
    </form>
  </div>
</section>`;
}).join('\n');
const SUP_CFG = { key: C.web3forms_key || '', to: C.email, games: Object.fromEntries(RELEASED.map(g => [g.id, g.name])) };
const supJs = `<script>(function(){var CFG=${JSON.stringify(SUP_CFG)};
var Q={};location.search.slice(1).split('&').forEach(function(kv){if(!kv)return;var i=kv.indexOf('=');Q[decodeURIComponent(i<0?kv:kv.slice(0,i))]=decodeURIComponent((i<0?'':kv.slice(i+1)).replace(/\\+/g,' ')).slice(0,60)});
var only=Object.keys(CFG.games).length===1?Object.keys(CFG.games)[0]:null;
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('.policy section').forEach(function(S){
  var game=null,topic=null,step2=S.querySelector('.step2'),contact=S.querySelector('.contact');
  function pickGame(g){game=g;S.querySelectorAll('.games .chip').forEach(function(b){b.classList.toggle('on',b.dataset.game===g)});
    S.querySelectorAll('.faq').forEach(function(f){f.hidden=f.dataset.game!==g});
    var pl=S.querySelector('a.pol');if(pl)pl.setAttribute('href','/'+g+'/confidentialite/#'+S.id);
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
  bilingual: false, on: 'aide', extraHead: polJs + supJs,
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
const editeur = [esc(C.studio), filled(C.societe) ? esc(C.societe) : filled(C.societe_court) ? esc(C.societe_court) : ''].filter(Boolean).join(' · ');
const contactLine = [mail ? `E-mail : ${mail}` : '', filled(C.telephone) ? `Téléphone : ${esc(C.telephone)}` : ''].filter(Boolean).join(' · ');
write('mentions-legales/index.html', page({
  title: 'Mentions légales · Deepfort Games', desc: 'Mentions légales du site et des jeux Deepfort Games.',
  bilingual: false,
  body: `<main class="wrap"><div class="doc card">
  <h1>Mentions légales</h1>
  <h2>Éditeur</h2>
  <p>${editeur}</p>
  ${contactLine ? `<p>${contactLine}</p>` : ''}
  ${filled(C.directeur_publication) ? `<p>Directeur de la publication : ${esc(C.directeur_publication)}</p>` : ''}
  <h2>Hébergement</h2>
  <p>GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis (<a href="https://pages.github.com" rel="noopener">pages.github.com</a>).</p>
  <h2>Propriété intellectuelle</h2>
  <p>Les jeux, textes, images et logos de ce site appartiennent à ${esc(C.studio)}, sauf mention contraire. Polices : Inter et Fredoka (SIL Open Font License).</p>
  <h2>Données personnelles</h2>
  <p>Ce site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience. Le formulaire d’aide transmet votre message par Web3Forms. Pour les jeux, voir ${RELEASED.map(g => `la <a href="/${g.id}/confidentialite/">politique de confidentialité de ${esc(g.name)}</a>`).join(', ')}.</p>
  <h2 lang="en">Legal notice (English)</h2>
  <p lang="en">Publisher: ${editeur}${mail ? ` · Contact: ${mail}` : ''}. Hosting: GitHub Pages (GitHub, Inc., San Francisco, USA). This site sets no cookies and uses no analytics.</p>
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
