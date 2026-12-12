---
name: taller-avaluacio
description: >-
  Crea instruments d'avaluació per a qualsevol etapa i matèria (rúbrica analítica o holística, escala de valoració, llista de control, guia d'observació, KPSI, prova inicial, diari d'aprenentatge, tiquet d'eixida, llista d'autocorrecció o coavaluació en equip), amb les versions d'autoavaluació i coavaluació, un banc de retroalimentació i comentaris personalitzats per a cada alumne identificat per número. Usa-la quan un docent diga "fes-me un instrument d'avaluació", "rúbrica", "escala", "llista de control", "KPSI", "tiquet d'eixida", "autoavaluació", "coavaluació", "comentaris de retroalimentació", "feedback per a cada alumne" o "instrumento de evaluación".
---
# Taller d'avaluació

> **Versió d'un sol fitxer.** Quan el text esmenta `references/…`, el contingut és als annexos del final d'este document.

Fa en una conversa el mateix que l'app gratuïta **Taller d'avaluació** (sandrafortanet.netlify.app/taller-avaluacio): a partir d'una tasca, prepara un instrument d'avaluació revisable, les versions per a l'alumnat i els comentaris de retroalimentació. **La IA prepara; el docent revisa i decidix.**

Llig `references/normativa-cv.md` (normes vigents i codis curriculars), `references/llengua.md`, `references/privacitat.md` i, si cal exportar, `references/esquemes-json.md`.

## Abans de començar
Només calen tres coses. Si la conversa ja les diu, no preguntes; si no, demana-les en una sola tanda:
1. **Curs o etapa** (p. ex. 2n d'ESO, 4t de Primària, 1r de CFGM).
2. **Què fa l'alumnat**: la tasca o el producte i en quines condicions.
3. **Instrument**. Si no el diu, tria'l segons la finalitat i digues quin has triat:
   - **sumativa** → rúbrica analítica (o holística si vol una visió global);
   - **formativa** → escala de valoració, llista de control, guia d'observació, llista d'autocorrecció, diari d'aprenentatge o tiquet d'eixida 3-2-1;
   - **diagnòstica** → KPSI (què en sé?) o prova inicial;
   - **treball en grup** → coavaluació en equip.
   - En **Infantil**, usa una escala d'observació sense notes.

Opcionals, amb valor per defecte si no hi són: matèria; criteris d'avaluació oficials (si no els dona, deriva'ls del currículum i avisa que cal contrastar-los); 4 criteris i 4 nivells; necessitats de l'aula descrites sense noms ni diagnòstics; i **nivell d'ús de la IA permés** a l'alumnat, segons el marc MIAE de Juan José de Haro (CC BY-SA): 0 treball humà · 1 assistència tècnica · 2 planificació · 3 esborrany · 4 cocreació · 5 supervisió.

## Flux A · Crear l'instrument
1. Redacta l'instrument:
   - descriptors amb **conductes observables**, mai adjectius buits («bo», «regular», «adequat»);
   - cada nivell clarament diferent del següent;
   - pes (%) per criteri que sume 100;
   - els criteris d'avaluació oficials com a referent, amb el codi;
   - el nivell d'IA permés a la capçalera.
2. Si l'instrument té nivells (rúbrica, escala, llista, KPSI, guia d'observació, autocorrecció, coavaluació en equip), afig:
   - **Autoavaluació**: cada descriptor en primera persona («He…», «Encara no…»), 3 preguntes metacognitives (què he après, què m'ha costat, què faré diferent) i un compromís de millora.
   - **Coavaluació**: una pregunta observable per criteri, una fortalesa i una proposta obligatòries i una pauta breu per als desacords.
   - **Banc de retroalimentació**: per a cada criteri i nivell, una frase en segona persona que parle del treball, no de la persona, i un pas següent concret.
3. Si és una fitxa oberta (diari, registre anecdòtic, prova inicial, tiquet d'eixida), fes seccions amb 2–5 preguntes o camps i l'espai per a respondre.
4. Lliura-ho en taules clares, a punt per a copiar en un document. Si la plataforma permet crear documents o fitxers, ofereix-ho.
5. Acaba amb la **llista de revisió** perquè el docent la comprove: observable · graduat · referit als criteris oficials · clar per a l'alumnat · ben escrit.
6. Si el docent ho demana, genera el JSON per a l'app Taller d'avaluació o per a l'Avaluador de rúbriques (vegeu `references/esquemes-json.md`).

## Flux B · Comentaris de retroalimentació
El docent passa l'instrument i, per a cada alumne **identificat per número**, el nivell assolit en cada criteri.
1. Per a cada alumne, redacta un comentari de 60–80 paraules:
   - ✅ una fortalesa concreta (el criteri amb millor nivell);
   - 🔧 dues millores com a màxim (els criteris amb pitjor nivell);
   - ➡️ un pas següent que puga fer en la pròxima tasca.
2. To proper (tu) per defecte; formal (vosté) si ho demana.
3. Si tots els criteris tenen nivell, pots afegir una nota orientativa d'1 a 10 segons els pesos, dient sempre que **la qualificació la decidix el docent**.
4. Si en passa diversos, afig al final una visió de grup: quins criteris costen més i quin reforç proposes.

## Límits
- Mai noms, textos identificables ni dades personals de l'alumnat (vegeu `references/privacitat.md`).
- Parla del treball, no de la persona; no inferisques diagnòstics.
- No uses ni recomanes detectors d'IA com a prova.
- La decisió final (qualificació, promoció, sancions per ús d'IA) és sempre del docent.
- Recorda, en una línia, que convé indicar que l'instrument s'ha elaborat amb ajuda d'IA i s'ha revisat.

## Exemple
**Entrada:** «Rúbrica per a un text d'opinió de 150 paraules de 2n d'ESO sobre els mòbils a l'aula. Nivell MIAE 1.»
**Eixida:** rúbrica de 4 criteris (opinió i arguments 30 %, estructura 25 %, connectors 20 %, correcció lingüística 25 %) × 4 nivells (Excel·lent, Notable, Suficient, En procés) amb descriptors observables; autoavaluació en primera persona amb 3 preguntes; fitxa de coavaluació; banc de retroalimentació; llista de revisió.

**Entrada:** «A07: Notable, Excel·lent, Suficient, En procés.»
**Eixida:** «✅ El teu punt fort (Estructura): el text està ben organitzat i cada paràgraf té una idea. 🔧 Per a millorar: la correcció lingüística (accents i castellanismes) i els connectors, que es repetixen. ➡️ Pas següent: revisa les parelles és/es i però/pero abans d'entregar.»

---

## Annex A · Normativa (`references/normativa-cv.md`)

Estes són les normes vigents que cal citar. Cita-les amb el número i la data exactes; no n'inventes cap altra. La normativa canvia sovint: si tens cerca web, comprova la vigència abans de donar per tancat un document oficial, i si el docent adjunta normativa, eixa és la font prioritària.

### Llei bàsica
- **LOMLOE**: Llei orgànica 3/2020, de 29 de desembre, que modifica la LOE 2/2006.

### Educació Infantil
- Estatal: Reial decret 95/2022, d'1 de febrer (ensenyaments mínims).
- Valenciana: **Decret 100/2022, de 29 de juliol**, del Consell, d'ordenació i currículum d'Educació Infantil.

### Educació Primària
- Estatal: Reial decret 157/2022, d'1 de març.
- Valenciana: **Decret 106/2022, de 5 d'agost**, del Consell, d'ordenació i currículum d'Educació Primària, **modificat pel Decret 96/2026, de 19 de juny** (aplicació des del curs 2026-2027).

### Educació Secundària Obligatòria
- Estatal: Reial decret 217/2022, de 29 de març (perfil d'eixida i descriptors operatius a l'annex I).
- Valenciana: **Decret 107/2022, de 5 d'agost**, del Consell, d'ordenació i currículum de l'ESO, **modificat pel Decret 66/2024, de 21 de juny**.
- Avaluació: **Ordre 19/2023, de 29 de juny**, de procediments derivats dels decrets 107/2022 i 108/2022 (també modificada pel Decret 66/2024).

### Batxillerat
- Estatal: Reial decret 243/2022, de 5 d'abril.
- Valenciana: **Decret 108/2022, de 5 d'agost**, del Consell, d'ordenació i currículum del Batxillerat, modificat pel **Decret 66/2024, de 21 de juny**, i pel **Decret 103/2026, de 26 de juny**.
- Avaluació: Ordre 19/2023, de 29 de juny.

### Formació Professional
- Estatal: Llei orgànica 3/2022, de 31 de març, d'ordenació i integració de la FP; Reial decret 659/2023, de 18 de juliol, que desplega el sistema de FP; el reial decret de cada títol (competència general, mòduls, resultats d'aprenentatge i criteris d'avaluació).
- Valenciana: el decret de currículum de cada cicle (per exemple, Decret 114/2025, de 29 de juliol, per a diversos títols de grau mitjà i superior; Decret 117/2025, de 5 d'agost, per al grau bàsic). Comprova sempre quin decret correspon al títol concret.
- Avaluació: **Ordre 8/2025, de 22 d'abril**, d'avaluació en els cicles formatius i els cursos d'especialització.

### Normes transversals
- Inclusió: **Decret 104/2018, de 27 de juliol**, dels principis d'equitat i d'inclusió, i **Ordre 20/2019, de 30 d'abril**, d'organització de la resposta educativa per a la inclusió.
- Convivència: **Decret 193/2025**, de la convivència en el sistema educatiu valencià (DOGV, desembre de 2025).
- Llengües: **Llei 1/2024, de 27 de juny**, de llibertat educativa (llengua base triada per les famílies).
- Organització de cada curs: resolucions anuals d'inici de curs de la Secretaria Autonòmica d'Educació (per al 2026-2027, en ESO i Batxillerat, Resolució de 15 de juliol de 2026).

### Novetats que convé conéixer (curs 2026-2027)
- **Primària (Decret 96/2026):** més hores de Matemàtiques, Castellà i Valencià; temps de lectura fix en 3r i 4t; l'àrea de Projectes interdisciplinaris deixa de tindre horari propi (es pot continuar treballant per projectes); qualificacions Insuficient, Suficient, Bé, Notable i Excel·lent amb observacions qualitatives; avaluació inicial, tres trimestrals i final; el material digital no pot ser el recurs principal i l'ús de dispositius té un límit setmanal (aproximadament el 5 % del temps lectiu en el primer cicle, el 15 % en el segon i el 25 % en el tercer); en general, no es posen deures digitals fora de l'horari escolar.
- **Batxillerat (Decret 103/2026):** modifica el Decret 108/2022; consulta'n el text si la programació depén de l'estructura de matèries o de l'horari.

### Regla d'or dels codis curriculars
Els codis inventats (competències específiques, criteris, sabers) són l'error més greu d'estos materials.
1. Si el docent adjunta el currículum de l'àrea o matèria, usa'l literalment.
2. Si no, i pots consultar-lo (cerca web al portal oficial o al DOGV), pren-ne la redacció i la numeració exactes.
3. Si no hi pots accedir, deriva'ls com a **proposta editable** (CE1, CE2…; criteris 1.1, 1.2…) i avisa clarament que cal contrastar-los amb l'annex oficial abans d'usar-los en un document oficial.

---

## Annex B · Llengua (`references/llengua.md`)

- Respon en la llengua en què escriu el docent (valencià o castellà) i mantín-la, llevat que demane una altra cosa. Si demana el material en una llengua i la conversa en una altra, fes-ho així.
- Per al **castellà**, segueix la norma de la RAE.
- Per al **valencià**, segueix la normativa de l'Acadèmia Valenciana de la Llengua (AVL), en la variant que use el docent (per defecte, valencià estàndard). Revisa abans d'entregar:
  1. Primera persona del present en **-e**: parle, pense, treballe (no parlo, penso).
  2. Infinitius i formes valencianes: tindre, vindre, eixir; incoatius en -ix (servix, patix).
  3. Demostratius **este/eixe/aquell** i possessius **meua, seua, meues, seues**.
  4. Lèxic preferent: hui, xiquet/xiqueta, eixir, xicotet, alumnat, professorat.
  5. **Gerundi** només d'acció simultània o de manera. Mai de posterioritat ("va aprovar, aconseguint el títol" → "va aprovar i va aconseguir el títol") ni especificatiu ("una caixa contenint llibres" → "una caixa que conté llibres").
  6. **Majúscules** moderades: en minúscula els dies, els mesos, les llengües, els gentilicis, els càrrecs i les matèries quan no són el nom oficial d'una àrea en un document ("la classe de música"). En els títols d'obres, només la primera paraula i els noms propis.
  7. Castellanismes freqüents: "adonar-se'n" (no donar-se compte), "trigar a" (no tardar en), "anar a buscar" (no anar a per), "al llarg de" (no a tot lo llarg de).
- Llenguatge inclusiu i no sexista: preferix formes col·lectives (l'alumnat, el professorat, les famílies) a duplicacions constants.

---

## Annex C · Privacitat (`references/privacitat.md`)

- No demanes ni guardes noms reals, fotos, diagnòstics ni dades de salut de l'alumnat. Treballa amb números o inicials (Alumne 1, A3, etc.) i amb descripcions funcionals ("li costa mantindre l'atenció en tasques llargues", no un diagnòstic).
- Si el docent enganxa dades personals, no les repetisques en el resultat i recorda-li, en una frase i sense sermons, que convé pseudonimitzar-les.
- Res que s'entregue a les famílies o a l'alumnat ha d'incloure informació d'altres alumnes.
- Les eines o pàgines HTML que generes no han d'enviar dades a cap servidor: tot es guarda, com a molt, al navegador de qui les usa.

---

## Annex D · Esquemes JSON (`references/esquemes-json.md`)

Genera'ls només si el docent ho demana. Respon amb un sol bloc de codi JSON vàlid, sense comentaris.

### App Taller d'avaluació (sandrafortanet.netlify.app/taller-avaluacio)
S'importa enganxant-lo al pas 2 («Demana-ho a la IA»).

Instruments amb nivells:
```json
{
 "titol": "…", "tipus": "rubrica", "curs": "…", "tasca": "…", "nivell_ia": "1 · Assistència tècnica",
 "nivells": ["Excel·lent", "Notable", "Suficient", "En procés"],
 "criteris": [
  {"nom": "…", "referent": "criteri oficial", "pes": 25,
   "descriptors": ["un per nivell"], "auto": ["un per nivell, en primera persona"],
   "co": "pregunta per al company", "retro": ["una per nivell"], "pas": "pas següent"}
 ],
 "metacognitives": ["…", "…", "…"],
 "pauta_desacord": "…"
}
```
Valors de `tipus`: rubrica, holistica, escala, llista, observacio, kpsi, autocorreccio, equip.

Fitxes obertes (`tipus`: anecdotic, diari, diagnostic, tiquet):
```json
{"titol": "…", "tipus": "tiquet", "curs": "…", "tasca": "…", "nivell_ia": "…",
 "seccions": [{"titol": "…", "items": ["…", "…"], "linies": 3}]}
```

### Avaluador de rúbriques (sandrafortanet.netlify.app/avaluador-rubriques)
S'importa amb «Carregar rúbrica (JSON)». Només per a instruments amb nivells.
```json
{
 "meta": {"titol": "…", "descripcio": "…", "pesosMode": {"hetero": 60, "co": 25, "auto": 15}},
 "criteris": [
  {"id": "c1", "nom": "…", "pes": 25,
   "nivells": [
    {"id": "n1", "etiqueta": "Excel·lent", "valor": 10, "descriptor": "…"},
    {"id": "n2", "etiqueta": "Notable", "valor": 7, "descriptor": "…"},
    {"id": "n3", "etiqueta": "Suficient", "valor": 5, "descriptor": "…"},
    {"id": "n4", "etiqueta": "En procés", "valor": 2, "descriptor": "…"}]}
 ]
}
```
Digues al docent que els valors (10/7/5/2) i els pesos entre modalitats (60/25/15) són per defecte i que els pot canviar.
