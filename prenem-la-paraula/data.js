/* Dades del Banc d'activitats orals */
const CICLES={I:'Infantil (3-5 anys)','1':'1r cicle de Primària (1r-2n)','2':'2n cicle de Primària (3r-4t)','3':'3r cicle de Primària (5é-6é)',E:'1r i 2n d\u2019ESO'};
const CCURT={I:'Infantil','1':'1r cicle','2':'2n cicle','3':'3r cicle',E:'ESO'};
const DIMS={F:'Física',L:'Lingüística',C:'Cognitiva',S:'Socioemocional'};
const TIPUS={escolta:'Escolta i clima',joc:'Joc',narracio:'Narració',veu:'Veu i cos',exposicio:'Exposició',tertulia:'Tertúlia i diàleg',critic:'Pensament crític',debat:'Debat i argumentació',digital:'Digital i IA'};
const OBJ={clima:'Clima i perdre la por',escoltar:'Escoltar',narrar:'Contar i descriure',veu:'Veu i cos',exposar:'Parlar en públic',conversar:'Conversar i tertúlia',pensar:'Pensament crític',argumentar:'Argumentar i debatre',llegir:'Lectura en veu alta'};
const TEMPS={c:'Fins a 10 min',m:'De 15 a 30 min',l:'Més de 30 min'};
const AGR={gran:'Gran grup',petit:'Petits grups',parella:'Parelles',individual:'Individual'};

/* Activitats: c=cicles, d=dimensions, t=durada en min, g=agrupament, o=objectius, ce=competències específiques, s=sabers */
const A=[
{id:'rogle',n:'El rogle i l\u2019objecte de paraula',tp:'escolta',c:'I12',d:'SF',t:10,g:'gran',o:'clima escoltar conversar',ce:[6],s:['IO1','IO3','IO4'],
desc:'Asseguts en rogle, només parla qui té l\u2019objecte (un peluix, un micròfon de fusta). Qui vol parlar obri la mà, sense interrompre.',
p:['Seieu en rogle, sense taules pel mig, de manera que tothom es veja.','Presenteu l\u2019objecte i pacteu dos normes: qui el té parla, la resta escolta.','Qui vol la paraula obri la mà; qui parla li passa l\u2019objecte en acabar.','Qui no vol parlar diu «passe» i l\u2019objecte hi torna al final de la ronda.'],
b:['Jo vull dir que…','Passe; després ho dic.'],m:'Un objecte simbòlic. Opcional: un cartell amb les normes amb pictogrames.',
a:{I:'Rondes molt curtes amb una pregunta concreta («Què t\u2019agrada fer al pati?»). La mestra modela.','1':'L\u2019alumnat pacta les normes i les dibuixa en un cartell.','2':'Un alumne fa de moderador i dona la paraula.'}},
{id:'silenci',n:'El silenci també parla',tp:'veu',c:'I12',d:'F',t:10,g:'gran',o:'veu',ce:[4],s:['EO1','EO2'],
desc:'Joc de pauses: es diu una frase amb una pausa conscient de tres segons abans de la paraula important i el grup explica què ha sentit.',
p:['La mestra diu una frase curta amb una pausa abans de la paraula clau.','L\u2019alumnat la repeteix, primer tot junt i després de dos en dos.','Proveu la mateixa frase sense pausa i compareu: què canvia?'],
b:['Quan has parat, he pensat que…'],m:'Frases curtes en targetes.',a:{I:'La pausa es marca amb un gest (mà alçada) i es juga a «estàtues».','2':'L\u2019alumnat marca les pauses amb una barra (/) en un text breu abans de llegir-lo.'}},
{id:'formiguer',n:'Descriu-ho i el trobem',tp:'narracio',c:'I12',d:'L',t:15,g:'parella',o:'narrar escoltar',ce:[2,4],s:['CO1','EO3'],
desc:'Amb un llibre formiguer (àlbums plens de detalls i sense text), un alumne descriu un detall de la doble pàgina i la resta l\u2019ha de trobar.',
p:['Projecteu o compartiu una doble pàgina plena de detalls.','Un alumne en tria un detall en secret i el descriu: on és, com és, què fa.','La resta el busca i diu on és amb paraules (dalt, davall, al costat de…).','Canvieu de rol.'],
b:['És al costat de…, davall de…','Té… i està fent…'],m:'Àlbums il·lustrats sense text o amb molts detalls.',a:{I:'Descripcions d\u2019una sola característica: «És roig i vola».','2':'Afegiu una restricció: no es pot dir el color.'}},
{id:'mim',n:'Endevina el personatge',tp:'veu',c:'I12',d:'F',t:10,g:'gran',o:'veu clima',ce:[4],s:['EO2'],
desc:'Representar un personatge de conte o un animal només amb el cos i el gest perquè la resta l\u2019endevine.',
p:['Cada alumne trau una targeta amb un personatge.','El representa sense paraules durant uns segons.','Qui l\u2019endevina explica quin gest l\u2019ha ajudat.'],b:['Ho he sabut perquè has fet…'],m:'Targetes de personatges o animals.',a:{'2':'Afegiu una emoció al personatge: un llop trist, una princesa enfadada.'}},
{id:'conte',n:'Conte encadenat amb cartes',tp:'narracio',c:'I12',d:'CL',t:15,g:'petit',o:'narrar conversar',ce:[4,6],s:['EO3','IO3'],
desc:'El grup construeix un conte entre tots: cada participant trau una carta d\u2019imatge i continua la història.',
p:['Poseu les cartes boca avall al centre.','La primera persona comença «Una vegada…» amb la seua carta.','Cadascú continua la història amb la carta que trau, enllaçant amb el que s\u2019ha dit.','En acabar, un alumne conta el conte sencer.'],
b:['Una vegada…','Aleshores…','De sobte…','Al final…'],m:'Cartes d\u2019imatges o daus d\u2019històries.',a:{I:'Amb objectes reals d\u2019una capsa en lloc de cartes.','2':'Cada continuació ha de començar amb un connector diferent.'}},
{id:'orelles',n:'Orelles ben obertes',tp:'escolta',c:'I123',d:'CS',t:10,g:'gran',o:'escoltar',ce:[2],s:['CO1','IO1'],
desc:'La mestra llig un text breu o dona instruccions orals amb detalls; l\u2019alumnat respon amb un gest quan sent el que s\u2019ha pactat.',
p:['Pacteu el senyal: quan sentiu un animal domèstic, toqueu-vos el nas; si és salvatge, alceu la mà.','Llegiu el text a ritme normal.','Repetiu-lo i compareu les respostes.'],b:[],m:'Un text breu amb paraules clau.',
a:{I:'Una sola consigna i un text molt curt.','2':'Dos consignes alhora.','3':'Dibuixar un plànol a partir d\u2019una descripció oral.'}},
{id:'repeteix',n:'Abans de respondre, repeteix',tp:'escolta',c:'123',d:'SL',t:15,g:'gran',o:'escoltar conversar',ce:[6],s:['IO1','IO3'],
desc:'En un rogle sobre un tema, ningú no pot donar la seua opinió sense reprendre abans el que ha dit la persona anterior.',
p:['Plantegeu una pregunta oberta pròxima.','La primera persona respon.','Les següents comencen sempre reprenent l\u2019anterior.','En acabar, comenteu: ha costat? Ens hem escoltat més?'],
b:['El meu company ha dit que… i jo pense que…','La meua companya creu que…; jo hi afegeix…'],m:'Una pregunta i, si cal, la frase bastida en un cartell.',a:{'1':'La mestra ajuda a reprendre amb una pregunta: «Què ha dit Aina?».','3':'Cal reprendre la idea i la raó, no només la idea.'}},
{id:'resumeix',n:'Resumeix i afegeix',tp:'escolta',c:'23E',d:'SC',t:15,g:'petit',o:'escoltar conversar',ce:[2,6],s:['CO1','IO1'],
desc:'Una persona conta una experiència d\u2019un minut; la següent la resumeix (què va passar i com es va sentir) abans de contar la seua.',
p:['Grups de 4 o 5, amb un tema: «Una vegada que em vaig perdre».','La persona A conta l\u2019experiència en un minut.','B la resumeix en una o dos frases, amb la idea i l\u2019emoció.','B conta la seua i continua la roda.'],
b:['Si t\u2019he entés bé, et va passar… i et vas sentir…','Doncs a mi…'],m:'Cronòmetre.',a:{'2':'Resum només de la idea.','3':'Resum de la idea i de l\u2019emoció.',E:'Resum que inclou una pregunta per a saber-ne més.'}},
{id:'cubs',n:'Daus d\u2019històries',tp:'joc',c:'12',d:'LC',t:15,g:'petit',o:'narrar',ce:[4],s:['EO3'],
desc:'Amb daus d\u2019imatges (tipus Story Cubes) l\u2019alumnat crea relats encadenats.',
p:['Cada grup llança tres daus.','Inventen una història que les incloga totes.','La conten al grup gran amb ordre: inici, nus i final.'],b:['Primer…','Després…','Finalment…'],m:'Daus d\u2019històries o imatges generades.',a:{'1':'Un dau per persona i una frase cadascú.','2':'Nou daus i el relat té un títol.'}},
{id:'emocions',n:'Cartes d\u2019emocions',tp:'joc',c:'123',d:'S',t:15,g:'petit',o:'clima conversar',ce:[4,6],s:['EO3','IO1'],
desc:'Amb cartes il·lustrades d\u2019estil metafòric (com Ikonikus), cada alumne explica com se sent davant d\u2019una situació de l\u2019aula.',
p:['La mestra planteja una situació: «El primer dia de curs…».','Cada alumne tria la carta que expressa com se sentiria.','L\u2019explica: «He triat esta carta perquè…».','La resta escolta i pot preguntar.'],b:['He triat esta carta perquè…','Em sentiria…, com…'],m:'Cartes d\u2019imatges metafòriques (pròpies o d\u2019un joc).',a:{'1':'Cartes de cares amb emocions bàsiques.','3':'Explicar també com se sentiria una altra persona.'}},
{id:'frase',n:'Fes créixer la frase',tp:'joc',c:'12',d:'L',t:10,g:'gran',o:'narrar',ce:[4],s:['EO3'],
desc:'A partir d\u2019una paraula vista en una imatge («un gat»), cada alumne hi afegeix una característica, un lloc o una acció fins a fer una microhistòria.',
p:['Mostreu una imatge i digueu una paraula.','Cada alumne repeteix la frase i hi afegeix una peça.','Quan és molt llarga, comenceu-ne una altra.'],b:['Un gat negre… que dorm… damunt del piano…'],m:'Una imatge.',a:{'1':'Cada peça és una paraula.','2':'Cada peça ha de ser un tipus diferent: com és, on és, què fa.'}},
{id:'poemes',n:'Poemes a diverses veus',tp:'veu',c:'12',d:'FL',t:20,g:'gran',o:'veu llegir',ce:[4,9],s:['EO1','EL'],
desc:'Repartiu els versos d\u2019un poema entre solistes i cor i assageu-lo com si fóra una cançó.',
p:['Trieu un poema breu amb repeticions.','Decidiu què diu el cor i què diuen els solistes.','Assageu el ritme, el volum i les pauses.','Recitació final, si pot ser per a un altre grup.'],b:[],m:'Un poema breu i rítmic.',a:{'1':'Poemes amb tornada que diu tot el grup.','2':'Els grups decideixen on van les pauses i els canvis de volum.'}},
{id:'gustos',n:'Gustos o fets?',tp:'critic',c:'123',d:'C',t:10,g:'gran',o:'pensar conversar',ce:[2,6],s:['CO1','IO3'],
desc:'Rutina per a tancar converses: classificar si una afirmació depèn del gust de cadascú o és un fet que es pot comprovar.',
p:['Digueu una afirmació: «La pizza és el millor menjar».','L\u2019alumnat es mou a un costat (gust) o a l\u2019altre (fet).','Cada grup explica per què.','Per als fets: com ho podríem comprovar?'],b:['És un gust perquè…','És un fet perquè es pot comprovar…'],m:'Afirmacions preparades.',a:{'1':'Afirmacions molt clares, amb imatges.','3':'Afirmacions mixtes: «El futbol és l\u2019esport més vist del món».'}},
{id:'torre',n:'Construeix la teua torre',tp:'debat',c:'12',d:'C',t:10,g:'gran',o:'argumentar',ce:[4,6],s:['EO3'],
desc:'Primer maó de l\u2019argumentació: cada opinió ha d\u2019anar acompanyada d\u2019un perquè, com qui posa un maó damunt d\u2019un altre.',
p:['Pregunta pròxima: «Què és millor, el pati de dalt o el de baix?».','Cada alumne diu la seua opinió amb un perquè.','Per cada raó, el grup posa un bloc a la torre.'],b:['Pense que… perquè…'],m:'Blocs de construcció.',a:{'1':'Un sol perquè.','2':'Dos raons diferents.'}},
{id:'tabu',n:'Tabú de paraules de l\u2019àrea',tp:'joc',c:'23E',d:'L',t:15,g:'petit',o:'narrar exposar',ce:[4],s:['EO3'],
desc:'Definir conceptes d\u2019una àrea (ciències, socials, llengua) sense dir les paraules prohibides de la targeta.',
p:['Prepareu targetes amb un concepte i tres paraules prohibides.','Un alumne el defineix en 30 segons; el seu equip l\u2019endevina.','En acabar, comenteu quines definicions han funcionat i per què.'],b:['És una cosa que…','Serveix per a…','Es troba en…'],m:'Targetes (es poden fer amb IA).',a:{'2':'Dos paraules prohibides.',E:'Conceptes abstractes i cinc paraules prohibides.'}},
{id:'dixit',n:'Imatges que suggereixen',tp:'joc',c:'23',d:'LC',t:20,g:'petit',o:'conversar narrar',ce:[4,6],s:['EO3','IO3'],
desc:'Amb imatges evocadores (estil Dixit), l\u2019alumnat justifica associacions d\u2019idees i fa servir llenguatge figurat.',
p:['Cada alumne té cinc imatges.','La persona que narra diu una paraula o frase per a una de les seues.','La resta tria la imatge que hi encaixa i ho justifica.'],b:['L\u2019he triada perquè em recorda…','Em fa pensar en… com si…'],m:'Imatges evocadores.',a:{'3':'La pista ha de ser una comparació o una metàfora.'}},
{id:'misteri',n:'El misteri de la pàgina',tp:'critic',c:'23',d:'C',t:20,g:'petit',o:'pensar narrar',ce:[2,4],s:['CO1','EO3'],
desc:'Enigmes visuals en una il·lustració: l\u2019alumnat formula hipòtesis i les defensa amb detalls de la imatge com a proves.',
p:['Projecteu una il·lustració amb alguna cosa estranya.','En grup, formulen una hipòtesi: què ha passat?','La defensen amb tres detalls de la imatge.','Contrasteu les hipòtesis.'],b:['Crec que… perquè es veu que…','Una prova és…'],m:'Il·lustracions amb detalls.',a:{'3':'Distingir el que es veu del que se suposa.'}},
{id:'minut',n:'El minut boig',tp:'exposicio',c:'23E',d:'FC',t:15,g:'gran',o:'exposar clima',ce:[4],s:['EO1','EO3'],
desc:'Exposicions improvisades d\u2019un minut sobre un tema a l\u2019atzar, amb cronòmetre projectat.',
p:['Una ruleta tria el tema.','L\u2019alumne té 20 segons per a pensar.','Parla un minut; el grup li diu una cosa bona i una per a millorar.'],b:['Vull parlar de…','Primer…','Per acabar…'],m:'Ruleta de temes i cronòmetre.',a:{'2':'30 segons i temes molt pròxims.',E:'Temes d\u2019actualitat i una dada inventada que el públic ha de detectar.'}},
{id:'muntanya',n:'La muntanya russa de la veu',tp:'veu',c:'23',d:'F',t:15,g:'parella',o:'veu llegir',ce:[4],s:['EO1','EO2'],
desc:'Lectura expressiva marcant damunt del text pujades i baixades de to, acceleracions i pauses.',
p:['Doneu un text breu.','En parella, el marquen amb símbols: fletxa amunt, fletxa avall, pausa, ràpid.','El lligen seguint les marques.','Comparen dos versions diferents del mateix text.'],b:[],m:'Text breu i un codi de símbols.',a:{'2':'Tres símbols.','3':'Cinc símbols i lectura gravada.'}},
{id:'microexp',n:'Microexposició amb suport visual',tp:'exposicio',c:'23E',d:'FC',t:20,g:'individual',o:'exposar',ce:[4],s:['EO1','EO2','EO3'],
desc:'Exposicions de dos minuts amb una sola imatge de suport, preparades amb un guió d\u2019inici, cos i final.',
p:['Trieu un tema que coneguen bé.','Preparen un guió de tres parts en una fitxa.','Assagen en parella.','Exposen davant del grup amb una imatge.'],b:['Hui us parlaré de…','Una cosa curiosa és…','En resum…'],m:'Fitxa guió i una imatge.',a:{'2':'Un minut i un objecte de casa.',E:'Tres minuts, amb un inici d\u2019impacte.'}},
{id:'tertulia',n:'Tertúlia dialògica literària',tp:'tertulia',c:'23E',d:'SC',t:45,g:'gran',o:'conversar llegir',ce:[6,8,9],s:['IO1','IO3','EL'],
desc:'Diàleg igualitari a partir d\u2019una obra clàssica adaptada: cada alumne porta un fragment subratllat i explica per què l\u2019ha triat.',
p:['Lectura prèvia d\u2019un capítol a casa o a l\u2019aula.','Cada alumne subratlla un fragment que li ha cridat l\u2019atenció.','En rogle, qui vol participar demana torn; la moderadora dona primer la paraula a qui parla menys.','La persona llig el fragment, explica per què l\u2019ha triat i la resta hi aporta.'],
b:['He triat este fragment perquè…','Em recorda a…','No hi estic d\u2019acord perquè…'],m:'Obres clàssiques adaptades (Isop, Andersen, rondalles…).',a:{'2':'Fragments curts i una sola ronda.','3':'Un alumne fa de moderador i un altre registra qui parla.',E:'Connexions entre el text, altres lectures i l\u2019actualitat.'}},
{id:'art',n:'Tertúlia d\u2019art',tp:'tertulia',c:'23',d:'CS',t:30,g:'gran',o:'conversar pensar',ce:[2,6],s:['CO1','IO3'],
desc:'Tertúlia a partir d\u2019una obra d\u2019art complexa (com «Jocs de xiquets» de Brueghel): cada intervenció assenyala un detall de l\u2019obra.',
p:['Mireu l\u2019obra un minut en silenci.','Rutina «Veig, pense, em pregunte».','Diàleg en rogle: cada aportació assenyala on és el que es diu.'],b:['Veig…','Pense que… perquè…','Em pregunte…'],m:'Una obra d\u2019art en gran (Google Arts & Culture).',a:{'3':'Compareu dos obres del mateix tema.'}},
{id:'filosofic',n:'Diàleg filosòfic',tp:'tertulia',c:'23E',d:'CS',t:40,g:'gran',o:'conversar pensar argumentar',ce:[6],s:['IO1','IO2','IO3'],
desc:'Comunitat d\u2019investigació (Filosofia 3/18): a partir d\u2019una història o un dilema, el grup busca raons junts i suspén el judici quan falten proves.',
p:['Llegiu una història breu amb un dilema.','L\u2019alumnat proposa preguntes i en trieu una.','Diàleg: cada intervenció dona una raó; la mestra no jutja, torna la pregunta al grup.','Tancament: ha canviat el que pensàvem?'],
b:['Estic d\u2019acord amb… perquè…','Què passaria si…?','Encara no ho sabem; ens faltaria saber…'],m:'Una història amb dilema («N\u2019hi ha prou amb voler ajudar?»).',a:{'2':'Dilemes de l\u2019aula i del pati.','3':'Un alumne fa de moderador.',E:'Dilemes ètics d\u2019actualitat.'}},
{id:'lamina',n:'Una làmina, una conversa',tp:'tertulia',c:'123',d:'CS',t:25,g:'gran',o:'conversar pensar',ce:[2,6],s:['CO1','IO3'],
desc:'Filosofia visual (com les caixes Wonder Ponder): una escena il·lustrada i preguntes que no tenen una resposta correcta.',
p:['Mirar la làmina en silenci un minut.','Descriure només el que es veu.','Triar una pregunta per votació.','Dialogar amb les normes i tancar: ha canviat el que pensaves?'],b:['I tu, què en penses?','Estic d\u2019acord amb… perquè…'],m:'Làmines o imatges amb preguntes.',a:{'1':'Una làmina i una pregunta triada per la mestra.','3':'Cada grup inventa una pregunta nova.'}},
{id:'dau',n:'El dau de preguntes',tp:'tertulia',c:'23',d:'C',t:15,g:'petit',o:'conversar pensar',ce:[6],s:['IO3'],
desc:'Un dau amb sis tipus de pregunta (per què?, com ho saps?, i si…?, un exemple?, què vol dir…?, hi estàs d\u2019acord?) per a aprofundir en una conversa.',
p:['Després d\u2019una lectura o una imatge, un alumne llança el dau.','Fa al grup la pregunta del tipus que ha eixit.','El grup respon i passa el dau.'],b:['Per què?','Com ho saps?','I si…?'],m:'Un dau de cartolina.',a:{'3':'Cada alumne ha de respondre la pregunta de l\u2019anterior abans de llançar.'}},
{id:'cacadors',n:'Caçadors de trampes',tp:'critic',c:'23E',d:'C',t:20,g:'petit',o:'pensar argumentar',ce:[2,6],s:['CO2','IO3'],
desc:'Detectar en targetes frases trampa: generalitzacions («tothom ho fa»), atacs a la persona, falsos dilemes.',
p:['Repartiu targetes amb frases.','En grup, decideixen si són trampa o raó.','Les que són trampa: quin tipus és i com es podria dir bé?'],b:['Açò és trampa perquè…','Ho diria així:…'],m:'Targetes de frases (es poden fer amb IA).',a:{'2':'Només generalitzacions.',E:'Fal·làcies de notícies i xarxes reals.'}},
{id:'bola',n:'Veritat o bola?',tp:'critic',c:'23',d:'C',t:20,g:'petit',o:'pensar',ce:[2],s:['CO1','INF'],
desc:'Verificar notícies curioses amb tres preguntes clau: qui ho diu?, quan?, on?',
p:['Llegiu o escolteu una notícia curiosa.','Cada grup respon les tres preguntes.','Decideixen: veritat, bola o no ho sabem encara.'],b:['Qui ho diu?','Quan ho diu?','On ho diu?'],m:'Notícies reals i inventades.',a:{'3':'Busquen una segona font.'}},
{id:'coms',n:'Com ho saps?',tp:'critic',c:'23E',d:'C',t:5,g:'gran',o:'pensar argumentar',ce:[6],s:['IO3'],
desc:'Rutina d\u2019aula: davant de qualsevol afirmació contundent, algú pregunta «Com ho saps?» i cal donar la font o la raó.',
p:['Pacteu la rutina i la frase.','Quan algú afirma una cosa amb seguretat, qualsevol pot preguntar «Com ho saps?».','La resposta ha de dir d\u2019on ve: ho he vist, ho he llegit, m\u2019ho han dit…'],b:['Com ho saps?','Ho sé perquè…'],m:'Cap.',a:{}},
{id:'are',n:'Completa l\u2019argument',tp:'debat',c:'23',d:'C',t:15,g:'parella',o:'argumentar',ce:[4],s:['EO3'],
desc:'Taules on es dona l\u2019afirmació i cal aportar la raó i un exemple (fórmula ARE: afirmació, raó, exemple).',
p:['Doneu afirmacions pròximes: «Hauríem de tindre més temps de pati».','En parella, hi escriuen una raó i un exemple.','Les diuen en veu alta i el grup tria la més convincent.'],b:['Pense que… perquè… Per exemple,…'],m:'Taula ARE.',a:{'2':'Només afirmació i raó.','3':'Raó, exemple i una possible objecció.'}},
{id:'linia',n:'Línia d\u2019opinió',tp:'debat',c:'23E',d:'CS',t:15,g:'gran',o:'argumentar conversar',ce:[6],s:['IO3'],
desc:'L\u2019alumnat es col·loca en una línia imaginària segons el grau d\u2019acord amb una afirmació i ho justifica.',
p:['Marqueu els extrems: molt d\u2019acord i gens d\u2019acord.','Llegiu una afirmació i cadascú es col·loca.','Qui vulga explica per què és ací; es pot canviar de lloc si un argument convenç.'],b:['Estic ací perquè…','M\u2019he mogut perquè…'],m:'Espai o una línia a terra. En línia, una enquesta.',a:{'2':'Afirmacions molt pròximes.',E:'Afirmacions d\u2019actualitat.'}},
{id:'escala',n:'Escala d\u2019opinió en equip',tp:'joc',c:'3E',d:'SC',t:20,g:'petit',o:'conversar argumentar',ce:[6],s:['IO2','IO3'],
desc:'Inspirat en Wavelength: l\u2019equip ha de situar un concepte en una escala gradual (de fred a calent, de fàcil a difícil) i negociar la posició.',
p:['Una persona veu l\u2019objectiu en l\u2019escala i dona una pista.','L\u2019equip discuteix on ha de posar l\u2019agulla.','Han d\u2019arribar a un acord argumentat.'],b:['Jo el posaria ací perquè…','Podríem quedar-nos a mig camí?'],m:'Escala de cartolina o digital.',a:{}},
{id:'radio',n:'Ràdio en directe',tp:'exposicio',c:'3E',d:'L',t:25,g:'petit',o:'exposar veu',ce:[4],s:['EO1','EO3'],
desc:'Inspirat en Días de radio: improvisar seccions de ràdio en directe (notícies, el temps, anuncis) adaptant el registre.',
p:['Cada grup trau una secció i un tema.','Tenen cinc minuts per a preparar-la.','La retransmeten en directe en un minut.'],b:['Bon dia, ací Ràdio Aula…','I ara, el temps…'],m:'Targetes de seccions, un micròfon.',a:{E:'Cada grup ha d\u2019adaptar la mateixa notícia a dos registres diferents.'}},
{id:'reporter',n:'El reporter en directe',tp:'narracio',c:'3E',d:'L',t:15,g:'parella',o:'narrar veu',ce:[4],s:['EO3'],
desc:'Retransmetre en temps real una escena d\u2019acció (una il·lustració, un vídeo sense so) com si fóra un periodista.',
p:['Projecteu un vídeo curt sense so.','En parella, un alumne el retransmet en directe.','Canvien de rol amb un altre vídeo.'],b:['En estos moments…','Ara mateix veiem com…'],m:'Vídeos curts sense so.',a:{}},
{id:'teatre',n:'Teatre llegit',tp:'veu',c:'23E',d:'F',t:45,g:'petit',o:'veu llegir',ce:[4,9],s:['EO1','EO2','EL'],
desc:'Adaptació de fragments de les lectures d\u2019aula a guions que es representen amb el text a la mà.',
p:['Trieu un fragment amb diàleg.','El convertiu en guió amb narrador i personatges.','Assagen la veu de cada personatge.','Representació per a un altre grup.'],b:[],m:'Guions (es poden adaptar amb IA).',a:{'2':'Guions molt curts amb repeticions.',E:'L\u2019alumnat adapta el text al guió.'}},
{id:'radioteatre',n:'Ràdio teatre',tp:'digital',c:'3E',d:'FL',t:60,g:'petit',o:'veu llegir',ce:[4,9],s:['EO1','EO3','EL'],
desc:'Gravació d\u2019escenes sonoritzades amb efectes de veu i so.',
p:['Adapteu una escena a guió radiofònic.','Prepareu els efectes de so.','Gravació i escolta crítica.'],b:[],m:'Mòbil o tauleta per a gravar.',a:{}},
{id:'padrins',n:'Padrins lectors',tp:'veu',c:'3E',d:'SF',t:30,g:'parella',o:'llegir veu',ce:[4,7],s:['EO1','IO3','EL'],
desc:'L\u2019alumnat gran llig i conversa amb alumnat més menut, adaptant el text i la veu a qui escolta.',
p:['Cada alumne gran tria i prepara un conte per a la seua parella menuda.','L\u2019assaja pensant en qui l\u2019escoltarà.','Sessió de lectura i tres preguntes per a conversar.'],b:['Què creus que passarà?','Quin personatge t\u2019agrada més?'],m:'Contes adequats a l\u2019edat menuda.',a:{}},
{id:'peixera',n:'La peixera',tp:'tertulia',c:'3E',d:'SC',t:30,g:'gran',o:'conversar escoltar',ce:[6],s:['IO1','IO3'],
desc:'Un grup menut conversa al centre mentre la resta observa des de fora amb una tasca concreta; després es canvia.',
p:['Cinc cadires al centre (una buida) i la resta en rogle de fora.','Els de dins conversen sobre una pregunta.','Qui vulga entrar ocupa la cadira buida; algú de dins ix.','Els de fora observen una cosa concreta: qui reprén, qui dona raons.'],b:['Vull entrar per a dir que…'],m:'Cadires i una graella d\u2019observació.',a:{}},
{id:'espera',n:'Pense, ho parle en parella i ho compartim',tp:'escolta',c:'123E',d:'SC',t:5,g:'parella',o:'clima conversar',ce:[6],s:['IO3'],
desc:'Temps d\u2019espera: abans de respondre en gran grup, tothom pensa en silenci i ho comenta en parella.',
p:['Feu una pregunta i doneu 10 segons de silenci.','Ho comenten un minut amb la parella.','Algunes parelles ho comparteixen amb el grup.'],b:['La meua parella i jo pensem que…'],m:'Cap.',a:{I:'Pensar i dir-ho a l\u2019orella del company.'}},
{id:'respecte',n:'Frases de respecte per a discrepar',tp:'debat',c:'23E',d:'S',t:10,g:'gran',o:'argumentar conversar clima',ce:[6],s:['IO2','IO4'],
desc:'Una taula de frases per a discrepar amb educació que es practica abans de qualsevol debat.',
p:['Presenteu cinc frases de respecte.','Practiqueu-les en parella amb afirmacions divertides.','Pengeu-les a la paret per a tots els debats.'],b:['Entenc el que dius, però…','Jo ho veig d\u2019una altra manera perquè…','Tens raó en…, però…'],m:'Cartell de frases.',a:{}},
{id:'repliques',n:'Batalla de rèpliques',tp:'debat',c:'3E',d:'C',t:20,g:'parella',o:'argumentar escoltar',ce:[6],s:['IO1','IO3'],
desc:'En parella, la rèplica es fa en tres moments: «Has dit que…» (escolta), «però…» (objecció), «per això…» (conclusió).',
p:['Una persona diu una opinió amb una raó.','L\u2019altra replica seguint els tres passos.','Canvien de rol i de tema.'],b:['Has dit que…, però…, per això…'],m:'Targetes de temes.',a:{'3':'Rèplica només amb «Has dit que… però…».'}},
{id:'minidebat',n:'Minidebat per equips',tp:'debat',c:'3E',d:'CS',t:45,g:'petit',o:'argumentar exposar',ce:[4,6],s:['EO3','IO2','IO4'],
desc:'Debats curts per equips amb rols (equips, moderació, cronometratge i jurat) i la fórmula ARE.',
p:['Tema pròxim i equips a favor i en contra.','Preparació: tres arguments ARE i una rèplica.','Debat amb temps tancats: exposició, rèplica i conclusió.','El jurat avalua amb una rúbrica i dona retroacció.'],b:['El nostre primer argument és…','L\u2019altre equip ha dit…, però…'],m:'Rúbrica, cronòmetre, frases de respecte.',a:{E:'Temes d\u2019actualitat i proves preparades.'}},
{id:'microdebat',n:'Microdebat sociocientífic',tp:'debat',c:'E',d:'C',t:50,g:'petit',o:'argumentar pensar',ce:[4,6],s:['EO3','IO2','INF'],
desc:'Debats breus sobre dilemes reals (dieta, plàstics, tecnologia) on la decisió inicial es contrasta amb proves.',
p:['Cada alumne dona la seua postura inicial.','Preparació en equip de proves durant uns dies.','Microdebat amb temps tancats.','Postura final: ha canviat? Per què?'],b:['Segons…, …','Esta prova demostra que…'],m:'Fonts preparades.',a:{}},
{id:'inicis',n:'Inicis d\u2019impacte',tp:'exposicio',c:'E',d:'FL',t:20,g:'individual',o:'exposar veu',ce:[4],s:['EO1','EO2','EO3'],
desc:'Entrenar l\u2019inici d\u2019una exposició amb tres tècniques: pregunta retòrica, dada sorprenent o cita.',
p:['Mostreu un exemple de cada tècnica.','Cada alumne escriu tres inicis per al seu tema.','Els prova davant del grup i el grup tria el més potent.'],b:['Sabíeu que…?','Imagineu que…'],m:'Fitxa amb les tres tècniques.',a:{}},
{id:'falacies',n:'Fal·làcies en notícies i xarxes',tp:'critic',c:'E',d:'C',t:40,g:'petit',o:'pensar argumentar',ce:[2],s:['CO2','INF'],
desc:'Anàlisi de discursos, notícies i publicacions per a detectar biaixos i fal·làcies: atac a la persona, fals dilema, la primera xifra.',
p:['Presenteu tres fal·làcies amb exemples.','Cada grup analitza publicacions reals.','Exposen les trampes trobades i com es podrien dir bé.'],b:['Açò és un fals dilema perquè…'],m:'Captures de notícies i xarxes, sense dades personals.',a:{}},
{id:'ia',n:'La IA també s\u2019equivoca',tp:'digital',c:'3E',d:'C',t:30,g:'gran',o:'pensar',ce:[2,6],s:['CO1','INF'],
desc:'Verificar a l\u2019aula les respostes d\u2019un xatbot projectat, comparant-les amb llibres i fonts fiables, i comentar-ho oralment.',
p:['La mestra fa una pregunta al xatbot davant del grup.','L\u2019alumnat proposa com comprovar la resposta.','Comproven amb dos fonts.','Debat breu: en què podem confiar?'],b:['La IA diu que…, però el llibre diu…'],m:'Xatbot projectat (només la mestra), llibres o webs fiables.',a:{}},
{id:'podcast',n:'Podcast d\u2019aula',tp:'digital',c:'3E',d:'LF',t:90,g:'petit',o:'exposar veu',ce:[4],s:['EO1','EO3'],
desc:'Producció d\u2019un programa de podcast per a la ràdio escolar: guió, gravació i escolta crítica.',
p:['Trieu format: entrevista, notícies, ressenyes.','Escriviu un guió amb escaleta.','Gravació i edició senzilla.','Escolta crítica amb una rúbrica.'],b:[],m:'Mòbil, Audacity o similar.',a:{}},
{id:'orquestra',n:'El director d\u2019orquestra del silenci',tp:'veu',c:'I1',d:'FS',t:10,g:'gran',o:'veu clima',ce:[4],s:['EO1','EO2'],
desc:'Un alumne dirigeix el grup: quan alça les mans, tots fan un so continu; quan les abaixa a poc a poc, el volum baixa fins al silenci.',
p:['Trieu un so: un brunzit o una vocal.','La persona que dirigeix alça i abaixa les mans per a marcar el volum.','Acabeu en silenci absolut i escolteu uns segons.','Canvieu de director.'],b:[],m:'Cap.',a:{I:'La mestra dirigeix les primeres vegades.','1':'Afegiu gestos per a ràpid i lent.'}},
{id:'bingo',n:'Bingo de paraules',tp:'escolta',c:'12',d:'C',t:15,g:'individual',o:'escoltar',ce:[2],s:['CO1'],
desc:'Cada alumne té un cartó amb sis paraules clau; la mestra llig un text i, quan sona una paraula del cartó, la marquen i anoten el context.',
p:['Repartiu cartons amb sis paraules del text.','Llegiu el text en veu alta, sense pressa.','Quan sona una paraula, la marquen i hi anoten què passava.','Qui completa el cartó explica el context de cada paraula.'],b:['Ha eixit quan…'],m:'Cartons de bingo (es poden fer amb IA).',a:{'1':'Cartons amb dibuixos.','2':'Cal anotar el context en una frase.'}},
{id:'marques',n:'Lectura amb marques',tp:'veu',c:'23',d:'F',t:15,g:'individual',o:'veu llegir',ce:[4],s:['EO1'],
desc:'Abans de llegir en veu alta, l\u2019alumnat marca el text: una barra per a pausa curta, dos per a llarga, fletxa amunt per a pujar el to i subratllat per a emfatitzar.',
p:['Presenteu el codi de marques.','Cada alumne marca un text breu.','El llig en veu alta seguint les marques.','La parella diu si les marques s\u2019han notat.'],b:[],m:'Text breu i codi de símbols.',a:{'3':'Gravar-se i escoltar-se abans i després de marcar.'}},
{id:'narrador',n:'El narrador i els personatges',tp:'veu',c:'123E',d:'FL',t:20,g:'petit',o:'veu llegir',ce:[4,9],s:['EO1','EL'],
desc:'Es llig un fragment repartint les veus: el narrador amb ritme pausat i neutre, i cada personatge amb una veu diferent (ràpida, greu, aguda o xiuxiuejada).',
p:['Trieu un fragment amb narrador i dos o tres personatges.','Repartiu les veus i decidiu com sona cada personatge.','Assageu en grup.','Llegiu-lo per al grup gran.'],b:[],m:'Fragments amb diàleg.',a:{'1':'La mestra fa de narradora i l\u2019alumnat fa els personatges.','3':'Que justifiquen per què el personatge sona així.'}},
{id:'embarbussaments',n:'Embarbussaments en cadena',tp:'veu',c:'I123E',d:'F',t:10,g:'petit',o:'veu clima',ce:[4],s:['EO1'],
desc:'Jocs de dicció amb embarbussaments: primer a poc a poc i amb claredat, després cada vegada més ràpid i per equips. Equivocar-se forma part del joc.',
p:['Presenteu un embarbussament i digueu-lo junts a poc a poc.','Cada equip el repeteix augmentant la velocitat.','Qui s\u2019equivoca torna a començar, entre riures.'],b:['Setze jutges d\u2019un jutjat mengen fetge d\u2019un penjat.'],m:'Embarbussaments en valencià i en castellà.',a:{I:'Embarbussaments molt curts, amb gestos.'}},
{id:'invent',n:'Veritat o invent?',tp:'joc',c:'12',d:'LC',t:15,g:'gran',o:'narrar pensar',ce:[4,6],s:['EO3','IO3'],
desc:'Un alumne mostra una carta o un objecte i en diu tres detalls: dos són reals i un és inventat. La classe descobreix el fals fent preguntes.',
p:['Cada alumne prepara un objecte o una carta.','Diu tres detalls.','La classe fa preguntes d\u2019aclariment.','Voten quin és l\u2019inventat i ho justifiquen.'],b:['Per què…?','Com és que…?'],m:'Objectes o cartes il·lustrades.',a:{'1':'Dos detalls, un de veritat i un d\u2019inventat.'}},
{id:'cub',n:'El cub de lectura',tp:'narracio',c:'23',d:'CS',t:30,g:'petit',o:'llegir conversar',ce:[6,8],s:['IO3','EL'],
desc:'Després de llegir un àlbum, l\u2019alumnat dibuixa o escriu en les sis cares d\u2019un cub el que li ha despertat la lectura; en grup es llança el cub i es conversa sobre la cara que ix.',
p:['Llegiu un àlbum il·lustrat.','Cada grup omple les cares: un personatge, una emoció, un dubte, un lloc, una pregunta, un canvi.','Llancen el cub i conversen sobre la cara que ix.'],b:['Este personatge m\u2019ha fet sentir…','El meu dubte és…'],m:'Plantilla de cub de cartolina.',a:{}},
{id:'museu',n:'El guia del museu',tp:'exposicio',c:'23',d:'FL',t:20,g:'individual',o:'exposar narrar',ce:[4],s:['EO2','EO3'],
desc:'Cada alumne tria un detall d\u2019un quadre complex o d\u2019una pàgina formiguer i el presenta un minut com si fóra guia d\u2019una galeria d\u2019art.',
p:['Projecteu l\u2019obra en gran.','Cada alumne tria un detall i prepara què en dirà.','El presenta assenyalant-lo: què és, on és, què hi passa.'],b:['Si mireu ací, a l\u2019esquerra, veureu…','El que més m\u2019agrada d\u2019este racó és…'],m:'Una obra d\u2019art en gran.',a:{'3':'Afegir una dada buscada sobre l\u2019obra.'}},
{id:'bastida-visual',n:'Anomenar, descriure, contar',tp:'narracio',c:'123',d:'L',t:15,g:'gran',o:'narrar',ce:[4],s:['EO3'],
desc:'Bastida narrativa davant d\u2019una imatge: a 1r cicle s\u2019anomena el que es veu; a 2n s\u2019hi afegeixen característiques i context; a 3r es conta una microhistòria amb causes i conseqüències.',
p:['Projecteu una imatge rica en detalls.','Primer ronda: què veiem?','Segona ronda: com és, on és?','Tercera ronda: què ha passat abans i què passarà després?'],b:['Veig…','És… i està…','Abans… i per això…'],m:'Una imatge.',a:{'1':'Només anomenar.','2':'Anomenar i descriure.','3':'Les tres rondes.'}},
{id:'jo-sempre',n:'I jo sempre he pensat que…',tp:'exposicio',c:'23',d:'FS',t:15,g:'gran',o:'clima exposar',ce:[4],s:['EO1','EO3'],
desc:'Escalfament: cada alumne defensa amb humor i seguretat una frase sorprenent o absurda que apareix a la pantalla.',
p:['Projecteu una frase absurda: «Els núvols són de nata».','L\u2019alumne la defensa trenta segons, amb tota la seguretat.','El grup aplaudeix l\u2019argument més enginyós.'],b:['I jo sempre he pensat que… perquè…'],m:'Frases absurdes (es poden fer amb IA).',a:{}},
{id:'mateix',n:'Mateix missatge, públic diferent',tp:'exposicio',c:'3E',d:'L',t:20,g:'petit',o:'exposar',ce:[4,7],s:['EO3'],
desc:'Un mateix missatge s\u2019explica en un minut a tres públics: alumnat d\u2019Infantil, companys de classe i l\u2019equip directiu.',
p:['Doneu un missatge: «Hem de cuidar el pati».','Cada grup prepara les tres versions.','Les presenten i el grup identifica què ha canviat: paraules, to, exemples.'],b:['Xiquets i xiquetes, sabeu què…?','Benvolgut equip directiu…'],m:'Targetes de públics.',a:{}},
{id:'cal-saber',n:'Tertúlia: cal saber per a opinar?',tp:'tertulia',c:'3E',d:'CS',t:40,g:'gran',o:'conversar pensar',ce:[6],s:['IO1','IO3'],
desc:'Tertúlia a partir d\u2019una lectura on un personatge opina amb molta seguretat d\u2019un tema que no coneix: tothom pot opinar de tot amb el mateix valor?',
p:['Llegiu el relat.','Cada alumne tria un fragment.','Diàleg a partir de la pregunta central.','Tancament: què cal per a opinar amb fonament?'],b:['Crec que… perquè…','Per a opinar d\u2019això caldria saber…'],m:'Un relat breu.',a:{}},
{id:'voler-ajudar',n:'Tertúlia: n\u2019hi ha prou amb voler ajudar?',tp:'tertulia',c:'23',d:'CS',t:40,g:'gran',o:'conversar pensar',ce:[6],s:['IO1','IO2','IO3'],
desc:'A partir d\u2019un relat on una bona intenció acaba malament (donar pa als ànecs), es conversa sobre la responsabilitat d\u2019informar-se abans d\u2019actuar.',
p:['Llegiu el relat («Les molles de la Martina» o similar).','Cada alumne tria un fragment i diu per què.','Diàleg: la intenció importa? I les conseqüències?','Tancament: què hauria pogut fer la protagonista?'],b:['Ho va fer amb bona intenció, però…','Abans d\u2019ajudar caldria…'],m:'Un relat amb dilema.',a:{}},
{id:'raons-opinio',n:'Raons o només opinió?',tp:'critic',c:'123E',d:'C',t:10,g:'gran',o:'pensar argumentar',ce:[2,6],s:['CO1','IO3'],
desc:'La mestra llig afirmacions i l\u2019alumnat només alça la mà quan la frase porta una raó; després es comenta per què.',
p:['Prepareu afirmacions amb raó i sense raó.','Llegiu-les una a una.','Alcen la mà quan hi ha una raó.','Busqueu el connector: perquè, ja que, per tant.'],b:['Hi ha raó perquè diu «perquè…».'],m:'Llista d\u2019afirmacions.',a:{'1':'Afirmacions molt curtes amb «perquè».'}},
{id:'costat',n:'De quin costat estàs?',tp:'debat',c:'123E',d:'CS',t:15,g:'gran',o:'argumentar conversar',ce:[6],s:['IO3'],
desc:'Davant d\u2019una afirmació polèmica, l\u2019alumnat es col·loca a favor, en contra o al centre si dubta; després d\u2019escoltar arguments, es pot canviar de lloc.',
p:['Llegiu una afirmació polèmica: «Hauríem de tindre deures el cap de setmana».','Cadascú es col·loca en una zona.','Cada zona dona arguments.','Qui vol canviar de lloc ho fa i explica què l\u2019ha convençut.'],b:['M\u2019he canviat perquè…','Encara dubte perquè…'],m:'Espai lliure.',a:{'1':'Dilemes molt pròxims, només dos zones.'}},
{id:'cotxes',n:'Ho veig per tot arreu',tp:'critic',c:'23',d:'C',t:15,g:'gran',o:'pensar',ce:[6],s:['IO3'],
desc:'Repte d\u2019un dia: comptar els cotxes rojos que es veuen de camí a l\u2019escola. L\u2019endemà: n\u2019hi havia més o és que el cervell els buscava?',
p:['Llanceu el repte el dia abans.','A l\u2019aula, compartiu els resultats.','Conversa: per què ens han paregut més?','Busqueu altres exemples del dia a dia.'],b:['Crec que n\u2019he vist més perquè…'],m:'Cap.',a:{}},
{id:'segur',n:'El més segur no sempre encerta',tp:'critic',c:'3E',d:'CF',t:15,g:'gran',o:'pensar veu',ce:[2],s:['CO2','EO2'],
desc:'Dos persones responen curiositats: una amb to rotund però equivocada, l\u2019altra amb dubtes però encertada. La classe analitza quin pes té el to en la persuasió.',
p:['Prepareu preguntes de curiositats.','Dos voluntaris responen amb el to pactat.','La classe vota a qui creuen.','Es revela la resposta i es comenta.'],b:['L\u2019he cregut perquè parlava amb seguretat, però…'],m:'Preguntes i respostes.',a:{}},
{id:'xifra',n:'La primera xifra',tp:'critic',c:'3E',d:'C',t:15,g:'petit',o:'pensar',ce:[2],s:['CO2'],
desc:'Dos grups estimen quants objectes hi ha en un pot; a un se li suggereix abans una xifra alta i a l\u2019altre una de baixa. Es comparen els resultats.',
p:['Mostreu un pot ple d\u2019objectes.','Doneu a cada grup una pista diferent: «Més o menys de 500?» i «Més o menys de 50?».','Cada grup fa la seua estimació.','Compareu i parleu de com ens influeix la primera xifra.'],b:[],m:'Un pot amb objectes.',a:{}},
{id:'o-sigui',n:'O siga, que vols…?',tp:'critic',c:'3E',d:'C',t:15,g:'parella',o:'pensar argumentar',ce:[6],s:['IO3'],
desc:'En parella, una persona diu una opinió moderada i l\u2019altra l\u2019exagera a propòsit; la classe detecta la trampa de l\u2019home de palla.',
p:['Una persona diu una opinió moderada.','L\u2019altra respon deformant-la: «O siga, que…».','La classe detecta la trampa.','La primera defensa la seua posició real.'],b:['Jo no he dit això; he dit que…'],m:'Targetes d\u2019opinions.',a:{}},
{id:'defensa-llibre',n:'Defensa el teu llibre',tp:'exposicio',c:'123E',d:'CL',t:15,g:'individual',o:'exposar argumentar llegir',ce:[4,8],s:['EO3','EL'],
desc:'Presentació d\u2019un minut per a convéncer la classe de llegir un llibre: una raó, un exemple concret (una escena) i una frase final d\u2019impacte.',
p:['Cada alumne tria un llibre que li haja agradat.','Prepara la raó, l\u2019escena i la frase final.','El presenta en un minut.','La classe tria quin llibre vol llegir.'],b:['Heu de llegir este llibre perquè…','Per exemple, hi ha una escena on…'],m:'El llibre de cada alumne.',a:{'1':'Mostrar el llibre i dir per què agrada.'}},
{id:'debat-lectures',n:'El debat de lectures',tp:'debat',c:'23',d:'CS',t:40,g:'petit',o:'argumentar llegir',ce:[4,6,8],s:['EO3','IO3'],
desc:'Equips que defensen propostes diferents de lectura per a la biblioteca d\u2019aula amb la fórmula ARE; la classe vota la més ben argumentada.',
p:['Cada equip tria un llibre candidat.','Prepara tres arguments ARE.','Debat breu amb temps tancats.','Votació i comentari de per què ha guanyat.'],b:['Este llibre és el millor perquè… Per exemple…'],m:'Llibres candidats, taula ARE.',a:{}},
{id:'judici',n:'Judici al personatge',tp:'debat',c:'3E',d:'C',t:45,g:'petit',o:'argumentar llegir',ce:[4,6,9],s:['EO3','IO3','EL'],
desc:'A partir d\u2019una lectura compartida, un equip defensa un personatge conflictiu (el llop del conte) i l\u2019altre l\u2019acusa, sempre amb proves del text.',
p:['Trieu el personatge i el «delicte».','Equips de defensa, acusació i jurat.','Busquen proves al text.','Judici amb temps tancats i veredicte argumentat del jurat.'],b:['Segons el text, a la pàgina…'],m:'El text compartit.',a:{}},
{id:'es-permet',n:'Es permet o no?',tp:'escolta',c:'23',d:'S',t:15,g:'gran',o:'clima conversar',ce:[6],s:['IO4','IO2'],
desc:'S\u2019analitzen comportaments durant una conversa (interrompre, riure\u2019s d\u2019un argument, demanar el torn, mirar el mòbil) i l\u2019alumnat decideix si compleixen les normes pactades.',
p:['Representeu o llegiu situacions breus.','L\u2019alumnat mostra una targeta verda o roja.','Justifiquen la decisió amb la norma.'],b:['No es permet perquè la norma diu…'],m:'Targetes verdes i roges.',a:{}},
{id:'jutge',n:'Fes de jutge',tp:'debat',c:'3E',d:'CS',t:15,g:'petit',o:'argumentar escoltar',ce:[6],s:['IO1','IO4'],
desc:'Després d\u2019un minidebat, el tribunal dona retroacció: dues coses ben fetes i dues per a millorar, de contingut i de posada en escena.',
p:['El tribunal escolta el debat amb una graella.','Prepara dues fortaleses i dues millores.','Les comunica amb frases de respecte.'],b:['Ens ha agradat molt que…','Podríeu millorar…'],m:'Graella del jurat o rúbrica.',a:{}}

];

/* Sabers (Decret 106/2022, bloc 2 Estratègies comunicatives, subbloc Comunicació i interacció oral) */
const SAB={
CO1:'Comprensió oral: informació i sentit global del discurs',
CO2:'Comprensió oral: reconeixement d\u2019idees no explícites del discurs (3r cicle)',
EO1:'Expressió oral: estratègies de pronunciació i entonació adequades',
EO2:'Expressió oral: interpretació i ús d\u2019elements de la comunicació no verbal',
EO3:'Expressió oral: planificació i producció de textos orals i multimodals',
IO1:'Interacció oral: estratègies d\u2019escolta activa i assertivitat, amb perspectiva de gènere',
IO2:'Interacció oral: estratègies comunicatives per a la resolució dialogada de conflictes',
IO3:'Interacció oral: interaccions orals en situacions comunicatives',
IO4:'Interacció oral: estratègies de cortesia lingüística',
EL:'Educació literària: lectura compartida i expressiva de textos literaris *',
INF:'Cerca i contrast d\u2019informació, i ús crític de les fonts *'};
const CE={1:'Multilingüisme i interculturalitat',2:'Comprensió oral i multimodal',3:'Comprensió escrita i multimodal',4:'Expressió oral',5:'Expressió escrita i multimodal',6:'Interacció oral, escrita i multimodal',7:'Mediació oral, escrita i multimodal',8:'Lectura autònoma',9:'Competència literària'};
const IND={2:['Comprén el sentit global d\u2019un missatge oral breu i ho mostra amb paraules o gestos.','Identifica les idees principals d\u2019un text oral i les reformula.','Interpreta idees explícites i no explícites d\u2019un text oral i en valora el missatge.'],
4:['Conta experiències i idees senzilles amb ordre, amb l\u2019ajuda de la mestra.','Planifica i produeix textos orals breus amb ordre, volum i gest adequats.','Planifica i produeix textos orals coherents, cohesionats i adequats, amb suport multimodal si cal.'],
6:['Respecta el torn, escolta i respon a qui parla.','Participa en converses aportant idees i reprenent les dels altres.','Interactua de manera cooperativa i respectuosa, argumenta i resol desacords dialogant.'],
7:['Explica amb paraules senzilles el que ha dit una altra persona.','Resumeix i adapta una informació perquè l\u2019entenguen altres.','Adapta i simplifica textos o informacions per a un altre públic.'],
8:['Comparteix lectures i en diu el que li agrada.','Comenta lectures i en tria fragments per a compartir-los.','Justifica les seues valoracions de lectures amb referències al text.'],
9:['Gaudeix de la lectura en veu alta de poemes i contes.','Llig en veu alta textos literaris amb ritme i entonació.','Interpreta textos literaris en veu alta i en comenta el sentit.']};
const DESC={CCL1:'CCL1 · S\u2019expressa oralment amb coherència i adequació',CCL2:'CCL2 · Comprén i interpreta textos orals',CCL5:'CCL5 · Fa servir la comunicació per a conviure i resoldre conflictes',CPSAA:'CPSAA · Competència personal, social i d\u2019aprendre a aprendre',CC:'CC · Competència ciutadana',CD:'CD · Competència digital',CCEC:'CCEC · Consciència i expressió culturals'};

/* Criteris d'avaluació (banc) */
const CR=[
{id:'F1',d:'F',n:'Volum i vocalització',o:'Parla amb un volum i una vocalització que s\u2019entenen.',j:'Parle fort i clar perquè m\u2019entenguen.',k:'S\u2019entenia bé el que deia.',l:['Costa entendre\u2019l: parla molt baix o massa ràpid.','S\u2019entén a estones; necessita recordatoris.','S\u2019entén bé quasi sempre.','S\u2019entén perfectament i adapta el volum a l\u2019espai.']},
{id:'F2',d:'F',n:'Cos i gest',o:'Es gira cap a qui escolta o cap a qui parla i acompanya amb el gest.',j:'Em gire cap als altres i faig servir les mans.',k:'Es girava cap a nosaltres i feia gestos.',l:['El cos no acompanya: d\u2019esquena o amagat.','Es gira de tant en tant; gestos escassos.','Es gira cap al públic i fa algun gest.','El cos i el gest reforcen el que diu.']},
{id:'F3',d:'F',n:'Ritme, pauses i entonació',o:'Fa pauses i varia l\u2019entonació segons el que diu.',j:'Faig pauses i no vaig massa ràpid.',k:'Feia pauses i no anava massa ràpid.',l:['Ritme monòton o atropellat.','Alguna pausa, entonació poc variada.','Pauses adequades i entonació variada.','Fa servir pauses i entonació per a crear interés.']},
{id:'L1',d:'L',n:'Vocabulari',o:'Fa servir paraules precises i variades.',j:'Busque la paraula justa.',k:'Feia servir paraules precises.',l:['Vocabulari molt bàsic o repetitiu.','Vocabulari adequat però poc precís.','Vocabulari precís i variat.','Vocabulari ric, amb paraules de l\u2019àrea ben usades.']},
{id:'L2',d:'L',n:'Ordre i connectors',o:'Ordena el que diu amb connectors (primer, després, perquè, per tant).',j:'Dic les coses en ordre: primer, després, al final.',k:'Ho deia en ordre.',l:['Idees soltes, sense ordre.','Algun connector bàsic (i, després).','Ordre clar amb connectors variats.','Estructura clara i connectors que relacionen idees.']},
{id:'L3',d:'L',n:'Adequació a la situació',o:'Adapta la manera de parlar a qui escolta i a la situació.',j:'Parle diferent si és una exposició o una conversa.',k:'Parlava com tocava en esta situació.',l:['No distingeix situacions.','S\u2019adapta amb ajuda.','S\u2019adapta a la situació.','S\u2019adapta i ho fa conscientment.']},
{id:'C1',d:'C',n:'Idees i contingut',o:'Aporta idees pertinents sobre el tema.',j:'Dic coses que tenen a veure amb el tema.',k:'Deia coses interessants sobre el tema.',l:['Les idees s\u2019allunyen del tema.','Idees pertinents però poc desenvolupades.','Idees pertinents i desenvolupades.','Idees originals que fan avançar la conversa.']},
{id:'C2',d:'C',n:'Raons i exemples',o:'Justifica el que diu amb raons i exemples.',j:'Dic per què pense el que pense.',k:'Donava raons i exemples.',l:['Opina sense justificar.','Dona alguna raó si se li demana.','Justifica amb raons.','Justifica amb raons i exemples o proves.']},
{id:'C3',d:'C',n:'Preguntes',o:'Fa preguntes per a entendre o aprofundir.',j:'Faig preguntes quan vull saber-ne més.',k:'Feia bones preguntes.',l:['No fa preguntes.','Fa preguntes de resposta tancada.','Fa preguntes obertes.','Fa preguntes que obrin noves idees.']},
{id:'S1',d:'S',n:'Torn de paraula',o:'Demana i espera el torn sense interrompre.',j:'Espere el meu torn per a parlar.',k:'Esperava el seu torn.',l:['Interromp sovint.','Respecta el torn amb recordatoris.','Respecta el torn.','Respecta el torn i el dona a qui parla menys.']},
{id:'S2',d:'S',n:'Escolta activa',o:'Reprén el que han dit altres abans d\u2019aportar.',j:'Escolte i dic què ha dit l\u2019altre.',k:'Escoltava i reprenia el que havíem dit.',l:['No mostra escolta.','Escolta però no reprén.','Reprén el que diuen altres.','Reprén i construeix a partir de les idees dels altres.']},
{id:'S3',d:'S',n:'Desacord respectuós',o:'Discrepa amb respecte i amb frases adequades.',j:'Si no hi estic d\u2019acord, ho dic amb respecte.',k:'Quan no hi estava d\u2019acord, ho deia amb respecte.',l:['Discrepa de manera ofensiva o no discrepa.','Discrepa amb ajuda de la mestra.','Discrepa amb respecte.','Discrepa amb respecte i reconeix el que l\u2019altre té de raó.']},
{id:'S4',d:'S',n:'Participació',o:'Participa i anima a participar.',j:'Participe i ajude que parlen tots.',k:'Participava i ens deixava parlar.',l:['No participa o acapara.','Participa poc o massa.','Participa de manera equilibrada.','Participa i anima a participar els altres.']},
{id:'T1',d:'C',x:'tertulia',n:'Connexió amb el text o la imatge',o:'Assenyala el fragment o el detall de què parla.',j:'Dic de quina part del text o de la imatge parle.',k:'Deia de quina part parlava.',l:['No es refereix al text o la imatge.','S\u2019hi refereix de manera vaga.','Assenyala el fragment o el detall.','Connecta el fragment amb altres idees o experiències.']},
{id:'D1',d:'C',x:'debat',n:'Rèplica',o:'Rebat arguments de l\u2019altre equip amb raons.',j:'Responc al que diu l\u2019altre equip.',k:'Responia al que dèiem.',l:['No replica.','Replica sense raons.','Replica amb raons.','Replica reprenent l\u2019argument i aportant una prova.']},
{id:'X1',d:'C',x:'exposicio',n:'Estructura',o:'Té un inici, un desenvolupament i un final clars.',j:'El meu discurs té principi, cos i final.',k:'Tenia principi, cos i final.',l:['Sense estructura.','Estructura incompleta.','Inici, cos i final clars.','Estructura clara amb un inici i un final que es recorden.']}
];
const INSTR={rub:'Rúbrica per a la mestra',llista:'Llista de control',escala:'Escala d\u2019observació del grup',auto:'Autoavaluació de l\u2019alumnat',coav:'Coavaluació entre iguals',diana:'Diana d\u2019autoavaluació',tiquet:'Tiquet d\u2019eixida 3-2-1',registre:'Registre de participació (tertúlia o debat)'};

const PROG=[
{c:'I',F:'Control del volum i de la pausa.',L:'Vocabulari descriptiu bàsic.',C:'Associació d\u2019idees i mímica.',S:'Respecte de l\u2019objecte de paraula.'},
{c:'1',F:'Entonació i lectura expressiva en cor.',L:'Connectors temporals i estructures senzilles.',C:'Distinció entre gustos i fets.',S:'Escolta en eco: reprendre el que diu l\u2019altre.'},
{c:'2',F:'Control del ritme i de les pauses en exposicions.',L:'Definició precisa i paraules clau.',C:'Inferències visuals i fórmula ARE inicial.',S:'Diàleg igualitari en tertúlies.'},
{c:'3',F:'Modulació de la veu en teatre llegit i ràdio.',L:'Adaptació del registre i narració en directe.',C:'Detecció de frases trampa i ARE complet.',S:'Minidebats amb discrepància respectuosa.'},
{c:'E',F:'Llenguatge no verbal i retòrica pública.',L:'Precisió acadèmica i vocabulari científic.',C:'Microdebats sociocientífics i refutació en tres passos.',S:'Autonomia, negociació i valoració de proves.'}];


/* ===== Ampliació ===== */
Object.assign(TIPUS,{mediacio:'Mediació i llengües',formats:'Formats reals',arees:'Oralitat en altres àrees'});
Object.assign(OBJ,{mediar:'Mediar i llengües'});

A.push(
{id:'interpret',n:'El company intèrpret',tp:'mediacio',c:'23E',d:'LS',t:20,g:'petit',o:'mediar escoltar',ce:[7,6],s:['CO1','IO3'],
desc:'Una persona explica una cosa en una llengua (o amb paraules difícils) i una altra fa d\u2019intèrpret: ho torna a dir en una altra llengua o amb paraules més fàcils perquè ho entenga el grup.',
p:['Trieu un missatge breu: unes instruccions, una notícia curta.','Una persona el diu; la intèrpret l\u2019escolta sencer sense interrompre.','La intèrpret el transmet al grup amb les seues paraules.','La primera persona confirma si s\u2019ha entés bé.'],b:['El que vol dir és que…','En altres paraules…'],m:'Missatges breus en dos llengües.',a:{'2':'De valencià a valencià més fàcil.','3':'Entre valencià i castellà o una altra llengua de l\u2019aula.',E:'Amb un text expositiu breu.'}},
{id:'missatger',n:'El missatger',tp:'mediacio',c:'I12',d:'CL',t:10,g:'parella',o:'mediar escoltar',ce:[7,2],s:['CO1','EO3'],
desc:'Un alumne porta un encàrrec oral a una altra persona (a la classe del costat, a consergeria) i el transmet sense paper.',
p:['La mestra diu un encàrrec amb dos o tres detalls.','El missatger el repeteix per a comprovar que l\u2019ha entés.','El porta i el transmet.','En tornar, conta què li han respost.'],b:['M\u2019ha dit la meua mestra que…'],m:'Cap.',a:{I:'Encàrrecs d\u2019un sol detall dins de l\u2019aula.','2':'Encàrrecs de tres detalls i amb una resposta per tornar.'}},
{id:'no-hi-era',n:'Explica-ho a qui no hi era',tp:'mediacio',c:'23E',d:'C',t:15,g:'parella',o:'mediar narrar',ce:[7,4],s:['EO3'],
desc:'Després d\u2019una explicació, un vídeo o una excursió, cada alumne ho explica a una parella que fa de persona que no hi era i que fa preguntes.',
p:['Una part del grup ix un moment o fa de «persona que no hi era».','La resta veu l\u2019explicació o el vídeo.','En parella, l\u2019expliquen; la parella pregunta el que no entén.','Comproveu entre tots què s\u2019ha transmés bé.'],b:['El més important és que…','Primer… i després…'],m:'Un vídeo curt o una explicació.',a:{}},
{id:'llengues-aula',n:'Les llengües de la classe',tp:'mediacio',c:'123',d:'S',t:20,g:'gran',o:'mediar clima',ce:[1,6],s:['IO1','IO3'],
desc:'Cada alumne que parla una altra llengua ensenya al grup com es diu una salutació, un número o una paraula estimada; es fa un mapa sonor de les llengües de l\u2019aula.',
p:['Pregunteu quines llengües es parlen a casa (sense obligar ningú).','Qui vulga ensenya una paraula i la classe la repeteix.','Feu un cartell o un mapa amb les paraules.','Pregunta per al rogle: què ens agrada de saber altres llengües?'],b:['A casa meua es diu…','En la meua llengua…'],m:'Cartolina o mapa del món.',a:{'1':'Només salutacions i números.','3':'Comparar com es diu una mateixa paraula en totes les llengües.'}},
{id:'conte-llengues',n:'Conte en moltes llengües',tp:'mediacio',c:'23',d:'LS',t:30,g:'gran',o:'mediar llegir',ce:[1,9],s:['EO1','EL'],
desc:'Lectura en veu alta d\u2019un conte conegut on algunes frases es diuen en les llengües de l\u2019aula, amb l\u2019ajuda de l\u2019alumnat i les famílies.',
p:['Trieu un conte breu i conegut.','Marqueu les frases que es diran en altres llengües.','L\u2019alumnat les prepara amb les famílies.','Lectura compartida: la classe endevina què volen dir.'],b:[],m:'Un conte breu i frases traduïdes.',a:{}},
{id:'paraules-viatgeres',n:'Paraules viatgeres',tp:'mediacio',c:'3E',d:'LC',t:20,g:'petit',o:'mediar pensar',ce:[1],s:['EO3'],
desc:'Investigar l\u2019origen de paraules quotidianes (xocolate, sofà, taronja) i explicar-ho oralment amb un mapa del viatge.',
p:['Cada grup rep tres paraules.','Investiguen d\u2019on venen.','Preparen una explicació d\u2019un minut amb un mapa.','La classe fa una línia del temps de paraules.'],b:['Esta paraula ve de…','Va arribar a través de…'],m:'Diccionari etimològic o web fiable.',a:{}},
{id:'assemblea',n:'L\u2019assemblea de classe',tp:'formats',c:'123',d:'SC',t:30,g:'gran',o:'conversar argumentar',ce:[6],s:['IO2','IO3','IO4'],
desc:'Reunió setmanal on l\u2019alumnat proposa temes, en parla i pren acords; uns alumnes moderen i un altre fa l\u2019acta oral.',
p:['Durant la setmana, l\u2019alumnat apunta temes en una bústia.','A l\u2019assemblea, la moderació llig l\u2019ordre del dia.','Cada tema: exposició, torn de paraules i proposta.','Votació o consens i acta oral final.'],b:['Propose que…','Estic d\u2019acord amb la proposta de… perquè…'],m:'Bústia de temes i full d\u2019acta.',a:{'1':'La mestra modera; dos temes com a màxim.','3':'L\u2019alumnat modera i fa l\u2019acta.'}},
{id:'entrevista',n:'L\u2019entrevista',tp:'formats',c:'23E',d:'LS',t:45,g:'parella',o:'conversar exposar',ce:[4,6],s:['EO3','IO3','IO4'],
desc:'Preparar i fer una entrevista a una persona de l\u2019escola o de la família, amb preguntes obertes i repreguntes.',
p:['Trieu la persona i el tema.','Prepareu cinc preguntes obertes.','Feu l\u2019entrevista: escolteu i repregunteu.','Conteu a la classe les tres respostes més interessants.'],b:['Per què va decidir…?','Em pot posar un exemple?'],m:'Guió de preguntes. Per a gravar, el permís de la persona.',a:{'2':'Entrevista a una persona del centre.',E:'Entrevista gravada i editada com a pòdcast.'}},
{id:'proces',n:'Explica com es fa',tp:'formats',c:'123',d:'L',t:15,g:'individual',o:'exposar narrar',ce:[4],s:['EO3'],
desc:'Explicar oralment un procés (una recepta, un joc, com es planta una llavor) amb ordre i connectors, mentre la classe el segueix o l\u2019imita.',
p:['Cada alumne tria un procés que sàpia fer.','Prepara els passos amb dibuixos o fotos.','L\u2019explica amb primer, després, a continuació, finalment.','Un company el repeteix o l\u2019imita per a comprovar-ho.'],b:['Primer…','Després…','Per acabar…'],m:'Imatges dels passos.',a:{'1':'Tres passos amb dibuixos.','3':'Afegir consells i errors que cal evitar.'}},
{id:'noticies',n:'Les notícies del dilluns',tp:'formats',c:'123',d:'LF',t:15,g:'gran',o:'narrar exposar',ce:[4],s:['EO1','EO3'],
desc:'Rutina setmanal: dos alumnes conten una notícia del cap de setmana (personal o del món) com si foren presentadors.',
p:['Cada dilluns, dos alumnes porten una notícia.','La conten responent qui, què, on i quan.','La classe fa una pregunta per notícia.'],b:['Bon dia, la notícia d\u2019esta setmana és…'],m:'Un micròfon de joguet.',a:{'1':'Notícies personals amb un dibuix.','3':'Notícies de l\u2019actualitat amb la font.'}},
{id:'consell',n:'Consell de delegats',tp:'formats',c:'3E',d:'CS',t:40,g:'petit',o:'argumentar conversar mediar',ce:[6,7],s:['IO2','IO4'],
desc:'Els delegats porten propostes del seu grup a una reunió, les defensen i tornen a la classe amb els acords.',
p:['Cada grup prepara una proposta per a millorar l\u2019escola.','Els delegats la defensen al consell.','Negocien i prioritzen.','Tornen i expliquen els acords al grup.'],b:['El nostre grup proposa…','Podríem combinar les dos propostes…'],m:'Full de propostes i d\u2019acords.',a:{}},
{id:'ciencies',n:'Parlem com científics',tp:'arees',c:'23E',d:'C',t:30,g:'petit',o:'pensar argumentar',ce:[4,6],s:['EO3','IO3'],
desc:'Abans, durant i després d\u2019un experiment, l\u2019alumnat prediu, observa i explica en veu alta amb les frases de la ciència.',
p:['Plantegeu la pregunta: suren o s\u2019enfonsen?','Cada grup fa una predicció raonada.','Feu l\u2019experiment i observen en silenci.','Expliquen què ha passat i si la predicció era encertada.'],b:['Predic que… perquè…','He observat que…','Això passa perquè…'],m:'Material de l\u2019experiment.',a:{'2':'Predicció i observació.','3':'Explicació amb una causa.'}},
{id:'mates',n:'Com ho has resolt?',tp:'arees',c:'123',d:'C',t:15,g:'gran',o:'pensar exposar',ce:[4,6],s:['EO3','IO3'],
desc:'Converses matemàtiques: davant d\u2019un càlcul o un problema, l\u2019alumnat explica en veu alta com l\u2019ha resolt i es comparen estratègies diferents.',
p:['Projecteu un càlcul (per exemple, 19 + 25).','Temps per a pensar en silenci.','Diversos alumnes expliquen la seua estratègia.','La mestra les escriu i el grup les compara.'],b:['Jo primer he… i després…','He fet com Pau, però…'],m:'Pissarra.',a:{'1':'Càlculs amb objectes.','3':'Problemes amb diverses solucions.'}},
{id:'capsa',n:'La capsa dels tresors',tp:'narracio',c:'I1',d:'LS',t:10,g:'gran',o:'narrar clima',ce:[4],s:['EO3'],
desc:'Cada dia un alumne porta un objecte especial de casa en una capsa i en parla: què és, d\u2019on ve, per què li agrada. El grup li fa preguntes.',
p:['L\u2019alumne trau l\u2019objecte poc a poc.','El grup fa hipòtesis abans de veure\u2019l sencer.','L\u2019alumne en parla.','Tres preguntes del grup.'],b:['És un… que…','M\u2019agrada perquè…'],m:'Una capsa bonica.',a:{I:'La mestra ajuda amb preguntes.'}},
{id:'telefon',n:'El telèfon trencat',tp:'escolta',c:'I12',d:'C',t:10,g:'gran',o:'escoltar',ce:[2],s:['CO1'],
desc:'Un missatge passa a l\u2019orella d\u2019un a un pel rogle; en arribar al final es compara amb l\u2019original i es parla de per què ha canviat.',
p:['La mestra diu un missatge a l\u2019orella del primer.','Passa pel rogle sense repetir.','L\u2019últim el diu en veu alta.','Compareu: on ha canviat? Per què?'],b:[],m:'Missatges breus.',a:{'2':'Missatges amb paraules semblants.'}},
{id:'cancons',n:'Cançons amb gestos',tp:'veu',c:'I1',d:'F',t:10,g:'gran',o:'veu clima',ce:[4,9],s:['EO1','EO2','EL'],
desc:'Cançons i retaüles de la tradició amb gestos per a cada vers, per a treballar el ritme, la memòria i la vocalització.',
p:['Apreneu la cançó vers a vers.','Afegiu un gest per a cada vers.','Canteu-la forta, fluixa, ràpida i lenta.'],b:[],m:'Cançons i retaüles populars.',a:{}},
{id:'ted',n:'Xarrada curta estil TED',tp:'exposicio',c:'E',d:'FC',t:60,g:'individual',o:'exposar',ce:[4],s:['EO1','EO2','EO3'],
desc:'Una xarrada de tres minuts sobre una idea que l\u2019alumne vol compartir, amb un inici d\u2019impacte, una història personal i una idea final.',
p:['Trieu una idea que valga la pena compartir.','Estructura: inici d\u2019impacte, història, idea clau, tancament.','Assaig en parella amb retroacció.','Xarrada davant del grup amb una imatge de fons.'],b:['Fa un any vaig descobrir que…','Si us quedeu amb una idea, que siga…'],m:'Una imatge projectada i cronòmetre.',a:{}}
);

/* Jocs i enllaços a les fitxes */
const JOC_DE={minut:'ruleta',gustos:'gustos','raons-opinio':'raons',cacadors:'trampes','o-sigui':'trampes',dau:'dau',minidebat:'crono','debat-lectures':'crono',repliques:'crono',are:'are',torre:'are',embarbussaments:'embarb',costat:'costat',linia:'costat',filosofic:'costat'};
const EXT_OLD={muntanya:['La muntanya russa de la veu','https://sandrafortanet.netlify.app/jocs-curs/muntanya-veu/'],minut:['La ruleta del curs','https://sandrafortanet.netlify.app/jocs-curs/ruleta-formiguer/'],bola:['El semàfor','https://sandrafortanet.netlify.app/jocs-curs/semafor/'],ia:['El semàfor','https://sandrafortanet.netlify.app/jocs-curs/semafor/'],minidebat:['L\u2019entrenador de minidebat','https://sandrafortanet.netlify.app/jocs-curs/entrenador-minidebat/']};

/* Criteris d'avaluació oficials (Decret 106/2022, annex II). Redacció resumida. */
const CRIT={
2:{4:['2.1 Escoltar activament i interpretar textos orals senzills dels àmbits personal, social i educatiu, amb ajuda del docent.','2.2 Interpretar el sentit global i les idees principals de textos orals senzills, reconéixer informació explícita i alguna d\u2019implícita, i valorar-los de manera guiada.','2.3 Escoltar i interpretar, amb ajuda, textos multimodals senzills en mitjans digitals.','2.4 Interpretar el sentit global i les idees principals de textos multimodals senzills i valorar-los de manera guiada.'],
6:['2.1 Escoltar activament, interpretar i valorar de manera guiada textos orals senzills.','2.2 Interpretar les idees principals i secundàries de textos orals, fer deduccions, valorar-ne el contingut i donar una opinió raonada.','2.3 Escoltar, interpretar i valorar de manera guiada textos multimodals senzills en mitjans digitals.','2.4 Interpretar les idees principals i secundàries de textos multimodals, fer deduccions i donar una opinió raonada.']},
4:{4:['4.1 Produir discursos orals senzills i amb sentit, de tipus diversos i ajustats a situacions habituals, amb ajuda del docent.','4.2 Pronunciar amb claredat, amb volum adequat i postura corporal correcta, i iniciar-se en l\u2019ús de suports audiovisuals.','4.3 Fer servir un llenguatge no discriminatori, adaptat a la situació i a l\u2019interlocutor, amb vocabulari bàsic i estructures senzilles.','4.4 Localitzar i seleccionar informació d\u2019una o dos fonts, de manera acompanyada, i compartir-la oralment citant les fonts.'],
6:['4.1 Produir de manera guiada discursos orals estructurats, ajustats a la situació i al gènere, amb connectors bàsics.','4.2 Pronunciar amb claredat, amb ritme i entonació adequats, incorporant recursos no verbals bàsics i suports audiovisuals.','4.3 Fer servir un llenguatge no discriminatori i un vocabulari adequat sense col·loquialismes, amb varietat d\u2019estructures.','4.4 Localitzar, seleccionar i contrastar informació de dos o més fonts, de manera guiada, i compartir-la oralment amb un punt de vista propi i citant les fonts.']},
6:{4:['6.1 Interactuar oralment, amb acompanyament del docent, en situacions habituals, amb vocabulari bàsic i no discriminatori.','6.2 Fer servir estratègies bàsiques de comunicació assertiva per a gestionar conflictes pel diàleg, amb acompanyament.','6.3 Identificar i rebutjar usos lingüístics discriminatoris, amb acompanyament i reflexió conjunta.','6.4 Interactuar en textos escrits i multimodals, de manera asíncrona i guiada, amb empatia i respecte.'],
6:['6.1 Interactuar oralment de manera pautada, amb cortesia, entonació adequada i escolta activa, per a construir un discurs comú.','6.2 Fer servir estratègies bàsiques de deliberació argumentada, consens i gestió dialogada de conflictes, amb pautes.','6.3 Identificar i rebutjar usos lingüístics discriminatoris, amb autonomia progressiva.','6.4 Interactuar en textos escrits, asíncrons i síncrons, amb ajuda, amb empatia i un vocabulari apropiat i ètic.']},
7:{4:['7.1 Mostrar interés per resoldre problemes de comprensió entre parlants de llengües o varietats diferents, en temes quotidians.','7.2 Interpretar un missatge breu i senzill i transmetre\u2019n oralment la informació bàsica, de manera guiada.','7.3 Identificar i fer servir, amb molt de suport, estratègies per a entendre i expressar informació oralment.'],
6:['7.1 Mostrar interés per resoldre problemes de comprensió entre parlants de llengües o varietats diferents, en situacions habituals.','7.2 Comprendre un missatge breu i comunicar-ne la informació o explicar-ne els conceptes, oralment o per escrit, entre llengües del repertori.','7.3 Seleccionar i fer servir, de manera guiada, estratègies per a entendre i expressar informació oralment i per escrit.']},
8:{4:['8.1 Llegir obres i textos adequats a l\u2019edat, de manera autònoma o guiada, i triar-los amb autonomia creixent.','8.2 Compartir experiències de lectura en comunitats lectores de l\u2019àmbit educatiu.'],6:['8.1 Llegir de manera autònoma, ser conscient dels gustos propis i triar lectures amb criteri propi.','8.2 Compartir experiències de lectura en comunitats lectores dels àmbits educatiu i social.']},
9:{4:['9.1 Llegir i escoltar textos literaris senzills, amb ajuda del docent.','9.3 Expressar opinions sobre textos literaris amb paraules pròpies i amb ajuda del docent.','9.4 Crear versions de textos literaris breus (contes, poemes, cançons, dramatitzacions), individualment i en grup.','9.5 Participar en manifestacions literàries partint de models, amb ajuda del docent.'],6:['9.1 Llegir i escoltar fragments i obres completes, de manera guiada.','9.3 Expressar opinions sobre textos literaris fent servir alguns recursos retòrics bàsics, de manera guiada.','9.4 Crear versions de textos literaris senzills, individualment i en grup.','9.5 Participar en manifestacions literàries, de manera guiada.']},
1:{4:['1.x Reconéixer la diversitat lingüística de l\u2019entorn i mostrar-hi respecte (consulteu la redacció dels criteris de la CE1 al decret).'],6:['1.x Reconéixer i valorar la diversitat lingüística i cultural de l\u2019entorn (consulteu la redacció dels criteris de la CE1 al decret).']}};

/* DUA */
const PERF={tea:'TEA',tdah:'TDAH',tdl:'Dificultats de llenguatge o parla',nou:'Alumnat nouvingut',timid:'Timidesa o mutisme selectiu',ac:'Altes capacitats',aud:'Discapacitat auditiva'};
const PERF_BASE={
tea:['Anticipeu l\u2019activitat amb una agenda visual: què farem, quant durarà i quan acaba.','Normes explícites i escrites, amb pictogrames.','Rols amb una tasca concreta i previsible; eviteu les sorpreses i les ironies.'],
tdah:['Activitats curtes amb canvis de ritme i moviment.','Un rol actiu (cronometrar, passar l\u2019objecte) que canalitze l\u2019energia.','Recordatoris visuals del torn i reforç immediat quan l\u2019espera.'],
tdl:['Doneu més temps per a respondre i no completeu les seues frases.','Oferiu frases bastida i suport visual (imatges, gestos, pictogrames).','Valoreu el missatge per damunt de la forma; modeleu la frase correcta sense corregir en públic.'],
nou:['Permeteu començar en la seua llengua o amb gestos i dibuixos.','Parelles de suport amb un company que l\u2019acompanye.','Vocabulari clau amb imatges abans de l\u2019activitat.'],
timid:['Que parle primer en parella o en grup menut, mai obligat davant de tots.','Opció de dir «passe» i tornar a tindre el torn al final.','Rols amb paraula segura (llegir, resumir, cronometrar) i, si cal, la possibilitat de gravar-se abans.'],
ac:['Doneu un rol de més complexitat: moderar, fer la síntesi, fer de jurat.','Preguntes de nivell més alt: i si…?, quina prova ho demostra?','Que dissenye una variant de l\u2019activitat per al grup.'],
aud:['Rogle on totes les cares es vegen bé i llum frontal.','Una sola persona parla cada vegada; repetiu les intervencions dels companys.','Suport escrit o visual de les paraules clau i, si cal, el sistema FM o els recursos del centre.']};
const PERF_TP={
escolta:{tea:'Feu servir un objecte de paraula sempre igual i marqueu l\u2019inici i el final de cada torn.',tdah:'Rondes curtes; que siga qui passa l\u2019objecte.',tdl:'Permeteu reprendre la idea de l\u2019altre amb una sola paraula o un gest.',nou:'Deixeu que repetisca la idea en la seua llengua i un company l\u2019ajude.',timid:'Comenceu per escoltar i assenyalar abans de parlar.',ac:'Que faça la síntesi final de la ronda.',aud:'Assegureu que veu la cara de qui parla abans de començar.'},
joc:{tea:'Expliqueu les regles amb un exemple jugat abans de començar.',tdah:'Torns molt àgils i material per a manipular.',tdl:'Cartes amb imatges i frases bastida a la mà.',nou:'Jocs visuals on la imatge fa de pont.',timid:'Joc en grup menut, sense públic.',ac:'Que invente noves cartes o regles.',aud:'Regles i paraules clau escrites a la taula.'},
narracio:{tea:'Una estructura fixa per a contar: qui, on, què passa, com acaba.',tdah:'Seqüències d\u2019imatges per a no perdre el fil.',tdl:'Targetes de connectors (primer, després, al final) per a assenyalar.',nou:'Pot contar amb imatges i paraules soltes.',timid:'Primer conta a un company i després, si vol, al grup.',ac:'Que afegisca un gir inesperat o un final alternatiu.',aud:'Narració recolzada en imatges grans.'},
veu:{tea:'Avís previ dels sorolls i dels canvis de volum.',tdah:'Activitats amb moviment del cos.',tdl:'Ritme més lent i modelatge de la mestra.',nou:'Comenceu per sons i gestos, no per paraules.',timid:'Veu en cor abans de veu sola.',ac:'Que dirigisca el grup o en cree una variant.',aud:'Treballeu també el ritme amb el cos i les vibracions (picar de mans).'},
exposicio:{tea:'Guió escrit amb l\u2019estructura i temps d\u2019assaig.',tdah:'Exposicions curtes i amb un objecte a la mà.',tdl:'Suport visual que faça de guió.',nou:'Exposició amb imatges i poques frases apreses.',timid:'Gravar-se abans o exposar a un grup menut.',ac:'Afegir una dada contrastada o una pregunta al públic.',aud:'Suport visual de les idees clau.'},
tertulia:{tea:'Preguntes concretes i el fragment triat marcat de casa.',tdah:'Torns limitats per persona i un rol actiu.',tdl:'Pot llegir el fragment i dir una sola frase sobre per què l\u2019ha triat.',nou:'Text en lectura fàcil o en la seua llengua si n\u2019hi ha versió.',timid:'Pot aportar el fragment i deixar que un company el llija.',ac:'Que modere o connecte el text amb altres lectures.',aud:'Text davant seu i torns molt clars.'},
critic:{tea:'Exemples molt concrets; eviteu la ironia i el doble sentit.',tdah:'Formats ràpids de resposta: targetes de colors, moviment.',tdl:'Respostes amb targetes (trampa/raó) abans de verbalitzar.',nou:'Afirmacions amb imatges.',timid:'Resposta amb targetes, sense haver de parlar.',ac:'Que cree les seues frases trampa per als companys.',aud:'Afirmacions escrites a la pantalla.'},
debat:{tea:'Estructura i temps del debat visibles en tot moment.',tdah:'Rol de cronometrador o de jurat.',tdl:'Fitxa ARE emplenada abans per a llegir-la.',nou:'Pot preparar l\u2019argument amb el seu equip i dir-ne una part.',timid:'Rol de jurat o de preparació d\u2019arguments.',ac:'Que prepare la rèplica de l\u2019altre equip.',aud:'Torns molt marcats i arguments escrits.'},
digital:{tea:'Passos de la tasca en una llista visual.',tdah:'Tasques curtes amb un resultat visible.',tdl:'L\u2019edició permet repetir fins que estiga satisfet.',nou:'Pot gravar en dos llengües.',timid:'La gravació evita el públic directe.',ac:'Que s\u2019encarregue de l\u2019edició o del guió.',aud:'Subtítols i suports visuals.'},
mediacio:{tea:'Missatges curts i literals.',tdah:'Rol de missatger amb moviment.',tdl:'Missatges d\u2019una sola idea.',nou:'És el seu moment: la seua llengua és un recurs per al grup.',timid:'Mediació en parella, no davant del grup.',ac:'Mediacions entre més de dos llengües o amb textos més complexos.',aud:'Missatges recolzats per escrit.'},
formats:{tea:'Ordre del dia visual i rols fixos.',tdah:'Rol actiu en l\u2019assemblea.',tdl:'Propostes preparades per escrit.',nou:'Pot fer la proposta amb el suport d\u2019un company.',timid:'Proposta per la bústia, llegida per un altre.',ac:'Moderació o acta.',aud:'Ordre del dia escrit.'},
arees:{tea:'Passos de l\u2019experiment o del problema en ordre visual.',tdah:'Manipulació del material.',tdl:'Banc de frases de la ciència o les matemàtiques.',nou:'Vocabulari de l\u2019àrea amb imatges.',timid:'Explicació primer en parella.',ac:'Que explique una segona estratègia.',aud:'Passos escrits a la pissarra.'}};
const DUA_P={
escolta:['Implicació: un objecte de paraula atractiu i una pregunta que els toque de prop.','Representació: normes amb pictogrames i el model de la mestra.','Acció i expressió: es pot respondre amb un gest, una paraula o una frase.'],
joc:['Implicació: el joc dona un motiu per a parlar i treu la por a equivocar-se.','Representació: cartes amb imatge i text.','Acció i expressió: diversos nivells de resposta dins del mateix joc.'],
narracio:['Implicació: temes i objectes de la vida de l\u2019alumnat.','Representació: seqüències d\u2019imatges i connectors visibles.','Acció i expressió: es pot contar amb dibuixos, objectes o paraules.'],
veu:['Implicació: joc amb la veu i el cos, sense correccions.','Representació: codi visual de volum, ritme i pauses.','Acció i expressió: en cor, en parella o a soles.'],
exposicio:['Implicació: temes triats per l\u2019alumnat.','Representació: guió amb l\u2019estructura i models d\u2019altres alumnes.','Acció i expressió: exposició en directe, gravada o en grup.'],
tertulia:['Implicació: cadascú tria el fragment que li diu alguna cosa.','Representació: text en diversos formats (lectura fàcil, àudio).','Acció i expressió: aportar llegint, comentant o fent una pregunta.'],
critic:['Implicació: exemples reals i reptes de detectiu.','Representació: afirmacions escrites i dites en veu alta.','Acció i expressió: targetes de colors, moviment o paraula.'],
debat:['Implicació: temes pròxims i equips.','Representació: fitxa ARE i banc de frases de respecte.','Acció i expressió: rols diversos (orador, jurat, cronometrador, preparació).'],
digital:['Implicació: producte real que escoltarà una audiència.','Representació: guió i exemples d\u2019altres programes.','Acció i expressió: gravar, editar o fer el guió.'],
mediacio:['Implicació: les llengües de l\u2019alumnat són un recurs per al grup.','Representació: missatges amb suport visual.','Acció i expressió: mediar parlant, amb gestos o amb un dibuix.'],
formats:['Implicació: decisions que afecten de veritat la classe.','Representació: ordre del dia visible i rols clars.','Acció i expressió: proposar oralment, per escrit o amb el suport d\u2019un company.'],
arees:['Implicació: un repte o un experiment que desperte curiositat.','Representació: banc de frases de l\u2019àrea.','Acció i expressió: explicar, dibuixar o fer servir material.']};

/* Continguts dels jocs */
const TEMES={I:['El meu animal preferit','El que m\u2019agrada fer al pati','La meua joguina','El meu menjar preferit','Un somni','La pluja'],
'1':['El meu animal preferit','Què faria si fóra invisible','El millor dia de la meua vida','La meua família','El que m\u2019agrada del cole','Un superpoder','El meu menjar preferit','Si tinguera un drac'],
'2':['Un invent que canviaria el món','Per què m\u2019agrada el meu esport','Un lloc on vull viatjar','Si fóra mestre per un dia','Els videojocs','El meu llibre preferit','Un animal en perill','La millor estació de l\u2019any','Com seria l\u2019escola perfecta','Un personatge que admire'],
'3':['Hauríem de tindre deures?','Les xarxes socials a 6é','Un invent del futur','El canvi climàtic al meu poble','Si poguera canviar una norma','Els robots a l\u2019escola','Un llibre que recomane','Viure a la ciutat o al poble','El millor regal no costa diners','Què faria amb un milió d\u2019euros'],
E:['La IA a l\u2019institut','Mòbils a classe: sí o no','La setmana de quatre dies','Viatjar a Mart','La moda ràpida','Els influencers','L\u2019esport femení als mitjans','La música que escolte','Un error que em va ensenyar molt','Com seria la ciutat ideal']};
const GUSTOS=[['La pizza és el menjar més bo del món.','g','Depén del gust de cadascú.'],['L\u2019aigua bull a 100 graus al nivell del mar.','f','Es pot comprovar amb un termòmetre.'],['El blau és el color més bonic.','g','Cadascú té el seu color preferit.'],['A l\u2019hivern els dies són més curts que a l\u2019estiu.','f','Es pot comprovar mirant les hores de llum.'],['Els gats són millors que els gossos.','g','Depén de les preferències de cadascú.'],['Una aranya té huit potes.','f','Es pot comprovar observant-la o en un llibre.'],['El futbol és avorrit.','g','A unes persones els agrada i a altres no.'],['La Lluna gira al voltant de la Terra.','f','Ho demostra l\u2019astronomia.'],['Les matemàtiques són difícils.','g','Per a unes persones sí i per a altres no.'],['València és la capital de la Comunitat Valenciana.','f','Es pot comprovar en un mapa o una enciclopèdia.'],['L\u2019estiu és la millor estació.','g','Cadascú té la seua preferida.'],['Les balenes són mamífers.','f','Respiren aire i alleten les cries.'],['Llegir de nit és més divertit.','g','Depén de cadascú.'],['El cor bombeja la sang.','f','Ho explica la ciència.'],['Els dibuixos animats són per a xiquets.','g','És una opinió: moltes persones adultes en veuen.'],['Hi ha set dies en una setmana.','f','És un fet que trobem al calendari.']];
const RAONS=[['Vull anar d\u2019excursió.',0],['Vull anar d\u2019excursió perquè aprendrem coses del bosc.',1],['El meu llibre és el millor.',0],['Hauríem de reciclar, ja que així hi haurà menys fem.',1],['Els deures són avorrits.',0],['Prefereixo l\u2019estiu perquè puc anar a la platja.',1],['El pati de dalt és més gran, per tant, cabem millor.',1],['Les tauletes a classe són genials.',0],['Cal beure aigua perquè el cos la necessita.',1],['El meu grup ha guanyat.',0],['Hauríem de llegir més, perquè aprenem paraules noves.',1],['No m\u2019agrada la verdura.',0]];
const TRAMPES=[['Tothom té mòbil, així que jo també en necessite un.','tots','Que molta gent faça una cosa no vol dir que siga bona o necessària.','M\u2019agradaria tindre mòbil perquè…'],['No li faces cas a Pau, que sempre va despentinat.','persona','Ataca la persona, no el que diu.','No estic d\u2019acord amb Pau perquè…'],['O véns al meu cumpleanys o ja no eres la meua amiga.','dilema','Hi ha més opcions: es pot ser amiga i no poder anar.','M\u2019agradaria molt que vingueres.'],['Els xics són millors en esports.','general','Generalitza sense proves i deixa fora moltes persones.','Alguns xics i algunes xiques juguen molt bé.'],['— Podríem tindre menys deures. — O siga, que no vols estudiar mai!','palla','Exagera el que ha dit l\u2019altra persona.','— Vols dir que els deures podrien ser més curts?'],['Tots els meus amics veuen eixa sèrie, ha de ser bona.','tots','Que la veja molta gent no la fa bona.','Diuen que és bona perquè…'],['Si no t\u2019agrada el futbol, és que no t\u2019agrada l\u2019esport.','dilema','Hi ha molts altres esports.','Potser t\u2019agraden altres esports.'],['Els de 3r són tots uns pesats.','general','Generalitza: no tots són iguals.','Alguns de 3r ens molesten al pati.'],['No pots opinar de reciclatge, que ahir vas tirar un paper a terra.','persona','Ataca la persona en lloc de respondre l\u2019argument.','La teua idea sobre reciclatge…'],['— Hauríem de jugar menys a la consola. — Clar, i viure en una cova!','palla','Exagera fins a fer ridícula l\u2019opinió de l\u2019altre.','— Quantes hores creus que seria raonable?'],['Mai ningú ha vist un fantasma, per tant, existeixen però s\u2019amaguen.','general','Trau una conclusió sense cap prova.','No tenim proves que existisquen.'],['Totes les persones famoses ho anuncien, així que funciona.','tots','Que ho anuncien famosos no demostra que funcione.','Funciona si hi ha proves que…']];
const TIPUS_TRAMPA={tots:'Tothom ho fa',persona:'Atac a la persona',dilema:'Fals dilema',general:'Generalització o conclusió sense proves',palla:'Home de palla (exagerar)'};
const AFIRM=[['Hauríem de tindre més temps de pati.','Moure\u2019ns ens ajuda a concentrar-nos després.','Quan tornem de jugar, a classe estem més tranquils.'],['Els animals no haurien de viure en gàbies.','Necessiten espai per a moure\u2019s.','Un lloro tancat es pot arrancar les plomes de l\u2019estrés.'],['Cal reciclar a l\u2019escola.','Fem menys fem i cuidem el planeta.','Si separem el paper, se\u2019n poden fer quaderns nous.'],['Llegir és divertit.','Et porta a llocs on no has estat.','Amb un llibre de pirates pots viure una aventura des del sofà.'],['Els menjadors haurien de tindre més fruita.','És sana i dona energia.','Una poma a mitjan matí ajuda a aguantar fins a dinar.'],['Hauríem d\u2019anar a l\u2019escola en bici o a peu.','Fem exercici i contaminem menys.','A la meua classe, els que venen a peu arriben més desperts.'],['Els videojocs poden ensenyar coses.','Alguns treballen la lògica i la col·laboració.','En els jocs de construcció cal planificar i resoldre problemes.'],['Totes les classes haurien de tindre plantes.','Fan l\u2019aula més agradable i ensenyen a cuidar.','Si regem una planta cada dia, aprenem a ser responsables.'],['Hauríem de fer més excursions.','S\u2019aprén veient les coses de prop.','Al museu de ciències vam entendre els volcans millor que al llibre.'],['Els mòbils no haurien d\u2019entrar a classe.','Distrauen i fan perdre l\u2019atenció.','Quan sona un mòbil, tota la classe es despista.']];
const DAU=[['Per què?','Explica la raó del que has dit.'],['Com ho saps?','D\u2019on ve el que dius: ho has vist, llegit, sentit?'],['I si…?','Imagina què passaria si canviara alguna cosa.'],['Un exemple?','Posa un exemple concret.'],['Què vol dir…?','Explica una paraula o una idea amb altres paraules.'],['Hi estàs d\u2019acord?','Respon al que ha dit l\u2019anterior: sí, no o en part, i per què.']];
const EMBARB=[['Setze jutges d\u2019un jutjat mengen fetge d\u2019un penjat.','va'],['Plou poc, però pel poc que plou, plou prou.','va'],['Un plat blanc pla ple de pebre negre.','va'],['Pere Pau Pi, pobre pintor, pinta paisatges per poc preu.','va'],['Tres tristes tigres tragaban trigo en un trigal.','es'],['Pablito clavó un clavito. ¿Qué clavito clavó Pablito?','es'],['El perro de San Roque no tiene rabo porque Ramón Rodríguez se lo ha robado.','es']];
const DILEMES={'1':['Jugar amb amics és més divertit que jugar a soles.','Tots els animals haurien de poder viure a casa.','Qui arriba primer hauria de triar sempre primer.','Hauríem de compartir sempre les joguines.','El pati hauria de durar més que les classes.'],
'2':['Hauríem de tindre deures el cap de setmana.','Un llibre sempre és millor que la seua pel·lícula.','De vegades està bé dir una mentida per no ferir algú.','Cada alumne hauria de poder triar on seu a classe.','Els zoològics haurien de desaparéixer.'],
'3':['Les xarxes socials haurien de ser només per a majors de 16 anys.','Està bé deixar copiar en un examen per ajudar una amiga.','Les normes de la classe s\u2019haurien de votar.','Un robot podria fer de mestre.','Es viu millor en un poble que en una ciutat.'],
E:['La IA hauria d\u2019estar permesa per a fer els deures.','La setmana escolar hauria de ser de quatre dies.','Caldria prohibir els cotxes al centre de les ciutats.','Els influencers són un bon model per a la joventut.','L\u2019educació física hauria de tindre tantes hores com les matemàtiques.']};
DILEMES.I=DILEMES['1'];
const CRONO={mini:[['Exposició · equip A',60],['Exposició · equip B',60],['Preparació de la rèplica',30],['Rèplica · equip A',45],['Rèplica · equip B',45],['Conclusió · equip A',30],['Conclusió · equip B',30],['Deliberació del jurat',60]],
curt:[['Argument · A',45],['Argument · B',45],['Rèplica · A',30],['Rèplica · B',30]],
parelles:[['Opinió',30],['«Has dit que…, però…, per això…»',40],['Canvi de rol · opinió',30],['Rèplica',40]]};

/* Material imprimible */
const MAT={bastida:'Targetes de frases bastida',are:'Taula ARE',bingo:'Cartons del bingo de paraules',cub:'Plantilla del cub de lectura',normes:'Cartell de normes del rogle',guio:'Guió d\u2019exposició',jurat:'Graella del jurat',dilemes:'Targetes d\u2019afirmacions per a debatre',trampes:'Targetes de frases trampa'};
const MAT_DE={rogle:'normes',repeteix:'bastida',resumeix:'bastida',bingo:'bingo',cub:'cub',are:'are',torre:'are','debat-lectures':'are',minidebat:'jurat',jutge:'jurat',microexp:'guio',minut:'guio',inicis:'guio',ted:'guio',museu:'guio',costat:'dilemes',linia:'dilemes',filosofic:'dilemes',cacadors:'trampes','o-sigui':'trampes',respecte:'bastida',assemblea:'normes'};
const BAST_GEN=['Estic d\u2019acord amb… perquè…','No hi estic d\u2019acord perquè…','Vull afegir que…','Has dit que…, però…','Per exemple,…','Com ho saps?','Què vols dir amb…?','Entenc el que dius, però…','El meu company ha dit que… i jo pense que…','Potser tens raó en…, però…','Una altra manera de veure-ho és…','Encara no ho sé; necessite pensar-ho.'];

/* Daus d’històries (del web de Sandra) */
const DAUS = {
  espai:{k:'--c-espai', va:'Espai', es:'Espacio', en:'Place', fr:'Lieu', items:[
    ['🏰','un castell','un castillo','a castle','un château'],['🏝️','una illa deserta','una isla desierta','a desert island','une île déserte'],
    ['🚀','una nau espacial','una nave espacial','a spaceship','un vaisseau spatial'],['🏙️','una gran ciutat','una gran ciudad','a big city','une grande ville'],
    ['🌋','un volcà','un volcán','a volcano','un volcan'],['🏛️','un museu','un museo','a museum','un musée'],
    ['🏚️','una casa abandonada','una casa abandonada','an abandoned house','une maison abandonnée'],['🌲','un bosc','un bosque','a forest','une forêt'],
    ['🏥','un hospital','un hospital','a hospital','un hôpital'],['🎪','un circ','un circo','a circus','un cirque'],
    ['🏫','l\'institut','el instituto','the school','l\'école'],['🏖️','la platja','la playa','the beach','la plage'],
    ['🚂','un tren','un tren','a train','un train'],['🏔️','una muntanya','una montaña','a mountain','une montagne'],
    ['🛒','un supermercat','un supermercado','a supermarket','un supermarché']]},
  temps:{k:'--c-temps', va:'Temps', es:'Tiempo', en:'Time', fr:'Moment', items:[
    ['🌙','a mitjanit','a medianoche','at midnight','à minuit'],['☀️','un matí d\'estiu','una mañana de verano','one summer morning','un matin d\'été'],
    ['🌄','a trenc d\'alba','al amanecer','at dawn','à l\'aube'],['🌆','al capvespre','al atardecer','at sunset','au coucher du soleil'],
    ['❄️','un dia de neu','un día de nieve','on a snowy day','un jour de neige'],['🍂','a la tardor','en otoño','in autumn','en automne'],
    ['🌸','a la primavera','en primavera','in spring','au printemps'],['🎂','el dia del seu aniversari','el día de su cumpleaños','on their birthday','le jour de son anniversaire'],
    ['🦖','fa milions d\'anys','hace millones de años','millions of years ago','il y a des millions d\'années'],['🤖','l\'any 3000','en el año 3000','in the year 3000','en l\'an 3000'],
    ['⛈️','una nit de tempesta','una noche de tormenta','on a stormy night','une nuit d\'orage'],['🎄','la nit de Nadal','la noche de Navidad','on Christmas Eve','la nuit de Noël'],
    ['⏰','just abans d\'un examen','justo antes de un examen','just before an exam','juste avant un examen'],['🕰️','fa cent anys','hace cien años','a hundred years ago','il y a cent ans'],
    ['🎆','la nit de Sant Joan','la noche de San Juan','on Midsummer Night','la nuit de la Saint-Jean']]},
  accio:{k:'--c-accio', va:'Acció', es:'Acción', en:'Action', fr:'Action', items:[
    ['🏃','fugir corrent','huir corriendo','run away','s\'enfuir en courant'],['🔍','buscar una pista','buscar una pista','look for a clue','chercher un indice'],
    ['🗣️','convéncer algú','convencer a alguien','convince someone','convaincre quelqu\'un'],['🤝','fer les paus','hacer las paces','make peace','faire la paix'],
    ['🧗','escalar','escalar','climb','grimper'],['🎵','cantar','cantar','sing','chanter'],
    ['📝','escriure una carta','escribir una carta','write a letter','écrire une lettre'],['🎁','trobar un regal','encontrar un regalo','find a present','trouver un cadeau'],
    ['🍳','cuinar','cocinar','cook','cuisiner'],['🗺️','seguir un mapa','seguir un mapa','follow a map','suivre une carte'],
    ['🕳️','caure en un forat','caer en un agujero','fall into a hole','tomber dans un trou'],['🔑','obrir una porta secreta','abrir una puerta secreta','open a secret door','ouvrir une porte secrète'],
    ['📞','rebre una telefonada','recibir una llamada','get a phone call','recevoir un appel'],['💤','quedar-se adormit','quedarse dormido','fall asleep','s\'endormir'],
    ['🎭','disfressar-se','disfrazarse','dress up','se déguiser']]},
  personatge:{k:'--c-personatge', va:'Personatge', es:'Personaje', en:'Character', fr:'Personnage', items:[
    ['🧙','un mag','un mago','a wizard','un magicien'],['🦸‍♀️','una superheroïna','una superheroína','a superheroine','une super-héroïne'],
    ['🕵️','un detectiu','un detective','a detective','un détective'],['👩‍🍳','una cuinera','una cocinera','a cook','une cuisinière'],
    ['👩‍🏫','una mestra','una maestra','a teacher','une maîtresse'],['🧜‍♀️','una sirena','una sirena','a mermaid','une sirène'],
    ['🧛','un vampir','un vampiro','a vampire','un vampire'],['🥷','una ninja','una ninja','a ninja','une ninja'],
    ['👩‍🔬','una científica','una científica','a scientist','une scientifique'],['🤖','un robot','un robot','a robot','un robot'],
    ['🐉','un drac','un dragón','a dragon','un dragon'],['👵','una iaia','una abuela','a grandma','une grand-mère'],
    ['👨‍🚀','un astronauta','un astronauta','an astronaut','un astronaute'],['🐱','un gat que parla','un gato que habla','a talking cat','un chat qui parle'],
    ['👻','un fantasma','un fantasma','a ghost','un fantôme']]},
  objecte:{k:'--c-objecte', va:'Objecte', es:'Objeto', en:'Object', fr:'Objet', items:[
    ['🗝️','una clau antiga','una llave antigua','an old key','une vieille clé'],['📱','un mòbil','un móvil','a mobile phone','un portable'],
    ['📖','un llibre màgic','un libro mágico','a magic book','un livre magique'],['🎩','un barret','un sombrero','a hat','un chapeau'],
    ['☂️','un paraigua','un paraguas','an umbrella','un parapluie'],['💎','un diamant','un diamante','a diamond','un diamant'],
    ['🧭','una brúixola','una brújula','a compass','une boussole'],['🪞','un espill','un espejo','a mirror','un miroir'],
    ['🎈','un globus','un globo','a balloon','un ballon'],['🕯️','una espelma','una vela','a candle','une bougie'],
    ['📦','una caixa misteriosa','una caja misteriosa','a mystery box','une boîte mystérieuse'],['🪄','una vareta màgica','una varita mágica','a magic wand','une baguette magique'],
    ['🎒','una motxilla','una mochila','a backpack','un sac à dos'],['🏴‍☠️','un mapa del tresor','un mapa del tesoro','a treasure map','une carte au trésor'],
    ['⌛','un rellotge d\'arena','un reloj de arena','an hourglass','un sablier']]},
  problema:{k:'--c-problema', va:'Problema', es:'Problema', en:'Problem', fr:'Problème', items:[
    ['🌧️','es posa a ploure','se pone a llover','it starts to rain','il commence à pleuvoir'],['🔋','se li acaba la bateria','se le acaba la batería','the battery runs out','la batterie est à plat'],
    ['🚪','es queda tancat','se queda encerrado','gets locked in','reste enfermé'],['🧭','es perd','se pierde','gets lost','se perd'],
    ['🐕','un gos li roba alguna cosa','un perro le roba algo','a dog steals something','un chien vole quelque chose'],['🤐','ha de guardar un secret','tiene que guardar un secreto','has to keep a secret','doit garder un secret'],
    ['🌪️','arriba un huracà','llega un huracán','a hurricane hits','un ouragan arrive'],['😨','té molta por','tiene mucho miedo','is very scared','a très peur'],
    ['🧊','tot es congela','todo se congela','everything freezes','tout gèle'],['⏳','no té temps','no tiene tiempo','runs out of time','n\'a pas le temps'],
    ['🙊','no pot parlar','no puede hablar','can\'t speak','ne peut pas parler'],['💔','es baralla amb un amic','se pelea con un amigo','falls out with a friend','se dispute avec un ami'],
    ['🌑','s\'apaga la llum','se va la luz','the lights go out','la lumière s\'éteint'],['👟','perd una sabata','pierde un zapato','loses a shoe','perd une chaussure'],
    ['🐝','l\'ataca un eixam d\'abelles','le ataca un enjambre de abejas','is attacked by bees','est attaqué par des abeilles']]}
};
const SPINE = {
  va:['Hi havia una vegada…','Cada dia…','Però un dia…','Per culpa d\'això…','Fins que finalment…','I des d\'aleshores…'],
  es:['Había una vez…','Todos los días…','Pero un día…','Por culpa de eso…','Hasta que finalmente…','Y desde entonces…'],
  en:['Once upon a time…','Every day…','But one day…','Because of that…','Until finally…','And ever since then…'],
  fr:['Il était une fois…','Tous les jours…','Mais un jour…','À cause de cela…','Jusqu\'à ce que finalement…','Et depuis ce jour…']
};
const REPTES = {
  va:['Usa almenys tres connectors: primer, després, finalment.','Inclou un diàleg entre dos personatges.','Conta-la en primera persona, com si et passara a tu.',
      'Comença pel final i torna enrere.','Afegeix un adjectiu a cada element dels daus.','Conta-la en 30 segons, sense parar.','Posa-hi un refrany o una frase feta.',
      'El personatge ha de dir una mentida.','Conta-la com si fóra una notícia del telenotícies.','Fes que acabe amb una pregunta al públic.',
      'Usa tres verbs en passat simple: va arribar, va obrir, va fugir…','Descriu una olor, un so i un color.'],
  es:['Usa al menos tres conectores: primero, después, finalmente.','Incluye un diálogo entre dos personajes.','Cuéntala en primera persona, como si te pasara a ti.',
      'Empieza por el final y vuelve atrás.','Añade un adjetivo a cada elemento de los dados.','Cuéntala en 30 segundos, sin parar.','Incluye un refrán o una frase hecha.',
      'El personaje tiene que decir una mentira.','Cuéntala como si fuera una noticia del telediario.','Haz que acabe con una pregunta al público.',
      'Usa tres verbos en pretérito perfecto simple: llegó, abrió, huyó…','Describe un olor, un sonido y un color.'],
  en:['Use at least three connectors: first, then, finally.','Include a dialogue between two characters.','Tell it in the first person, as if it happened to you.',
      'Start at the end and go back.','Add an adjective to every element on the dice.','Tell it in 30 seconds without stopping.','Include an idiom or a proverb.',
      'The character has to tell a lie.','Tell it as if it were a TV news report.','End it with a question for the audience.',
      'Use three verbs in the past simple: arrived, opened, ran away…','Describe a smell, a sound and a colour.'],
  fr:['Utilise au moins trois connecteurs : d\'abord, ensuite, enfin.','Ajoute un dialogue entre deux personnages.','Raconte-la à la première personne, comme si ça t\'arrivait.',
      'Commence par la fin et reviens en arrière.','Ajoute un adjectif à chaque élément des dés.','Raconte-la en 30 secondes, sans t\'arrêter.','Ajoute une expression ou un proverbe.',
      'Le personnage doit dire un mensonge.','Raconte-la comme une info du journal télévisé.','Termine par une question au public.',
      'Utilise trois verbes au passé composé : il est arrivé, il a ouvert, il s\'est enfui…','Décris une odeur, un son et une couleur.']
};

/* Eines del web i del curs */
const EINES=[
['Daus d\u2019històries','Daus per a inventar i contar històries en veu alta, amb esquelet, reptes i gravació. En quatre llengües.','https://sandrafortanet.netlify.app/daus-histories/','Expressió oral'],
['Tria i Temps','Tria alumnat a l\u2019atzar sense repetir i controla el temps de les intervencions amb colors.','https://sanforbel.github.io/tria-i-temps/','Gestió d\u2019aula'],
['Entrenador de Debat','Temporada d\u2019entrenament: argumentació, fal·làcies, moció diària, sala de debat amb cronòmetre i panell docent.','https://sanforbel.github.io/ENTRENADORDEBATE/','Debat · ESO'],
['Simulador de debat','Preparació de la Lliga de Debat amb torns, interpel·lacions simulades, rellotge i fitxa del jurat.','https://sandrafortanet.netlify.app/simulador-debat/','Debat · ESO i Batxillerat'],
['Portal de Debat i Oratòria','Recursos, activitats i materials per al debat acadèmic, l\u2019argumentació i l\u2019expressió oral.','https://sites.google.com/fundacionflors.es/debat-i-oratoria/p%C3%A0gina-principal','Portal'],
['Ressò','Tutor de lectura en veu alta: escolta, marca errors, calcula paraules per minut i agrupa per nivells.','https://sandrafortanet.netlify.app/resso/','Lectura en veu alta'],
['Paraules de l\u2019institut','Vocabulari dels primers dies amb veu, imatges i joc, per a l\u2019aula d\u2019acollida.','https://sandrafortanet.netlify.app/paraules-institut/','Alumnat nouvingut'],
['Prompts d\u2019Aula','Biblioteca de prompts i generador per a programacions, materials, DUA i rúbriques (accés amb codi).','https://sandrafortanet.netlify.app/prompts-aula','IA per a docents'],
['Skills per a docents','Skills d\u2019IA sobre la normativa valenciana: programacions, DUA, rúbriques, jocs…','https://sandrafortanet.netlify.app/skills-docents','IA per a docents'],
['Generador de fitxes','Prompts per a fitxes per a imprimir amb temàtiques que motiven l\u2019alumnat.','https://sanforbel.github.io/generador-fitxes/','Material'],
['Taller d\u2019avaluació','Instruments d\u2019avaluació i comentaris de retroacció amb IA.','https://sandrafortanet.netlify.app/taller-avaluacio/','Avaluació'],
['La muntanya russa de la veu','Joc del curs per a treballar l\u2019entonació.','https://sandrafortanet.netlify.app/jocs-curs/muntanya-veu/','Jocs del curs'],
['El semàfor','Joc del curs per a valorar la fiabilitat de la informació.','https://sandrafortanet.netlify.app/jocs-curs/semafor/','Jocs del curs'],
['L\u2019entrenador de minidebat','Joc del curs per a practicar el minidebat.','https://sandrafortanet.netlify.app/jocs-curs/entrenador-minidebat/','Jocs del curs']];
const EI=n=>EINES.find(e=>e[0].startsWith(n));
const EXT={};
const lk=(ids,names)=>ids.forEach(id=>{EXT[id]=(EXT[id]||[]).concat(names.map(n=>EI(n)).filter(Boolean))});
lk(['cubs','conte','bastida-visual','reporter','capsa'],['Daus d']);
lk(['minut','microexp','noticies','jo-sempre','defensa-llibre','museu','proces'],['Tria i Temps']);
lk(['minidebat','repliques','jutge','debat-lectures','judici'],['L\u2019entrenador de minidebat','Entrenador de Debat']);
lk(['microdebat','falacies','ted','inicis'],['Simulador de debat','Portal de Debat']);
lk(['cacadors','o-sigui','respecte','linia','costat'],['Portal de Debat']);
lk(['teatre','narrador','padrins','marques','poemes','muntanya'],['Ressò']);
lk(['muntanya','marques'],['La muntanya russa']);
lk(['bola','ia','veritat-bola'],['El semàfor']);
lk(['llengues-aula','interpret','missatger','conte-llengues'],['Paraules de l']);
Object.assign(JOC_DE,{cubs:'daus',conte:'daus','bastida-visual':'daus',reporter:'daus',capsa:'daus',noticies:'tria',microexp:'tria','defensa-llibre':'tria',museu:'tria','jo-sempre':'tria',espera:'tria'});

/* ===== Més material per a l'aula ===== */
Object.assign(MAT,{rols:'Targetes de rols de conversa',situacions:'Targetes de situació per al rogle',emocions:'Targetes d\u2019emocions',volum:'Cartell del volum de la veu',connectors:'Targetes de connectors',bingoconv:'Bingo de la conversa (per a observar)',tertulia:'Fitxa de preparació de la tertúlia',entrevista:'Guió d\u2019entrevista',debatprep:'Fitxa de preparació del minidebat',daupreg:'Plantilla del dau de preguntes',dausimp:'Daus d\u2019històries per a retallar',gustoscartes:'Cartes de «Gustos o fets?»',embcartes:'Targetes d\u2019embarbussaments',passaport:'Passaport de l\u2019oralitat'});
Object.assign(MAT_DE,{peixera:'rols',filosofic:'rols',lamina:'rols',dau:'daupreg',emocions:'emocions',orquestra:'volum',silenci:'volum',proces:'connectors',cubs:'dausimp',conte:'dausimp',gustos:'gustoscartes',embarbussaments:'embcartes',tertulia:'tertulia',art:'tertulia','cal-saber':'tertulia','voler-ajudar':'tertulia',entrevista:'entrevista',minidebat:'debatprep','debat-lectures':'debatprep',judici:'debatprep',espera:'bingoconv',repeteix:'bingoconv',assemblea:'bingoconv','es-permet':'situacions',capsa:'emocions',noticies:'connectors',bastida:'connectors'});
const ROLS=[['Comence','Obri la conversa amb una idea.','Jo pense que…','Jo crec…'],['Afegeix','Construeix sobre el que ha dit l\u2019altre.','Vull afegir que…','I també…'],['Pregunte','Fa preguntes per a aprofundir.','Per què…? Com ho saps?','Per què?'],['Aclarisc','Comprova que ho ha entés bé.','Vols dir que…?','Què vols dir?'],['Resumisc','Recull el que s\u2019ha dit fins ara.','Fins ara hem dit que…','Hem dit que…'],['Convide','Dona la paraula a qui encara no ha parlat.','I tu, què en penses?','I tu?']];
const SITU=[[['Algú plora al pati','Què li podem dir?','Com sabem com se sent?'],['Ningú vol jugar amb Pau','Com se sent Pau?','Què podríem fer?'],['S\u2019ha trencat una joguina','Què fem ara?','Qui ho ha d\u2019arreglar?'],['Vull parlar i no em deixen','Què puc fer?','Com demane el torn?']],
[['Em quede en blanc en una exposició','Què podem fer des del nostre lloc?','Què li podríem dir per a ajudar-lo?'],['Un company sempre interromp','Per què ho fa, creus?','Com li ho podem dir sense ofendre?'],['Algú es riu d\u2019una resposta','Com se sent qui ha respost?','Què hauríem de fer?'],['No sé com dir que no estic d\u2019acord','Quines paraules em poden ajudar?','Per què és important dir-ho?']],
[['En el grup de treball, un company no fa res','Com ho podem parlar sense discutir?','Què proposaríeu?'],['Un missatge al grup de classe fa mal a algú','Què faries si el veus?','Per què és diferent dir-ho en persona?'],['El grup no arriba a cap acord','Quines maneres hi ha de decidir?','Quina és més justa?'],['Algú escampa un rumor d\u2019un company','Què pots fer?','Com se sent la persona afectada?']]];
const EMOCIONS=[['Alegria','M\u2019alegre quan…',2],['Tristesa','Em pose trist o trista quan…',0],['Por','Tinc por quan…',1],['Ràbia','M\u2019enfade quan…',0],['Sorpresa','Em sorprén quan…',3],['Vergonya','Em fa vergonya quan…',1],['Orgull','Estic orgullós o orgullosa de…',2],['Nervis','Em pose nerviós o nerviosa quan…',1],['Calma','Estic tranquil o tranquil·la quan…',2],['Enyorança','Enyore…',0]];
const VOLUM=[['0','Silenci','Escolte i pense.','#E3E8F5'],['1','Xiuxiueig','Parle a cau d\u2019orella.','#B7E4BC'],['2','Veu de parella','Només em sent la meua parella.','#FFE58F'],['3','Veu de grup','Em sent el meu grup.','#FFC48A'],['4','Veu de presentació','Em sent tota la classe.','#FF9E80']];
const CONNECT=[['Per a ordenar',['primer','després','a continuació','finalment'],'#B7E4BC'],['Per a donar raons',['perquè','ja que','com que','és que'],'#FFE58F'],['Per a posar exemples',['per exemple','com ara','és a dir'],'#BCD8FF'],['Per a afegir',['a més','també','i a més a més'],'#E0D2FF'],['Per a contrastar',['però','en canvi','tanmateix'],'#FFC48A'],['Per a concloure',['per tant','així doncs','en resum'],'#FFB3C9']];
const BINGOC=['Algú ha représ el que ha dit un company.','Algú ha dit per què ho pensa.','Algú ha fet una pregunta.','Algú ha dit «estic d\u2019acord amb…».','Algú ha posat un exemple.','Algú ha convidat a parlar a un altre.','Algú ha canviat d\u2019opinió.','Algú ha resumit el que s\u2019ha dit.','Algú ha dit «no hi estic d\u2019acord perquè…».','Algú ha esperat el torn.','Algú ha parlat per primera vegada.','Algú ha dit «com ho saps?».'];
