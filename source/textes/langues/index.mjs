/* Rassemble les textes de Turncore et Streetcrown des 16 langues (un fichier par langue, sur le modèle de Yummy Trip).
   Une langue absente reprend l'anglais. La politique FR/EN de Streetcrown reste celle de streetcrown-confidentialite.mjs. */
import { PRIVACY as YT } from '../yummy-trip-confidentialite.mjs';
import { PRIVACY as SC_FR_EN } from '../streetcrown-confidentialite.mjs';
const LANGS = ['fr', 'en', 'es', 'pt', 'de', 'it', 'nl', 'pl', 'tr', 'ru', 'ar', 'hi', 'id', 'ja', 'ko', 'zh'];
const T = {};
for (const l of LANGS) { try { T[l] = (await import(`./${l}.mjs`)).default; } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; } }
const pick = (l, k) => (T[l] && T[l][k]) || T.en[k];
export const MANQUANTES = LANGS.filter(l => !T[l]);
export const TC_PRIVACY = Object.fromEntries(LANGS.map(l => [l, { name: YT[l].name, ...pick(l, 'tcPrivacy') }]));
export const TC_FAQ = Object.fromEntries(LANGS.map(l => [l, pick(l, 'tcFaq')]));
export const SC_PRIVACY = Object.fromEntries(LANGS.map(l => [l, SC_FR_EN[l] || (T[l] && T[l].scPrivacy ? { name: YT[l].name, ...T[l].scPrivacy } : SC_FR_EN.en)]));
export const SC_FAQ = Object.fromEntries(LANGS.map(l => [l, pick(l, 'scFaq')]));
