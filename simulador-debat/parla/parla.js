import { neteja, revisa, aplica, a16k, analitza, trossos, perALlegir, grups } from './motor.js';
import { CATEGORIES, FRASES } from './regles.js';
const BASE = new URL('./', import.meta.url).href, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

/* La part de veu (gravar, transcriure, «Com ho has dit» i la veu Matxa) està amagada des del 2 de gener de 2027.
   Per a recuperar-la: VEU = true, els llocs de Hugging Face en connect-src (fitxer _headers) i els crèdits del peu. */
const VEU = false;

/* ---------- TEXTOS DE LA INTERFÍCIE ---------- */
const T = {
  va: {
    mv: '🎙 Parlar', me2: '⌨️ Escriure', mq: 'Com vols començar?', t2e: 'Escriu el text', d2e: 'Escriu la teua intervenció en valencià com sàpies: equivocar-se forma part de l\'aprenentatge.', dades: '<b>🔒 No escrigues noms ni dades personals,</b> ni teues ni d\'altres persones. El text es corregeix dins del navegador: no s\'envia ni es guarda enlloc.', phe: 'Escriu ací la teua intervenció…',
    noDic: 'El diccionari no s\'ha carregat: només s\'han aplicat les regles bàsiques.', t1: 'Parla', d1: 'És voluntari. Parla en valencià com sàpies: equivocar-se forma part de l\'aprenentatge.',
    priv: '<b>🔒 La teua veu no ix d\'este dispositiu.</b> El text es transcriu ací mateix, dins del navegador. No es guarda enlloc, no s\'envia a ningú i cap IA s\'entrena amb la teua veu. Quan tanques la pàgina, la gravació desapareix.',
    rec: '🎙 Comença a parlar', stop: '■ Ja he acabat', del: '🗑 Esborra-ho tot', trans: '✍️ Passa-ho a text', first: 'La primera vegada es baixa el programa que transcriu (uns 250 MB). Fes-ho amb wifi. Després queda guardat al navegador.',
    load: 'Baixant el programa…', prep: 'Preparant el programa…', listen: 'Escoltant la teua gravació… Pot tardar uns minuts.', max: 'Has arribat al màxim de 5 minuts.', nomic: 'No s\'ha pogut accedir al micròfon. Revisa els permisos del navegador.',
    empty: 'No s\'ha sentit cap veu. Acosta\'t al micròfon i torna-ho a provar.', err: 'No ha funcionat. Pots escriure el text a mà i continuar igualment.',
    t2: 'Comprova el text', d2: 'El programa s\'equivoca en algunes paraules. Canvia el que no hages dit. També pots escriure ací directament, sense gravar.', ph: 'Ací apareixerà el que has dit…',
    fix: '✅ Corregeix el text', fixing: 'Corregint…',
    t3: 'El teu text corregit', d3: 'Toca una paraula marcada per a saber per què canvia o per a deixar-la com estava. Les que tenen punts davall no han canviat: només són suggeriments.', none: 'No he marcat cap paraula.', sense: 'Un text sense marques pot tindre errors.', rev: 'Revisa tu:', copy: '📋 Copia el text', copied: 'Copiat!', was: VEU ? 'Has dit' : 'Has escrit', keep: 'Deixa-ho com estava',
    warn: 'Correcció automàtica orientativa, basada en la normativa de l\'AVL. Pot passar per alt errors o equivocar-se: davant del dubte, consulta el <a href="https://www.avl.gva.es/lexicval/" target="_blank" rel="noopener">Diccionari normatiu valencià</a> o pregunta a la teua professora o al teu professor.',
    t4: 'Com ho has dit', d4: 'Dades calculades al teu dispositiu. Són orientatives: no són cap nota.', speed: 'Velocitat', wpm: 'paraules/min', pauses: 'Pauses', long: 'llargues', mel: 'Entonació', st: 'semitons', legend: 'Blau: intensitat de la veu. Groc: melodia. Verd: pauses.',
    sSlow: 'Vas a poc a poc. Està bé per a entendre\'t; prova de lligar més les paraules de cada grup.', sOk: 'Bona velocitat: se\'t pot seguir bé.', sFast: 'Vas de pressa. Respira després de cada idea.',
    pFew: 'Fas poques pauses. Para un instant després de cada punt.', pOk: 'Repartixes bé les pauses.', pLong: 'Hi ha silencis llargs. Mira les frases de baix abans de tornar-hi.',
    mLow: 'La veu sona prou plana. Puja el to en les preguntes i en les paraules importants.', mOk: 'La veu puja i baixa: ajuda a mantindre l\'atenció.',
    t5: 'Torna-ho a dir', d5: 'Practica frase per frase. <b>|</b> és una pausa curta i <b>‖</b>, una de llarga.', voice: 'Veu', hear: '🔊 Escolta', me: '🎙 Repetix', mine: '▶ La meua', making: 'Creant la veu… Pot tardar.', vfirst: 'La primera vegada es baixa la veu (uns 270 MB).', vnote: 'Veu sintètica Matxa, del Barcelona Supercomputing Center. No és una persona i pot pronunciar malament alguna paraula.',
    again: '🔁 Torna a gravar la intervenció sencera', help: 'Frases que t\'ajuden', slow: 'A poc a poc'
  },
  es: {
    mv: '🎙 Hablar', me2: '⌨️ Escribir', mq: '¿Cómo quieres empezar?', t2e: 'Escribe el texto', d2e: 'Escribe tu intervención en valenciano como sepas: equivocarse forma parte del aprendizaje.', dades: '<b>🔒 No escribas nombres ni datos personales,</b> ni tuyos ni de otras personas. El texto se corrige dentro del navegador: no se envía ni se guarda en ningún sitio.', phe: 'Escribe aquí tu intervención…',
    noDic: 'El diccionario no se ha cargado: solo se han aplicado las reglas básicas.', t1: 'Habla', d1: 'Es voluntario. Habla en valenciano como sepas: equivocarse forma parte del aprendizaje.',
    priv: '<b>🔒 Tu voz no sale de este dispositivo.</b> El texto se transcribe aquí mismo, dentro del navegador. No se guarda en ningún sitio, no se envía a nadie y ninguna IA se entrena con tu voz. Cuando cierres la página, la grabación desaparece.',
    rec: '🎙 Empieza a hablar', stop: '■ Ya he terminado', del: '🗑 Bórralo todo', trans: '✍️ Pásalo a texto', first: 'La primera vez se descarga el programa que transcribe (unos 250 MB). Hazlo con wifi. Después queda guardado en el navegador.',
    load: 'Descargando el programa…', prep: 'Preparando el programa…', listen: 'Escuchando tu grabación… Puede tardar unos minutos.', max: 'Has llegado al máximo de 5 minutos.', nomic: 'No se ha podido acceder al micrófono. Revisa los permisos del navegador.',
    empty: 'No se ha oído ninguna voz. Acércate al micrófono y vuelve a probar.', err: 'No ha funcionado. Puedes escribir el texto a mano y continuar igualmente.',
    t2: 'Comprueba el texto', d2: 'El programa se equivoca en algunas palabras. Cambia lo que no hayas dicho. También puedes escribir aquí directamente, sin grabar.', ph: 'Aquí aparecerá lo que has dicho…',
    fix: '✅ Corrige el texto', fixing: 'Corrigiendo…',
    t3: 'Tu texto corregido', d3: 'Toca una palabra marcada para saber por qué cambia o para dejarla como estaba. Las que tienen puntos debajo no han cambiado: solo son sugerencias.', none: 'No he marcado ninguna palabra.', sense: 'Un texto sin marcas puede tener errores.', rev: 'Revisa tú:', copy: '📋 Copia el texto', copied: '¡Copiado!', was: VEU ? 'Has dicho' : 'Has escrito', keep: 'Déjalo como estaba',
    warn: 'Corrección automática orientativa, basada en la normativa de la AVL. Puede pasar por alto errores o equivocarse: ante la duda, consulta el <a href="https://www.avl.gva.es/lexicval/" target="_blank" rel="noopener">Diccionari normatiu valencià</a> o pregunta a tu profesora o a tu profesor.',
    t4: 'Cómo lo has dicho', d4: 'Datos calculados en tu dispositivo. Son orientativos: no son una nota.', speed: 'Velocidad', wpm: 'palabras/min', pauses: 'Pausas', long: 'largas', mel: 'Entonación', st: 'semitonos', legend: 'Azul: intensidad de la voz. Amarillo: melodía. Verde: pausas.',
    sSlow: 'Vas despacio. Está bien para que se te entienda; prueba a unir más las palabras de cada grupo.', sOk: 'Buena velocidad: se te puede seguir bien.', sFast: 'Vas deprisa. Respira después de cada idea.',
    pFew: 'Haces pocas pausas. Para un instante después de cada punto.', pOk: 'Repartes bien las pausas.', pLong: 'Hay silencios largos. Mira las frases de abajo antes de repetir.',
    mLow: 'La voz suena bastante plana. Sube el tono en las preguntas y en las palabras importantes.', mOk: 'La voz sube y baja: ayuda a mantener la atención.',
    t5: 'Vuelve a decirlo', d5: 'Practica frase a frase. <b>|</b> es una pausa corta y <b>‖</b>, una larga.', voice: 'Voz', hear: '🔊 Escucha', me: '🎙 Repite', mine: '▶ La mía', making: 'Creando la voz… Puede tardar.', vfirst: 'La primera vez se descarga la voz (unos 270 MB).', vnote: 'Voz sintética Matxa, del Barcelona Supercomputing Center. No es una persona y puede pronunciar mal alguna palabra.',
    again: '🔁 Vuelve a grabar la intervención entera', help: 'Frases que te ayudan', slow: 'Despacio'
  },
  en: {
    mv: '🎙 Speak', me2: '⌨️ Write', mq: 'How do you want to start?', t2e: 'Write your text', d2e: 'Write your speech in Valencian as best you can: making mistakes is part of learning.', dades: '<b>🔒 Do not write names or personal data,</b> yours or anyone else\'s. The text is corrected inside the browser: it is not sent or saved anywhere.', phe: 'Write your speech here…',
    noDic: 'The dictionary did not load: only the basic rules were applied.', t1: 'Speak', d1: 'This is optional. Speak Valencian as best you can: making mistakes is part of learning.',
    priv: '<b>🔒 Your voice never leaves this device.</b> It is turned into text right here, in your browser. It is not stored or sent anywhere, and no AI is trained on your voice. When you close the page, the recording is gone.',
    rec: '🎙 Start speaking', stop: '■ I have finished', del: '🗑 Delete everything', trans: '✍️ Turn it into text', first: 'The first time, the transcription program is downloaded (about 250 MB). Use wifi. After that it stays in your browser.',
    load: 'Downloading the program…', prep: 'Getting the program ready…', listen: 'Listening to your recording… This may take a few minutes.', max: 'You have reached the 5-minute limit.', nomic: 'The microphone is not available. Check your browser permissions.',
    empty: 'No voice was heard. Move closer to the microphone and try again.', err: 'That did not work. You can type the text and carry on.',
    t2: 'Check the text', d2: 'The program gets some words wrong. Change anything you did not say. You can also type here without recording.', ph: 'What you said will appear here…',
    fix: '✅ Correct the text', fixing: 'Correcting…',
    t3: 'Your corrected text', d3: 'Tap a marked word to see why it changes, or to keep it as it was. Words with dots underneath have not changed: they are only suggestions.', none: 'I have not marked any words.', sense: 'A text with no marks can still have mistakes.', rev: 'Check this yourself:', copy: '📋 Copy the text', copied: 'Copied!', was: VEU ? 'You said' : 'You wrote', keep: 'Keep it as it was',
    warn: 'This automatic correction is a guide based on the AVL standard. It can miss mistakes or be wrong: if in doubt, check the <a href="https://www.avl.gva.es/lexicval/" target="_blank" rel="noopener">Diccionari normatiu valencià</a> or ask your teacher.',
    t4: 'How you said it', d4: 'Worked out on your device. This is a guide, not a mark.', speed: 'Speed', wpm: 'words/min', pauses: 'Pauses', long: 'long', mel: 'Intonation', st: 'semitones', legend: 'Blue: loudness. Yellow: melody. Green: pauses.',
    sSlow: 'You speak slowly. That makes you easy to understand; try linking the words in each group more.', sOk: 'Good speed: you are easy to follow.', sFast: 'You speak fast. Breathe after each idea.',
    pFew: 'You make few pauses. Stop for a moment after each full stop.', pOk: 'Your pauses are well spread.', pLong: 'There are some long silences. Look at the sentences below before you try again.',
    mLow: 'Your voice sounds rather flat. Raise it in questions and on important words.', mOk: 'Your voice goes up and down: that keeps people listening.',
    t5: 'Say it again', d5: 'Practise one sentence at a time. <b>|</b> is a short pause and <b>‖</b> is a long one.', voice: 'Voice', hear: '🔊 Listen', me: '🎙 Repeat', mine: '▶ Mine', making: 'Creating the voice… This may take a while.', vfirst: 'The first time, the voice is downloaded (about 270 MB).', vnote: 'Matxa synthetic voice, by the Barcelona Supercomputing Center. It is not a person and may mispronounce some words.',
    again: '🔁 Record the whole speech again', help: 'Useful phrases', slow: 'Slowly'
  },
  fr: {
    mv: '🎙 Parler', me2: '⌨️ Écrire', mq: 'Comment veux-tu commencer ?', t2e: 'Écris le texte', d2e: 'Écris ton intervention en valencien comme tu sais : se tromper fait partie de l\'apprentissage.', dades: '<b>🔒 N\'écris ni noms ni données personnelles,</b> ni les tiens ni ceux d\'autres personnes. Le texte est corrigé dans le navigateur : il n\'est ni envoyé ni enregistré.', phe: 'Écris ton intervention ici…',
    noDic: 'Le dictionnaire ne s\'est pas chargé : seules les règles de base ont été appliquées.', t1: 'Parle', d1: "C'est facultatif. Parle en valencien comme tu peux : se tromper fait partie de l'apprentissage.",
    priv: "<b>🔒 Ta voix ne quitte pas cet appareil.</b> Elle est transcrite ici même, dans le navigateur. Elle n'est ni conservée ni envoyée, et aucune IA n'est entraînée avec ta voix. Quand tu fermes la page, l'enregistrement disparaît.",
    rec: '🎙 Commence à parler', stop: "■ J'ai fini", del: '🗑 Tout effacer', trans: '✍️ Transcrire', first: 'La première fois, le programme de transcription est téléchargé (environ 250 Mo). Utilise le wifi. Ensuite, il reste dans le navigateur.',
    load: 'Téléchargement du programme…', prep: 'Préparation du programme…', listen: 'Écoute de ton enregistrement… Cela peut prendre quelques minutes.', max: 'Tu as atteint la limite de 5 minutes.', nomic: "Impossible d'accéder au micro. Vérifie les autorisations du navigateur.",
    empty: "Aucune voix n'a été détectée. Rapproche-toi du micro et réessaie.", err: "Cela n'a pas fonctionné. Tu peux écrire le texte et continuer.",
    t2: 'Vérifie le texte', d2: "Le programme se trompe sur certains mots. Change ce que tu n'as pas dit. Tu peux aussi écrire ici directement, sans enregistrer.", ph: 'Ce que tu as dit apparaîtra ici…',
    fix: '✅ Corriger le texte', fixing: 'Correction…',
    t3: 'Ton texte corrigé', d3: "Touche un mot marqué pour savoir pourquoi il change ou pour le laisser comme avant. Les mots soulignés en pointillés n'ont pas changé : ce sont de simples suggestions.", none: "Je n'ai marqué aucun mot.", sense: 'Un texte sans marques peut contenir des erreurs.', rev: 'À vérifier toi-même :', copy: '📋 Copier le texte', copied: 'Copié !', was: VEU ? 'Tu as dit' : 'Tu as écrit', keep: 'Laisser comme avant',
    warn: "Correction automatique indicative, fondée sur la norme de l'AVL. Elle peut manquer des erreurs ou se tromper : en cas de doute, consulte le <a href=\"https://www.avl.gva.es/lexicval/\" target=\"_blank\" rel=\"noopener\">Diccionari normatiu valencià</a> ou demande à ton enseignant ou enseignante.",
    t4: "Comment tu l'as dit", d4: "Calculé sur ton appareil. C'est une indication, pas une note.", speed: 'Vitesse', wpm: 'mots/min', pauses: 'Pauses', long: 'longues', mel: 'Intonation', st: 'demi-tons', legend: 'Bleu : intensité. Jaune : mélodie. Vert : pauses.',
    sSlow: 'Tu parles lentement. On te comprend bien ; essaie de mieux lier les mots de chaque groupe.', sOk: 'Bonne vitesse : on te suit bien.', sFast: 'Tu parles vite. Respire après chaque idée.',
    pFew: "Tu fais peu de pauses. Arrête-toi un instant après chaque point.", pOk: 'Tes pauses sont bien réparties.', pLong: 'Il y a de longs silences. Regarde les phrases ci-dessous avant de recommencer.',
    mLow: 'Ta voix est assez plate. Monte le ton dans les questions et sur les mots importants.', mOk: "Ta voix monte et descend : cela aide à garder l'attention.",
    t5: 'Redis-le', d5: 'Entraîne-toi phrase par phrase. <b>|</b> est une pause courte et <b>‖</b>, une longue.', voice: 'Voix', hear: '🔊 Écouter', me: '🎙 Répéter', mine: '▶ La mienne', making: 'Création de la voix… Cela peut prendre du temps.', vfirst: 'La première fois, la voix est téléchargée (environ 270 Mo).', vnote: "Voix synthétique Matxa, du Barcelona Supercomputing Center. Ce n'est pas une personne et elle peut mal prononcer certains mots.",
    again: "🔁 Réenregistrer toute l'intervention", help: 'Phrases utiles', slow: 'Lentement'
  }
};
const IDX = { va: 0, es: 1, en: 2, fr: 3 };
let L = 'va'; try { const g = localStorage.getItem('lliga-parla-llengua'); if (T[g]) L = g; } catch (e) {}
const t = k => T[L][k];

/* ---------- PARLAR O ESCRIURE ---------- */
let mode = VEU ? 'veu' : 'text'; if (VEU) try { if (localStorage.getItem('lliga-parla-mode') === 'text') mode = 'text'; } catch (e) {}
function pintaMode() {
  const e = mode === 'text'; $$('#xMode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mode));
  $('#xSpeak').hidden = e; $('#xT2').textContent = t(e ? 't2e' : 't2'); $('#xD2').textContent = t(e ? 'd2e' : 'd2');
  $('#xText').placeholder = t(e ? 'phe' : 'ph'); $('#xAgain').hidden = e; if (e) $('#xCom').hidden = true;
}
function posaMode(m) { if (pres || !VEU) return; mode = m; try { localStorage.setItem('lliga-parla-mode', m); } catch (e) {} pintaMode(); pintaCom(); }

/* ---------- ESTAT: només en memòria ---------- */
let pres = null, clip = null, mostres = null, info = null, text = '', errors = [], obert = -1, asr = null, tts = null, torn = 'exp', veu = 6, lent = false, sp = null, feina = 0;
const veus = new Map(), meues = new Map();

/* ---------- GRAVACIÓ ---------- */
async function grava(onend, max) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } });
  const ty = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find(x => window.MediaRecorder && MediaRecorder.isTypeSupported(x));
  const mr = new MediaRecorder(stream, ty ? { mimeType: ty } : undefined), c = []; let to = 0;
  mr.ondataavailable = e => e.data.size && c.push(e.data);
  mr.onstop = () => { clearTimeout(to); stream.getTracks().forEach(x => x.stop()); onend(new Blob(c, { type: mr.mimeType })); };
  mr.start(); to = setTimeout(() => mr.state !== 'inactive' && mr.stop(), max * 1000);
  return { stop: () => mr.state !== 'inactive' && mr.stop() };
}
const diu = (id, m) => { $(id).textContent = m || ''; };
const barra = (id, v) => { const b = $(id); b.hidden = v == null; if (v != null) b.value = v; };

function oblidaVeu() { if (clip) URL.revokeObjectURL(clip.url); clip = null; mostres = null; info = null; }
async function posaClip(blob) {
  oblidaVeu(); $('#xTrans').disabled = true; clip = { blob, url: URL.createObjectURL(blob) };
  $('#xAudio').src = clip.url; $('#xClip').hidden = false; $('#xCom').hidden = true; diu('#xMsg', '');
  try { mostres = await a16k(blob); info = analitza(mostres); if (info.buit) diu('#xMsg', t('empty')); } catch (e) { mostres = null; diu('#xMsg', t('err')); }
  $('#xTrans').disabled = !mostres || !!info.buit;
}
let tic = null;
$('#xRec').onclick = async () => {
  if (pres) { pres.stop(); return; }
  try {
    const t0 = performance.now();
    pres = await grava(b => { pres = null; clearInterval(tic); $('#xRec').textContent = t('rec'); $('#xRec').classList.remove('red'); posaClip(b); }, 300);
    $('#xRec').textContent = t('stop'); $('#xRec').classList.add('red'); $('#xClip').hidden = true;
    tic = setInterval(() => diu('#xMsg', '● ' + mmss((performance.now() - t0) / 1000) + ' / 5:00'), 250);
  } catch (e) { pres = null; diu('#xMsg', t('nomic')); }
};
function mata() { asr && asr.terminate(); asr = null; feina++; }
$('#xDel').onclick = () => { mata(); oblidaVeu(); $('#xAudio').removeAttribute('src'); $('#xClip').hidden = true; $('#xText').value = ''; text = ''; errors = [];
  meues.forEach(u => URL.revokeObjectURL(u)); meues.clear(); veus.forEach(u => URL.revokeObjectURL(u)); veus.clear(); barra('#xBar', null); diu('#xMsg', ''); $('#xOut').hidden = true; $('#xCom').hidden = true; $('#xRep').hidden = true; };

$('#xTrans').onclick = () => {
  if (!mostres) return; const meu = ++feina; $('#xTrans').disabled = true; diu('#xMsg', t('prep')); barra('#xBar', 0);
  tts && tts.terminate(); tts = null; // un sol model en memòria: els dispositius del centre són modestos
  asr = asr || new Worker(BASE + 'asr-worker.js', { type: 'module' });
  const fi = m => { $('#xTrans').disabled = false; barra('#xBar', null); diu('#xMsg', m); };
  asr.onerror = () => { if (meu === feina) { mata(); fi(t('err')); } };
  asr.onmessage = ({ data: d }) => {
    if (meu !== feina) return;
    if (d.t === 'load') { diu('#xMsg', `${t('load')} ${Math.round(d.loaded / 1e6)} MB`); barra('#xBar', Math.min(1, d.loaded / d.total)); }
    if (d.t === 'ready') { diu('#xMsg', t('listen')); barra('#xBar', .03); }
    if (d.t === 'part') { barra('#xBar', d.i / d.n); $('#xText').value = neteja(d.text); }
    if (d.t === 'done') { $('#xText').value = neteja(d.text); fi(''); pintaCom(); $('#xStep2').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    if (d.t === 'error') { mata(); fi(t('err')); }
  };
  asr.postMessage({ parts: trossos(mostres.slice(Math.max(0, (info.ini - .3) * 16000), (info.fi + .3) * 16000)) });
};

/* ---------- CORRECCIÓ ---------- */
$('#xFix').onclick = async () => {
  const s = neteja($('#xText').value); if (!s) return; $('#xText').value = s; $('#xFix').disabled = true; diu('#xMsg2', t('fixing'));
  let avis = '';
  try { if (!sp) sp = await (await import('./speller.js')).speller(BASE); } catch (e) { sp = null; avis = t('noDic'); }
  text = s; errors = revisa(s, sp); obert = -1; $('#xFix').disabled = false; diu('#xMsg2', avis);
  pintaText(); pintaRep(); if (info && !info.buit) pintaCom(); $('#xOut').hidden = false; $('#xOut').scrollIntoView({ behavior: 'smooth', block: 'start' });
};
function pintaText() {
  let r = '', p = 0;
  errors.forEach((e, i) => { r += h(text.slice(p, e.a)) + `<button class="xm x-${e.cat} ${e.tria < 0 ? 'no' : ''}" data-i="${i}" aria-expanded="${i === obert}">${h(e.tria < 0 ? e.orig : e.sug[e.tria])}</button>`; p = e.b; });
  $('#xFinal').innerHTML = r + h(text.slice(p)); $('#xNone').hidden = errors.length > 0;
  const rv = errors.filter(e => e.cat === 'rev'); $('#xRev').hidden = !rv.length;
  $('#xRev').innerHTML = rv.length ? `<b>👀 ${h(t('rev'))}</b> ${rv.map(e => `<b lang="ca-valencia">«${h(e.orig)}»</b>`).join(', ')}. ${h(CATEGORIES.rev[L])}` : '';
  const e = errors[obert], box = $('#xWhy'); box.hidden = !e;
  if (e) { const va = CATEGORIES[e.cat].va, al = CATEGORIES[e.cat][L];
    box.innerHTML = `<div>${h(t('was'))}: <b lang="ca-valencia">«${h(e.orig)}»</b></div><p>${h(al)}${L !== 'va' ? `<br><small lang="ca-valencia">${h(va)}</small>` : ''}</p><div class="seg">` +
      e.sug.map((s, k) => `<button data-k="${k}" aria-pressed="${e.tria === k}" lang="ca-valencia">${h(s)}</button>`).join('') + `<button data-k="-1" aria-pressed="${e.tria < 0}">${h(t('keep'))}</button></div>`;
    box.querySelectorAll('button').forEach(b => b.onclick = () => { e.tria = +b.dataset.k; pintaText(); pintaRep(); }); }
  $$('#xFinal .xm').forEach(b => b.onclick = () => { const i = +b.dataset.i; obert = obert === i ? -1 : i; pintaText(); $(`#xFinal .xm[data-i="${i}"]`).focus(); });
}
$('#xCopy').onclick = async () => { try { await navigator.clipboard.writeText(aplica(text, errors)); $('#xCopy').textContent = t('copied'); setTimeout(() => { $('#xCopy').textContent = t('copy'); }, 1500); } catch (e) {} };

/* ---------- COM HO HAS DIT ---------- */
function pintaCom() {
  if (!info || info.buit || mode === 'text') return; $('#xCom').hidden = false;
  const w = ($('#xText').value.match(/[\p{L}\p{N}][\p{L}\p{N}·'’-]*/gu) || []).length, wpm = Math.round(w / info.dur * 60), min = info.dur / 60, ll = info.pauses.filter(([a, b]) => b - a > 1.5).length, np = info.pauses.length;
  const c = (k, v, u, m) => `<div class="arg"><b>${h(t(k))}</b><span class="xn">${v}</span> ${h(u)}<div class="d" style="margin:6px 0 0">${h(m)}</div></div>`;
  $('#xStats').innerHTML = (w ? c('speed', wpm, t('wpm'), t(wpm < 100 ? 'sSlow' : wpm > 165 ? 'sFast' : 'sOk')) : '') +
    c('pauses', np, ll ? `(${ll} ${t('long')})` : '', t(ll / min > 2 ? 'pLong' : np / min < 6 ? 'pFew' : 'pOk')) +
    (info.rang != null ? c('mel', info.rang.toFixed(0), t('st'), t(info.rang < 5 ? 'mLow' : 'mOk')) : '');
  const cv = $('#xPlot'), W = cv.width = Math.max(600, cv.clientWidth * 2), H = cv.height = 240, g = cv.getContext('2d'), D = info.total, n = info.e.length, css = getComputedStyle(document.documentElement);
  const X = s => s / D * W, max = Math.max(...info.e), lo = max - 50;
  g.fillStyle = css.getPropertyValue('--green'); g.globalAlpha = .35; info.pauses.forEach(([a, b]) => g.fillRect(X(a), 0, Math.max(2, X(b - a)), H));
  g.globalAlpha = .55; g.fillStyle = css.getPropertyValue('--af'); for (let x = 0; x < W; x += 3) { const k = Math.floor(x / W * n), a = Math.max(0, (info.e[k] - lo) / 50) * H * .5; g.fillRect(x, H - a, 2, a); }
  const f = [...info.f0].filter(Boolean).sort((a, b) => a - b); if (f.length) { const a = Math.log2(f[f.length * .03 | 0]), b = Math.log2(f[f.length * .97 | 0]) + .01; g.globalAlpha = 1; g.fillStyle = css.getPropertyValue('--gold');
    for (let i = 0; i < n; i++) if (info.f0[i]) { const y = (Math.log2(info.f0[i]) - a) / (b - a); if (y >= 0 && y <= 1) g.fillRect(i / n * W - 2, H * .48 - y * H * .44, 5, 5); } }
}

/* ---------- REPETIX ---------- */
let frases = [], grav = null, son = new Audio();
function pintaRep() {
  if (!VEU) return;
  frases = grups(aplica(text, errors)); $('#xRep').hidden = !frases.length;
  $('#xFr').innerHTML = frases.map((f, i) => `<li class="arg" data-i="${i}"><div class="xg" lang="ca-valencia">${f.g.map((x, k) => h(x) + (k < f.g.length - 1 ? ' <i>|</i> ' : ' <i>‖</i>')).join('')}</div>
    <div class="row"><button class="mini" data-a="hear">${t('hear')}</button><button class="mini" data-a="me">${t('me')}</button><button class="mini" data-a="mine" ${meues.has(f.frase) ? '' : 'hidden'}>${t('mine')}</button></div></li>`).join('');
}
$('#xFr').onclick = async ev => {
  const b = ev.target.closest('button'); if (!b) return; const f = frases[+b.closest('li').dataset.i].frase, a = b.dataset.a; son.pause();
  if (a === 'mine') { son.src = meues.get(f); son.play(); }
  if (a === 'me') { if (grav) { grav.stop(); return; }
    try { grav = await grava(bl => { grav = null; if (meues.has(f)) URL.revokeObjectURL(meues.get(f)); meues.set(f, URL.createObjectURL(bl)); b.textContent = t('me'); const m = b.parentElement.querySelector('[data-a="mine"]'); m.hidden = false; }, 40); b.textContent = t('stop'); } catch (e) { diu('#xMsg5', t('nomic')); } }
  if (a === 'hear') { const k = veu + '|' + lent + '|' + f; if (veus.has(k)) { son.src = veus.get(k); son.play(); return; } locuta(f, k); }
};
function ocupat(v) { $$('#xFr [data-a="hear"]').forEach(b => { b.disabled = v; }); }
function locuta(f, k) {
  ocupat(true); diu('#xMsg5', t('making')); asr && asr.terminate(); asr = null;
  tts = tts || new Worker(BASE + 'tts-worker.js', { type: 'module' });
  const fi = m => { ocupat(false); barra('#xBar5', null); diu('#xMsg5', m); };
  tts.onerror = () => { tts && tts.terminate(); tts = null; fi(t('err')); };
  tts.onmessage = ({ data: d }) => {
    if (d.t === 'load') { diu('#xMsg5', `${t('vfirst')} ${Math.round(d.loaded / 1e6)} MB`); barra('#xBar5', d.loaded / d.total); }
    if (d.t === 'ready') { diu('#xMsg5', t('making')); barra('#xBar5', null); }
    if (d.t === 'audio') { const u = URL.createObjectURL(wav(d.pcm, d.sr)); veus.set(k, u); fi(''); son.src = u; son.play().catch(() => {}); }
    if (d.t === 'error') { tts.terminate(); tts = null; fi(t('err')); }
  };
  tts.postMessage({ id: k, text: perALlegir(f), voice: veu, scale: lent ? 1.3 : 1 });
}
function wav(x, sr) {
  const v = new DataView(new ArrayBuffer(44 + x.length * 2)), s = (o, q) => [...q].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  s(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true); return new Blob([v], { type: 'audio/wav' });
}
$('#xVoice').onchange = e => { veu = +e.target.value; }; $('#xSlow').onchange = e => { lent = e.target.checked; };
$('#xAgain').onclick = () => { $('#v-parla').scrollIntoView({ behavior: 'smooth' }); if (!pres) $('#xRec').click(); };

/* ---------- LLENGUA I FRASES D'AJUDA ---------- */
function pintaFrases() {
  $$('#xTorn button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === torn));
  $('#xPhr').innerHTML = FRASES[torn].map(f => `<li><div><b lang="ca-valencia">${h(f[0])}</b>${L !== 'va' ? `<br><small>${h(f[IDX[L]])}</small>` : ''}</div></li>`).join('');
}
function llengua() {
  $$('#v-parla [data-t18]').forEach(el => { el.innerHTML = t(el.dataset.t18); }); pintaMode(); $('#v-parla').lang = L === 'va' ? 'ca-valencia' : L;
  if (pres) $('#xRec').textContent = t('stop'); pintaFrases(); if (text) { pintaText(); pintaRep(); } pintaCom();
}
$('#xLang').value = L; $('#xLang').onchange = e => { L = e.target.value; try { localStorage.setItem('lliga-parla-llengua', L); } catch (x) {} llengua(); };
$$('#xTorn button').forEach(b => b.onclick = () => { torn = b.dataset.t; pintaFrases(); });
$$('#xMode button').forEach(b => { b.onclick = () => posaMode(b.dataset.m); });
$('#xTria').hidden = !VEU;
llengua();

/* Des de «Practica un torn»: reaprofita una gravació que ja s'ha fet. */
if (VEU) window.parlaDesDe = async url => { document.querySelector('.tab[data-v="parla"]').click(); posaMode('veu'); await posaClip(await (await fetch(url)).blob()); };
