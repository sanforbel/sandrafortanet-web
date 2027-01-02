/* Motor de correcció i d'anàlisi de la veu. Tot s'executa al dispositiu. */
import { PARAULES, PATRONS, ADJ } from './regles.js';
const sense = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f·'’-]/g, '').normalize('NFC');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const caixa = (orig, nou) => /^\p{Lu}/u.test(orig) && nou ? nou[0].toUpperCase() + nou.slice(1) : nou;
const RX = PARAULES.map(([a, b, c]) => [new RegExp(`(?<![\\p{L}\\p{N}·-])${esc(a).replace(/ /g, '\\s+')}(?![\\p{L}\\p{N}·-])`, 'giu'), b, c]);

export function neteja(t) {
  return t.replace(/’/g, "'").replace(/\s+/g, ' ').replace(/([.!?…,;:])(?=\p{L})/gu, '$1 ').replace(/\s+([,.;:!?])/g, '$1').trim();
}
/* Adjectius que seguixen «avantatge»: «un avantatge clara», «la ventaja és econòmica», «…clara i justa».
   Si se sap la forma masculina, es corregeix; si no, es marca ('rev') perquè ho revise l'alumnat. */
const NOM = /(?<![\p{L}·'-]|\p{L}')(?:\p{L}')?(?:des)?a?(?:vantatge|ventaja)s?(?![\p{L}·'-])/giu;
const PAS_ADJ = /^ (?:(?:és|són|era|eren|seria|serien|serà|seran|sembla|semblen|pareix|pareixen|resulta|resulten|i|o|ni|però|més|molt|tan|ben|massa|prou|poc|quasi|no|també) )*(\p{L}+)(?![\p{L}·'-])/iu;
const NO_ADJ = /^(una|la|les|esta|estes|aquesta|aquestes|eixa|eixes|aquella|aquelles|cada|para|contra|hasta|sobre|entre|unes|altres|moltes|totes|tota|algunes|dues|tres|sinó|dona|dones|porta|ajuda|aporta|millora|genera|provoca|facilita|evita|afecta|canvia|costa|compensa|supera|suposa|demostra|justifica|explica|implica|indica|significa|representa|consta|permet|hauria|seria|podria|nostra|ara|fora|mentres|perquè|abans|només|després|potser|vegades|ja|a|les|que|es|és|era|persones|alumnes|famílies|classes)$/i;
function masculi(w, sp) {
  const x = w.toLowerCase(); if (ADJ[x]) return ADJ[x]; if (!sp || x.length < 5) return null;
  for (const [f, m] of [[/iques$/, 'ics'], [/ica$/, 'ic'], [/ives$/, 'ius'], [/iva$/, 'iu'], [/oses$/, 'osos'], [/osa$/, 'ós'], [/àries$/, 'aris'], [/ària$/, 'ari'], [/òries$/, 'oris'], [/òria$/, 'ori'], [/ades$/, 'ats'], [/ada$/, 'at'], [/ides$/, 'its'], [/ida$/, 'it'], [/udes$/, 'uts'], [/uda$/, 'ut']])
    if (f.test(x)) { const r = x.replace(f, m); return sp.ok(r) ? r : null; }
  return null;
}
function genere(text, sp, posa) {
  for (const n of text.matchAll(NOM)) {
    let p = n.index + n[0].length;
    for (let k = 0; k < 3; k++) {
      const m = text.slice(p).match(PAS_ADJ); if (!m || NO_ADJ.test(m[1])) break;
      const w = m[1], a = p + m[0].length - w.length, v = masculi(w, sp), coord = /^ (i|o|ni|però|més) /i.test(m[0]);
      if (k && !coord) break;                                             // segon adjectiu: només amb «i», «o»…
      if (!v) { if (/(a|es)$/i.test(w) && !/(ista|istes|aire|ble|bles|ants|ents|als)$/i.test(w) && (!sp || sp.ok(w))) posa(a, w, [], 'rev', -1); break; }
      if (v !== w.toLowerCase()) posa(a, w, [caixa(w, v)], 'gen');
      p = a + w.length;
    }
  }
}
/* Retorna [{a, b, orig, sug:[…], tria, cat}] sense solapaments. tria = -1 vol dir «es deixa com estava». */
export function revisa(text, sp) {
  const out = [], lliure = (a, b) => !out.some(e => a < e.b && b > e.a);
  const posa = (a, orig, sug, cat, tria = cat === 'val' ? -1 : 0) => { const b = a + orig.length; if (orig && lliure(a, b)) out.push({ a, b, orig, sug, tria, cat }); };
  for (const [rx, f, cat] of PATRONS) for (const m of text.matchAll(rx)) posa(m.index, m[0], [].concat(f(m)).map(x => caixa(m[0], x)), typeof cat === 'function' ? cat(m) : cat);
  for (const [rx, b, cat] of RX) for (const m of text.matchAll(rx)) posa(m.index, m[0], [caixa(m[0], b)], cat);
  for (const m of text.matchAll(/(?:^|[.,;:!?]\s+)(pues)(?=[\s,])/giu)) posa(m.index + m[0].length - 4, m[1], [caixa(m[1], 'doncs')], 'cast');
  genere(text, sp, posa);
  if (sp) for (const m of text.matchAll(/[\p{L}·]+(?:['-][\p{L}·]+)*/gu)) {
    const w = m[0], a = m.index; if (!lliure(a, a + w.length)) continue;
    if (sp.ok(w)) {
      const v = w.replace(/eixo$/u, 'isc');
      if (v !== w && !/^(mateix|deix|eix|neix|peix|creix|coneix|pareix|mereix|apareix)/i.test(w) && sp.ok(v)) posa(a, w, [v], 'val');
      continue;
    }
    if (/^\p{Lu}{2,}$/u.test(w)) continue;                                            // sigles
    if (/^(?:\p{L}')?\p{Lu}/u.test(w) && a > 0 && !/[.!?…]\s*$/.test(text.slice(0, a))) continue; // noms propis
    const s = sp.suggest(w).filter(x => (x.length > 1 || w.length < 3) && (!x.includes('-') || w.includes('-'))).slice(0, 5), iguals = s.filter(x => sense(x) === sense(w));
    if (iguals.length === 1) posa(a, w, [iguals[0], ...s.filter(x => x !== iguals[0])], 'ort');
    else posa(a, w, s, 'dub', -1);
  }
  return out.sort((x, y) => x.a - y.a);
}
export function aplica(text, errors) {
  let r = '', p = 0; for (const e of errors) { r += text.slice(p, e.a) + (e.tria < 0 ? e.orig : e.sug[e.tria]); p = e.b; } return r + text.slice(p);
}

/* ---------- VEU ---------- */
const PAS = 320; // 20 ms a 16 kHz
export async function a16k(blob) {
  const C = window.AudioContext || window.webkitAudioContext, c = new C(), b = await c.decodeAudioData(await blob.arrayBuffer()); c.close();
  const o = new OfflineAudioContext(1, Math.ceil(b.duration * 16000), 16000), s = o.createBufferSource(); s.buffer = b; s.connect(o.destination); s.start();
  return (await o.startRendering()).getChannelData(0);
}
function energia(x) { const e = new Float32Array(Math.floor(x.length / PAS)); for (let i = 0; i < e.length; i++) { let s = 0; for (let j = 0; j < PAS; j++) s += x[i * PAS + j] ** 2; e[i] = 10 * Math.log10(s / PAS + 1e-10); } return e; }
function to(x, c) { // freqüència fonamental per autocorrelació normalitzada, entre 70 i 400 Hz
  const N = 640; if (c < 0 || c + N + 230 > x.length) return 0; const r = new Float32Array(229); let best = 0;
  for (let l = 40; l < 229; l++) { let s = 0, a = 0, b = 0; for (let j = 0; j < N; j += 2) { const u = x[c + j], v = x[c + j + l]; s += u * v; a += u * u; b += v * v; } r[l] = s / Math.sqrt(a * b + 1e-12); if (r[l] > best) best = r[l]; }
  if (best < .6) return 0;
  for (let l = 41; l < 228; l++) if (r[l] > best * .9 && r[l] >= r[l - 1] && r[l] >= r[l + 1]) return 16000 / l;
  return 0;
}
export function analitza(x) {
  const e = energia(x), ord = [...e].sort((a, b) => a - b), q = p => ord[Math.floor(p * (ord.length - 1))] ?? -100;
  const terra = q(.05), sostre = q(.95), llindar = Math.max(terra + 6, sostre - 30, -65), veu = Array.from(e, v => v > llindar);
  if (sostre < -55) return { buit: true };
  const ini = veu.indexOf(true), fi = veu.lastIndexOf(true); if (ini < 0) return { buit: true };
  const pauses = []; for (let i = ini, s = -1; i <= fi; i++) { if (!veu[i]) { if (s < 0) s = i; } else if (s >= 0) { if (i - s >= 15) pauses.push([s * .02, i * .02]); s = -1; } }
  const f0 = new Float32Array(e.length); for (let i = ini; i <= fi; i++) if (veu[i]) f0[i] = to(x, i * PAS);
  const st = [...f0].filter(Boolean).map(f => 12 * Math.log2(f / 100)).sort((a, b) => a - b);
  const qs = p => st[Math.floor(p * (st.length - 1))];
  return { dur: (fi - ini + 1) * .02, ini: ini * .02, fi: (fi + 1) * .02, pauses, rang: st.length > 25 ? qs(.9) - qs(.1) : null, e, f0, total: x.length / 16000 };
}
/* Talla l'àudio en trossos de 28 s com a màxim, per on hi ha menys veu. */
export function trossos(x) {
  const M = 28 * 16000, out = []; let p = 0; const e = energia(x);
  while (x.length - p > M) { let bi = 0, bv = 1e9; for (let i = Math.floor((p + 14 * 16000) / PAS); i < Math.floor((p + M) / PAS) - 10; i++) { let s = 0; for (let j = 0; j < 10; j++) s += e[i + j]; if (s < bv) { bv = s; bi = i + 5; } } out.push(x.slice(p, bi * PAS)); p = bi * PAS; }
  out.push(x.slice(p)); return out;
}

/* ---------- TEXT PER A DIR EN VEU ALTA ---------- */
const U = ['zero', 'un', 'dos', 'tres', 'quatre', 'cinc', 'sis', 'set', 'huit', 'nou', 'deu', 'onze', 'dotze', 'tretze', 'catorze', 'quinze', 'setze', 'dèsset', 'díhuit', 'dènou'], D = ['', '', 'vint', 'trenta', 'quaranta', 'cinquanta', 'seixanta', 'setanta', 'huitanta', 'noranta'];
export function numero(n) {
  if (n < 20) return U[n]; if (n < 100) return D[n / 10 | 0] + (n % 10 ? (n < 30 ? '-i-' : '-') + U[n % 10] : '');
  if (n < 1000) return (n < 200 ? 'cent' : U[n / 100 | 0] + '-cents') + (n % 100 ? ' ' + numero(n % 100) : '');
  if (n < 1e6) return (n < 2000 ? 'mil' : numero(n / 1000 | 0) + ' mil') + (n % 1000 ? ' ' + numero(n % 1000) : '');
  return String(n);
}
export function perALlegir(t) {
  return t.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1').replace(/(\d+),(\d+)/g, '$1 coma $2').replace(/\s?%/g, ' per cent').replace(/\d+/g, n => numero(+n))
    .replace(/(?<!\p{L})IA(?!\p{L})/gu, 'i a').replace(/[«»“”"()]/g, '').replace(/[…]/g, '...').replace(/\s*[—–]\s*/g, ', ');
}
/* Frases, cada una dividida en grups d'alé: el separador indica la pausa (curta o llarga). */
export function grups(t) {
  return (t.match(/[^.!?…]+(?:[.!?…]+|$)/gu) || []).map(s => s.trim()).filter(s => /\p{L}/u.test(s)).map(frase => {
    const g = []; for (const tros of frase.split(/(?<=[,;:])\s+/)) {
      const p = tros.split(' '); let ac = [];
      p.forEach((w, i) => { if (ac.length >= 6 && p.length - i >= 3 && /^(que|perquè|però|i|quan|si|on|per|amb|com|encara|mentres)$/i.test(w)) { g.push(ac.join(' ')); ac = []; } ac.push(w); });
      if (ac.length) g.push(ac.join(' '));
    } return { frase, g };
  });
}
