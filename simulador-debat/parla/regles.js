/* REGLES DE CORRECCIÓ DEL SIMULADOR (fitxer pensat perquè una docent el puga llegir i ampliar)
   Cada línia: [què busca, què proposa, categoria].
   - 'cast'  = castellanisme o calc: es corregeix.
   - 'col'   = forma que el DNV marca com a col·loquial: en un debat formal, millor l'altra.
   - 'ort'   = error d'ortografia freqüent: es corregeix.
   - 'gram'  = error gramatical: es corregeix.
   - 'val'   = NO és cap error: forma admesa per l'AVL, però n'hi ha una de més pròpia del valencià.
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
  ['sapigut', 'sabut', 'gram'], ['donar-se compte', "adonar-se'n", 'cast'], ["donar-se conte", "adonar-se'n", 'cast'],
  // Verb haver-hi: en registre formal no concorda
  ['hi han', 'hi ha', 'gram'], ['hi havien', 'hi havia', 'gram'], ['hi hauran', 'hi haurà', 'gram'],
  // Formes admeses, però amb una alternativa més pròpia del valencià
  ['avui', 'hui', 'val'], ['vuit', 'huit', 'val'], ['aquest', 'este', 'val'], ['aquesta', 'esta', 'val'], ['aquests', 'estos', 'val'], ['aquestes', 'estes', 'val'],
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
const apos = (art, w) => { const r = (LEX[w.toLowerCase()] || [0, w])[1]; return (/^h?[iu][aeiouàèéíòóú]/i.test(r) ? { "l'": 'el ', "d'": 'de ' }[art] : art) + r; };
const cat = w => (LEX[w.toLowerCase()] || [0, 0, 'ort'])[2];
// «Avantatge» i «desavantatge» són masculins: es canvia també el determinant.
const MASC = { una: 'un', la: "l'", esta: 'este', aquesta: 'aquest', eixa: 'eixe', aquella: 'aquell', alguna: 'algun', ninguna: 'ningun', altra: 'altre', les: 'els', unes: 'uns', estes: 'estos', aquestes: 'aquests', eixes: 'eixos', aquelles: 'aquells', algunes: 'alguns', moltes: 'molts', poques: 'pocs', altres: 'altres' };
export const PATRONS = [
  [new RegExp(`${B}(${Object.keys(MASC).join('|')}) (des)?a?(?:vantatge|ventaja)(s?)${F}`, 'giu'), m => { const a = MASC[m[1].toLowerCase()]; return (a !== "l'" ? a + ' ' : m[2] ? 'el ' : a) + (m[2] ? 'desavantatge' : 'avantatge') + m[3]; }, 'gram'],
  [new RegExp(`${B}(té|tenen|tenia|tenien) que vore${F}|${B}(té|tenen|tenia|tenien) que veure${F}`, 'giu'), m => (m[1] || m[2]) + ' a veure', 'cast'],
  [new RegExp(`${B}hi ha que ${INF}`, 'giu'), m => 'cal ' + m[1], 'cast'],
  [new RegExp(`${B}hi havia que ${INF}`, 'giu'), m => 'calia ' + m[1], 'cast'],
  [new RegExp(`${B}(${Object.keys(TINDRE).join('|')}) que ${INF}`, 'giu'), m => TINDRE[m[1].toLowerCase()] + ' ' + de(m[2]), 'cast'],
  [new RegExp(`${B}lo que${F}`, 'giu'), () => 'el que', 'col'],
  [new RegExp(`${B}lo (millor|pitjor|important|principal|mateix|primer|únic|contrari)${F}`, 'giu'), m => ({ millor: 'el millor', pitjor: 'el pitjor', mateix: 'el mateix', primer: 'el primer', únic: "l'únic", important: "l'important", contrari: 'el contrari', principal: 'el principal' })[m[1].toLowerCase()], 'col'],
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
  val: { va: 'No és cap error: hi ha una forma més pròpia del valencià.', es: 'No es un error: hay una forma más propia del valenciano.', en: 'Not a mistake: there is a form more typical of Valencian.', fr: "Ce n'est pas une erreur : il existe une forme plus typique du valencien." },
  dub: { va: 'No trobe esta paraula al diccionari. És el que volies dir?', es: 'No encuentro esta palabra en el diccionario. ¿Es lo que querías decir?', en: "This word isn't in the dictionary. Is it what you meant?", fr: "Ce mot n'est pas dans le dictionnaire. Est-ce bien ce que tu voulais dire ?" }
};

/* Frases d'ajuda per a cada torn: [valencià, castellà, anglés, francés]. */
export const FRASES = {
  exp: [['Hui defensarem que…', 'Hoy defenderemos que…', 'Today we will argue that…', "Aujourd'hui, nous défendrons l'idée que…"],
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
