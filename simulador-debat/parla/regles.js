/* REGLES DE CORRECCIÓ DEL SIMULADOR (fitxer pensat perquè una docent el puga llegir i ampliar)
   Cada línia: [què busca, què proposa, categoria].
   - 'cast'  = castellanisme o calc: es corregeix.
   - 'col'   = forma que el DNV marca com a col·loquial: en un debat formal, millor l'altra.
   - 'ort'   = error d'ortografia freqüent: es corregeix.
   - 'gram'  = error gramatical: es corregeix.
   - 'gen'   = paraula que acompanya «avantatge» o «desavantatge» i que ha d'anar en masculí: es corregeix.
   - 'val'   = NO és cap error: el text NO es canvia, només se suggereix la forma més pròpia del valencià.
   Una paraula o expressió es busca sencera i sense distingir majúscules. */
export const PARAULES = [
  // Connectors i paraules de pas
  ['bueno', 'bé', 'cast'], ['entonces', 'llavors', 'cast'], ['hasta', 'fins a', 'cast'], ['vale', "d'acord", 'cast'],
  ['pero', 'però', 'ort'], ['porque', 'perquè', 'cast'], ['aunque', 'encara que', 'cast'], ['sin embargo', 'no obstant això', 'cast'],
  ['per lo tant', 'per tant', 'cast'], ['por lo tanto', 'per tant', 'cast'], ['por ejemplo', 'per exemple', 'cast'], ['per eixemple', 'per exemple', 'ort'],
  ['o siga que', 'és a dir que', 'cast'], ['además', 'a més', 'cast'], ['ademés', 'a més', 'cast'], ['encanvi', 'en canvi', 'ort'],
  ['en quant a', 'quant a', 'cast'], ['degut a que', 'pel fet que', 'cast'], ['a tot lo llarg de', 'al llarg de', 'cast'],
  ['despues', 'després', 'cast'], ['después', 'després', 'cast'], ['antes', 'abans', 'cast'], ['mientras', 'mentres', 'cast'],
  ['cuando', 'quan', 'cast'], ['donde', 'on', 'cast'], ['siempre', 'sempre', 'cast'], ['nunca', 'mai', 'cast'],
  ['yo', 'jo', 'cast'], ['apendre', 'aprendre', 'ort'], ['móvil', 'mòbil', 'cast'], ['móviles', 'mòbils', 'cast'], ['tambe', 'també', 'ort'], ['aixo', 'això', 'ort'], ['aixó', 'això', 'ort'], ['menos', 'menys', 'cast'], ['algo', 'alguna cosa', 'cast'],
  ['algún', 'algun', 'ort'], ['ningún', 'ningun', 'ort'], ['mucho', 'molt', 'cast'], ['muchos', 'molts', 'cast'], ['muchas', 'moltes', 'cast'],
  // Lèxic de debat
  ['aprendizaje', 'aprenentatge', 'cast'], ['desventaja', 'desavantatge', 'cast'], ['desventajas', 'desavantatges', 'cast'],
  ['ventaja', 'avantatge', 'cast'], ['ventajas', 'avantatges', 'cast'], ['riesgo', 'risc', 'cast'], ['riesgos', 'riscos', 'cast'],
  ['daño', 'dany', 'cast'], ['daños', 'danys', 'cast'], ['medidas', 'mesures', 'cast'], ['sociedad', 'societat', 'cast'],
  ['verdad', 'veritat', 'cast'], ['edad', 'edat', 'cast'], ['jóvenes', 'jóvens', 'cast'], ['jovenes', 'jóvens', 'cast'],
  ['redes sociales', 'xarxes socials', 'cast'], ['redes socials', 'xarxes socials', 'cast'], ['acoso', 'assetjament', 'cast'],
  ['deberes', 'deures', 'cast'], ['tarea', 'tasca', 'cast'], ['tareas', 'tasques', 'cast'], ['desarrollo', 'desenvolupament', 'cast'],
  ['desarrollar', 'desenvolupar', 'cast'], ['conseguir', 'aconseguir', 'col'], ['apoiar', 'donar suport a', 'cast'], ['apoyar', 'donar suport a', 'cast'],
  ['sapigut', 'sabut', 'gram'],
  // Verb haver-hi: en registre formal no concorda
  ['hi han', 'hi ha', 'gram'], ['hi havien', 'hi havia', 'gram'], ['hi hauran', 'hi haurà', 'gram'],
  // Formes admeses: només se suggereix l'altra
  ['avui', 'hui', 'val'], ['vuit', 'huit', 'val'],
  ['meva', 'meua', 'val'], ['meves', 'meues', 'val'], ['teva', 'teua', 'val'], ['teves', 'teues', 'val'], ['seva', 'seua', 'val'], ['seves', 'seues', 'val'],
  ['tenir', 'tindre', 'val'], ['venir', 'vindre', 'val'],
  ['penso', 'pense', 'val'], ['parlo', 'parle', 'val'], ['defenso', 'defense', 'val'], ['considero', 'considere', 'val'], ['opino', 'opine', 'val'],
  ['proposo', 'propose', 'val'], ['començo', 'comence', 'val'], ['acabo', 'acabe', 'val'], ['explico', 'explique', 'val'], ['demano', 'demane', 'val'],
  ['anglès', 'anglés', 'val'], ['francès', 'francés', 'val'], ['interès', 'interés', 'val'], ['aprèn', 'aprén', 'val'], ['depèn', 'depén', 'val'],
  ['conèixer', 'conéixer', 'val']
];

/* Obligació: «tindre que» + infinitiu no és acceptable en valencià (GVB, § 40.2.9): cal «haver de». */
const TINDRE = { tinc: 'he', tens: 'has', té: 'ha', tenim: 'hem', teniu: 'heu', tenen: 'han', tenia: 'havia', tenies: 'havies', teníem: 'havíem', teníeu: 'havíeu', tenien: 'havien',
  tindré: 'hauré', tindràs: 'hauràs', tindrà: 'haurà', tindrem: 'haurem', tindreu: 'haureu', tindran: 'hauran', tindria: 'hauria', tindries: 'hauries', tindríem: 'hauríem', tindrien: 'haurien', tindre: 'haver', tenir: 'haver' };
const INF = "(\\p{L}+(?:r|re)(?:[-'’]\\p{L}+)*)(?![\\p{L}'’-])";
const B = '(?<![\\p{L}\\p{N}·])', F = '(?![\\p{L}\\p{N}·])';
const de = inf => /^h?[aeiouàèéíòóú]/i.test(inf) ? "d'" + inf : 'de ' + inf;
const LEX = Object.fromEntries(PARAULES.filter(r => !/ /.test(r[0])).map(r => [r[0], r]));
// Davant de «hui», «huit», «iogurt»… no s'apostrofa.
const ap = (art, r) => (/^h?[iu][aeiouàèéíòóú]/i.test(r) ? { "l'": 'el ', "d'": 'de ' }[art] : art) + r;
// Una forma admesa no es canvia: «de avui» passa a «d'avui», i «de hui» queda com a segona opció.
const apos = (art, w) => { const r = LEX[w.toLowerCase()]; return !r ? ap(art, w) : r[2] === 'val' ? [ap(art, w), ap(art, r[1])] : ap(art, r[1]); };
const cat = w => { const c = (LEX[w.toLowerCase()] || [0, 0, 'ort'])[2]; return c === 'val' ? 'ort' : c; };
// «Avantatge» i «desavantatge» són masculins: es canvien també el determinant i l'adjectiu que va davant.
const MASC = { una: 'un', la: 'el', esta: 'este', aquesta: 'aquest', eixa: 'eixe', aquella: 'aquell', alguna: 'algun', ninguna: 'ningun', quina: 'quin', molta: 'molt', tanta: 'tant', poca: 'poc', les: 'els', unes: 'uns', estes: 'estos', aquestes: 'aquests', eixes: 'eixos', aquelles: 'aquells', algunes: 'alguns', quines: 'quins', moltes: 'molts', tantes: 'tants', poques: 'pocs', dues: 'dos', diverses: 'diversos' };
const POSS = { meua: 'meu', teua: 'teu', seua: 'seu', meva: 'meu', teva: 'teu', seva: 'seu', nostra: 'nostre', vostra: 'vostre', meues: 'meus', teues: 'teus', seues: 'seus', meves: 'meus', teves: 'teus', seves: 'seus', nostres: 'nostres', vostres: 'vostres' };
const DAVANT = { bona: 'bon', mala: 'mal', altra: 'altre', bones: 'bons', males: 'mals', altres: 'altres', gran: 'gran', grans: 'grans', principal: 'principal', principals: 'principals', millor: 'millor', millors: 'millors', pitjor: 'pitjor', major: 'major', majors: 'majors', possible: 'possible', possibles: 'possibles', important: 'important', importants: 'importants' };
/* Adjectius femenins i la forma masculina. La resta es dedueix de la terminació (motor.js). */
export const ADJ = { clara: 'clar', bona: 'bo', mala: 'mal', nova: 'nou', certa: 'cert', primera: 'primer', segona: 'segon', tercera: 'tercer', última: 'últim', única: 'únic', màxima: 'màxim', mínima: 'mínim', pròpia: 'propi', petita: 'petit', xicoteta: 'xicotet', directa: 'directe', indirecta: 'indirecte', concreta: 'concret', completa: 'complet', immediata: 'immediat', enorme: 'enorme', justa: 'just', injusta: 'injust', falsa: 'fals', curta: 'curt', llarga: 'llarg', alta: 'alt', baixa: 'baix', forta: 'fort', perfecta: 'perfecte', extra: 'extra', absoluta: 'absolut', segura: 'segur', pura: 'pur', seriosa: 'seriós', evident: 'evident' };
const PLURAL = { clares: 'clars', bones: 'bons', males: 'mals', noves: 'nous', certes: 'certs', primeres: 'primers', segones: 'segons', últimes: 'últims', úniques: 'únics', màximes: 'màxims', mínimes: 'mínims', pròpies: 'propis', petites: 'petits', xicotetes: 'xicotets', directes: 'directes', indirectes: 'indirectes', concretes: 'concrets', completes: 'complets', immediates: 'immediats', enormes: 'enormes', justes: 'justos', injustes: 'injustos', falses: 'falsos', curtes: 'curts', llargues: 'llargs', altes: 'alts', baixes: 'baixos', fortes: 'forts', perfectes: 'perfectes', absolutes: 'absoluts', segures: 'segurs', grans: 'grans', evidents: 'evidents' };
Object.assign(ADJ, PLURAL);
const PRE = { ...ADJ, ...POSS, ...DAVANT }, oo = o => Object.keys(o).join('|');
const avantatge = m => {
  const [, prep, det, adj, des, pl] = m, cap = (des ? 'desavantatge' : 'avantatge') + (pl || '');
  let r = MASC[det.toLowerCase()] + ' ' + (adj ? PRE[adj.toLowerCase()] + ' ' : '') + cap;
  r = r.replace(/^el (?=[aeiouàèéíòóú])/, "l'");
  const [, q, pr] = (prep || '').match(/^(?:(\p{L}+) )?(\p{L}+)?$/iu);
  if (pr) r = (q ? MASC[q.toLowerCase()] + ' ' : '') + (pr + ' ' + r).replace(/^(a|de|per) (els?) /i, (_, p, e) => ({ a: 'a' + e.slice(1), de: 'd' + e, per: 'p' + e })[p.toLowerCase()] + ' ');
  return r;
};

/* «Donar-se compte» és un calc: en valencià, «adonar-se de…» («No s'ha adonat de res», DNV).
   Amb complement: «adonar-se de…», «adonar-se que…». Sense complement: «adonar-se'n». */
const CC = '(?:compte|conte)';
const COMPL = "(?:(?<c> de(?= que )|(?= (?:(?:ara|ja|sempre|massa tard|tard|prompte|també|\\p{L}+ment) )?(?:que |de (?!seguida|colp|sobte|nou)\\p{L}|dels? |d'\\p{L})))|)";
const PERS = [
  ["em|m'|me", 'done|dono|donava|donaré|donaria|doní', 'he|havia|hauria', 'vaig|puc|vull|he de|havia de|hauria de', ["m'", 'em ', "me n'", "me'n "]],
  ["et|t'|te", 'dones|donaves|donaràs|donaries|donares', 'has|havies|hauries', 'vas|pots|vols|has de|havies de|hauries de', ["t'", 'et ', "te n'", "te'n "]],
  ["es|s'|se", 'dona|dóna|donen|dónen|donava|donaven|donarà|donaran|donaria|donarien|done|donara|donaren', 'ha|han|havia|havien|hauria|haurien', 'va|van|pot|poden|vol|volen|ha de|han de|havia de|havien de|hauria de|haurien de', ["s'", 'es ', "se n'", "se'n "]],
  ['ens', 'donem|donàvem|donarem|donaríem', 'hem|havíem|hauríem', 'vam|vàrem|podem|volem|hem de|havíem de|hauríem de', ['ens ', 'ens ', "ens n'", 'ens en ']],
  ['us', 'doneu|donàveu|donareu|donaríeu', 'heu|havíeu|hauríeu', 'vau|podeu|voleu|heu de|havíeu de|hauríeu de', ['us ', 'us ', "us n'", 'us en ']],
  ['vos', 'doneu|donàveu|donareu|donaríeu', 'heu|havíeu|hauríeu', 'vau|podeu|voleu|heu de|havíeu de|hauríeu de', ['vos ', 'vos ', "vos n'", 'vos en ']]
];
const ADONAR = [
  [new RegExp(`${B}(de )?(donar|donant)-(me|te|se|nos|vos)(?:'n|-en)? ${CC}${F}${COMPL}`, 'giu'), m => (m[1] ? "d'a" : 'a') + m[2].toLowerCase() + '-' + m[3].toLowerCase() + (m.groups.c != null ? '' : /^.os$/i.test(m[3]) ? '-en' : "'n"), 'cast'],
  ...PERS.map(([p, v, h, d, f]) => [new RegExp(`${B}(?:${p})(?<=['\\p{L}]) ?(?:(?<v>${v})|(?<h>${h}) donat|(?<d>${d}) donar) ${CC}${F}${COMPL}`, 'giu'), m => {
    const g = m.groups, aux = (g.h || g.d || '').toLowerCase(), verb = g.v ? 'a' + g.v.toLowerCase().replace('dón', 'don').replace(/^dono$/, 'done') : g.h ? 'adonat' : 'adonar';
    return f[(g.c != null ? 0 : 2) + (!aux || /^h/.test(aux) ? 0 : 1)] + (aux ? (aux + ' ').replace(/ de $/, " d'") : '') + verb;
  }, 'cast'])
];
export const PATRONS = [
  [new RegExp(`${B}(?:(a|(?:(?:una|alguna|algunes|moltes|dues) )?de|per) )?(${oo(MASC)}) (?:(${oo(PRE)}) )?(des)?a?(?:vantatge|ventaja)(s?)${F}`, 'giu'), avantatge, 'gen'],
  ...ADONAR,
  [new RegExp(`${B}(té|tenen|tenia|tenien) que vore${F}|${B}(té|tenen|tenia|tenien) que veure${F}`, 'giu'), m => (m[1] || m[2]) + ' a veure', 'cast'],
  [new RegExp(`${B}hi ha que ${INF}`, 'giu'), m => 'cal ' + m[1], 'cast'],
  [new RegExp(`${B}hi havia que ${INF}`, 'giu'), m => 'calia ' + m[1], 'cast'],
  [new RegExp(`${B}(${Object.keys(TINDRE).join('|')}) que ${INF}`, 'giu'), m => TINDRE[m[1].toLowerCase()] + ' ' + de(m[2]), 'cast'],
  [new RegExp(`${B}lo que${F}`, 'giu'), () => 'el que', 'col'],
  [new RegExp(`${B}lo (millor|pitjor|important|principal|mateix|primer|únic|contrari)${F}`, 'giu'), m => ({ millor: 'el millor', pitjor: 'el pitjor', mateix: 'el mateix', primer: 'el primer', únic: "l'únic", important: "l'important", contrari: 'el contrari', principal: 'el principal' })[m[1].toLowerCase()], 'col'],
  [new RegExp(`${B}d'avui${F}`, 'giu'), () => 'de hui', 'val'],
  // Contracció: «de el riu» → «del riu»; «de els» → «dels»
  [new RegExp(`${B}de (els|el(?! (?!h?[iu][aeiouàèéíòóú])h?[aàeèéiíoòóuú]))${F}`, 'giu'), m => 'd' + m[1].toLowerCase(), 'ort'],
  // Apostrofació de l'article i de la preposició «de»
  [new RegExp(`${B}(el|de) ((?!els?${F})(?!h?[iu][aeiouàèéíòóú])h?[aàeèéiíoòóuú]\\p{L}+)${F}`, 'giu'), m => apos(m[1].toLowerCase() === 'el' ? "l'" : "d'", m[2]), m => cat(m[2])],
  [new RegExp(`${B}la (h?[aàeèéoòóíú]\\p{L}+)${F}`, 'giu'), m => apos("l'", m[1]), m => cat(m[1])]
];

/* Explicacions de cada categoria, en la llengua que tria l'alumnat. */
export const CATEGORIES = {
  cast: { va: 'Castellanisme: en valencià es diu d\'una altra manera.', es: 'Castellanismo: en valenciano se dice de otra manera.', en: 'Borrowed from Spanish: Valencian uses a different word or structure.', fr: "Calque de l'espagnol : en valencien, on le dit autrement." },
  col: { va: 'Forma col·loquial: en un debat formal és millor l\'altra.', es: 'Forma coloquial: en un debate formal es mejor la otra.', en: 'Informal: the other form is better in a formal debate.', fr: "Forme familière : dans un débat formel, l'autre est préférable." },
  ort: { va: 'Ortografia: la paraula s\'escriu d\'una altra manera.', es: 'Ortografía: la palabra se escribe de otra manera.', en: 'Spelling: the word is written differently.', fr: "Orthographe : le mot s'écrit autrement." },
  gram: { va: 'Gramàtica: la forma o la construcció no és correcta en registre formal.', es: 'Gramática: la forma o la construcción no es correcta en registro formal.', en: 'Grammar: this form is not correct in formal speech.', fr: "Grammaire : cette forme n'est pas correcte en registre soutenu." },
  gen: { va: '«Avantatge» i «desavantatge» són paraules masculines: les paraules que les acompanyen també van en masculí.', es: '«Avantatge» y «desavantatge» son palabras masculinas: las palabras que las acompañan también van en masculino.', en: '“Avantatge” and “desavantatge” are masculine: the words that go with them must be masculine too.', fr: "« Avantatge » et « desavantatge » sont masculins : les mots qui les accompagnent le sont aussi." },
  rev: { va: '«Avantatge» i «desavantatge» són paraules masculines. Revisa si esta paraula també ha d\'anar en masculí.', es: '«Avantatge» y «desavantatge» son palabras masculinas. Revisa si esta palabra también tiene que ir en masculino.', en: '“Avantatge” and “desavantatge” are masculine. Check whether this word should be masculine too.', fr: "« Avantatge » et « desavantatge » sont masculins. Vérifie si ce mot doit aussi être au masculin." },
  val: { va: 'No és cap error. Si vols, pots usar esta altra forma, més pròpia del valencià.', es: 'No es un error. Si quieres, puedes usar esta otra forma, más propia del valenciano.', en: 'Not a mistake. If you like, you can use this other form, more typical of Valencian.', fr: "Ce n'est pas une erreur. Si tu veux, tu peux utiliser cette autre forme, plus typique du valencien." },
  dub: { va: 'No trobe esta paraula al diccionari. És el que volies dir?', es: 'No encuentro esta palabra en el diccionario. ¿Es lo que querías decir?', en: "This word isn't in the dictionary. Is it what you meant?", fr: "Ce mot n'est pas dans le dictionnaire. Est-ce bien ce que tu voulais dire ?" }
};

/* Frases d'ajuda per a cada torn: [valencià, castellà, anglés, francés]. */
export const FRASES = {
  exp: [['Hui defendrem que…', 'Hoy defenderemos que…', 'Today we will argue that…', "Aujourd'hui, nous défendrons l'idée que…"],
    ['Entenem per … el fet de…', 'Entendemos por … el hecho de…', 'By … we mean…', 'Par …, nous entendons…'],
    ['El nostre primer argument és que…', 'Nuestro primer argumento es que…', 'Our first argument is that…', 'Notre premier argument est que…'],
    ['Segons un estudi de…', 'Según un estudio de…', 'According to a study by…', 'Selon une étude de…'],
    ['Per exemple,…', 'Por ejemplo,…', 'For example,…', 'Par exemple,…'],
    ['Per tant, podem afirmar que…', 'Por tanto, podemos afirmar que…', 'Therefore, we can say that…', 'Nous pouvons donc affirmer que…']],
  ref: [["L'altre equip diu que…", 'El otro equipo dice que…', 'The other team says that…', "L'autre équipe dit que…"],
    ['No hi estem d\'acord, perquè…', 'No estamos de acuerdo, porque…', 'We disagree, because…', "Nous ne sommes pas d'accord, parce que…"],
    ['Això no sempre és així:…', 'Eso no siempre es así:…', 'That is not always the case:…', "Ce n'est pas toujours le cas :…"],
    ['Quina és la font d\'eixa dada?', '¿Cuál es la fuente de ese dato?', 'What is the source of that data?', 'Quelle est la source de cette donnée ?'],
    ['En canvi,…', 'En cambio,…', 'On the other hand,…', 'En revanche,…'],
    ['El seu argument no demostra que…', 'Su argumento no demuestra que…', 'Their argument does not prove that…', 'Leur argument ne démontre pas que…']],
  con: [['Al llarg del debat hem demostrat que…', 'A lo largo del debate hemos demostrado que…', 'Throughout the debate we have shown that…', 'Au cours du débat, nous avons démontré que…'],
    ["L'altre equip no ha pogut respondre…", 'El otro equipo no ha podido responder…', 'The other team has not been able to answer…', "L'autre équipe n'a pas pu répondre…"],
    ['En primer lloc,… En segon lloc,…', 'En primer lugar,… En segundo lugar,…', 'Firstly,… Secondly,…', 'Premièrement,… Deuxièmement,…'],
    ['En resum,…', 'En resumen,…', 'In short,…', 'En résumé,…'],
    ['Per tot això, mantenim que…', 'Por todo ello, mantenemos que…', 'For all these reasons, we maintain that…', 'Pour toutes ces raisons, nous maintenons que…'],
    ['Moltes gràcies.', 'Muchas gracias.', 'Thank you very much.', 'Merci beaucoup.']]
};
