// =============================================================
//  LENGUA · TEMA 2 · 3º de Primaria · Examen: jueves 3 de diciembre
// =============================================================
(function(){
const R = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const P = a => a[Math.floor(Math.random()*a.length)];
const mezcla = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };

// palabra: sílabas separadas por "-" y la tónica en MAYÚSCULAS para marcarla (índice)
const PAL = [
  ['te-rra-za',1],['Ma-drid',1],['lí-mi-te',0],['cham-pú',1],['as-cen-sor',2],['lá-gri-ma',0],['co-rrer',1],['má-gi-co',0],
  ['a-ni-llo',1],['lá-ti-go',0],['ven-ta-nal',2],['pri-ma-ve-ra',2],['li-bro',0],['flo-re-ro',1],
  ['ca-mi-se-ta',2],['pe-lo-ta',1],['ár-bol',0],['ra-tón',1],['co-li-flor',2],['mo-chi-la',1],['se-má-fo-ro',1],
  ['cho-co-la-te',2],['ca-ba-lli-to',2],['ji-ra-fa',1],['pe-rro',0],['me-sa',0],['can-tar',1],['es-tu-che',1],
  ['e-le-fan-te',2],['ca-ra-me-lo',2],['co-co-dri-lo',2],['sí-la-ba',0],['pro-fe-sor',2],['mer-ca-do',1],['ca-fé',1],
  ['pá-ja-ro',0],['go-ma',0],['ven-ta-na',1],['te-lé-fo-no',1],['a-vión',1],['lá-piz',0],['mú-si-ca',0]
];
const MONO = ['pez','paz','mar','luz','té','gol','dar','voz','cal','rap','sol','pan','flor','tren','mes'];
const palabra = s => s.replace(/-/g,'');
const nombreN = n => n===1?'monosílaba':n===2?'bisílaba':n===3?'trisílaba':'polisílaba';

TEMAS.push({
  id: 'lengua-t2',
  asignatura: 'Lengua',
  titulo: 'Tema 2 · Sílabas y palabras',
  evaluacion: 1,
  emoji: '📖',
  color: '#d6457a',
  examen: 'jueves 3 de diciembre',
  fecha: '2026-12-03',

  contenidosExamen: [
    ['Separar las sílabas de una palabra', 1],
    ['Clasificar palabras: monosílabas, bisílabas, trisílabas y polisílabas', 2],
    ['Identificar la sílaba tónica', 3],
    ['Ortografía: sonido G suave y sonido J', 4],
    ['Vocabulario: palabras colectivas', 5]
  ],

  gen: {
    separar(){ const [s] = P(PAL), w = palabra(s), sil = s.split('-');
      const malas = [];
      if (sil.length>1) malas.push(sil.slice(0,-1).join('-')+sil[sil.length-1].slice(0,1)+'-'+sil[sil.length-1].slice(1));
      const letras = w.split(''); const corte = R(1, letras.length-2); malas.push(letras.slice(0,corte).join('')+'-'+letras.slice(corte).join(''));
      if (sil.length>2) malas.push(sil[0]+sil[1]+'-'+sil.slice(2).join('-')); else malas.push(w.slice(0,1)+'-'+w.slice(1));
      const o=[s]; malas.forEach(m=>{ if(m && !o.includes(m) && !m.startsWith('-') && !m.endsWith('-')) o.push(m); });
      return {t:'quiz', q:`¿Cómo se separa en sílabas la palabra <b>${w}</b>?`, html:true, o, a:0, why:'Da una palmada por cada golpe de voz: '+s.split('-').join(' 👏 ')}; },
    cuantas(){ const [s] = Math.random()<.2 ? [P(MONO)] : P(PAL); const n = s.split('-').length;
      return {t:'num', q:`¿Cuántas sílabas tiene la palabra <b>${palabra(s)}</b>? 👏`, a:n, why: palabra(s)+' → '+s.split('-').join(' - ')+' ('+nombreN(n)+')'}; },
    tipo(){ const [s] = Math.random()<.25 ? [P(MONO)] : P(PAL); const n = Math.min(4, s.split('-').length);
      const o = ['Monosílaba','Bisílaba','Trisílaba','Polisílaba']; const buena = o[n-1];
      return {t:'quiz', q:`La palabra <b>${palabra(s)}</b> es...`, html:true, o:[buena, ...o.filter(x=>x!==buena)], a:0, why:s.split('-').join(' - ')+' → '+(n===4?'4 o más sílabas':n+' sílaba'+(n>1?'s':''))}; },
    tonica(){ const [s, t] = P(PAL), sil = s.split('-'); if (sil.length<2) return this.tonica();
      const o = [sil[t], ...sil.filter((_,i)=>i!==t)];
      return {t:'quiz', q:`¿Cuál es la sílaba tónica de <b>${palabra(s)}</b>?`, html:true, o:[...new Set(o)], a:0, why:'Se pronuncia más fuerte: '+sil.map((x,i)=>i===t?'<b>'+x.toUpperCase()+'</b>':x).join(' - ')}; }
  },

  dias: [
  // ------------------------------------------------ DÍA 1
  { titulo:'Las sílabas', emoji:'👏', pasos:[
    { t:'learn', e:'👏', h:'¿Qué es una sílaba?', x:'Una <b>sílaba</b> es cada <b>golpe de voz</b> con el que decimos una palabra.<br>Truco: di la palabra despacio y da una <b>palmada</b> en cada golpe.<br>ca 👏 mi 👏 se 👏 ta 👏 → <b>ca-mi-se-ta</b> (4 sílabas)' },
    { t:'learn', e:'✂️', h:'Separar en sílabas', x:'Escribimos un <b>guion (-)</b> entre sílaba y sílaba:<br>terraza → <b>te-rra-za</b><br>Madrid → <b>Ma-drid</b><br>⚠️ <b>rr</b>, <b>ll</b> y <b>ch</b> nunca se separan: pe-<b>rro</b>, a-ni-<b>llo</b>, es-tu-<b>che</b>.' },
    { t:'gen', g:'separar' }, { t:'gen', g:'separar' }, { t:'gen', g:'cuantas' }, { t:'gen', g:'cuantas' },
    { t:'quiz', q:'¿Cómo se separa "perro"?', o:['pe-rro','per-ro','perr-o'], a:0, why:'La "rr" nunca se separa.' },
    { t:'quiz', q:'¿Cómo se separa "anillo"?', o:['a-ni-llo','an-il-lo','a-nil-lo'], a:0, why:'La "ll" va siempre junta.' },
    { t:'gen', g:'separar' }, { t:'gen', g:'cuantas' }, { t:'gen', g:'separar' }, { t:'gen', g:'cuantas' }, { t:'gen', g:'separar' },
    { t:'say', q:'¿Qué es una sílaba? Pon un ejemplo separando una palabra.', a:'Es cada golpe de voz con el que pronunciamos una palabra. Ejemplo: me-sa, ca-mi-se-ta.' }
  ]},

  // ------------------------------------------------ DÍA 2
  { titulo:'Mono, bi, tri y polisílabas', emoji:'🔢', pasos:[
    { t:'learn', e:'🔢', h:'Según el número de sílabas', x:'1️⃣ <b>Monosílabas</b>: 1 sílaba → pez, luz, mar<br>2️⃣ <b>Bisílabas</b>: 2 sílabas → go-ma, ár-bol<br>3️⃣ <b>Trisílabas</b>: 3 sílabas → ji-ra-fa, mo-chi-la<br>4️⃣ <b>Polisílabas</b>: 4 o más → co-co-dri-lo, se-má-fo-ro<br>🧠 Truco: <b>mono</b> = 1, <b>bi</b> = 2 (bicicleta: 2 ruedas), <b>tri</b> = 3 (triciclo: 3 ruedas), <b>poli</b> = muchas.' },
    { t:'sort', q:'Clasifica estas palabras según su número de sílabas:', cajas:['1️⃣ Mono','2️⃣ Bi','3️⃣ Tri','4️⃣ Poli'],
      items:[['pez',0],['luz',0],['té',0],['goma',1],['árbol',1],['cantar',1],['jirafa',2],['mochila',2],['profesor',2],['cocodrilo',3],['camiseta',3],['semáforo',3]] },
    { t:'gen', g:'tipo' }, { t:'gen', g:'tipo' }, { t:'gen', g:'tipo' },
    { t:'sort', q:'¡Otra vez! ¿Cuántas sílabas?', cajas:['1️⃣ Mono','2️⃣ Bi','3️⃣ Tri','4️⃣ Poli'],
      items:[['mar',0],['voz',0],['gol',0],['mesa',1],['perro',1],['risa',1],['alumno',2],['estuche',2],['sílaba',2],['chocolate',3],['caramelo',3],['servilleta',3]] },
    { t:'gen', g:'tipo' }, { t:'gen', g:'cuantas' }, { t:'gen', g:'tipo' },
    { t:'quiz', q:'Una palabra con 4 sílabas o más es...', o:['Polisílaba','Trisílaba','Bisílaba'], a:0 },
    { t:'say', q:'Di una palabra monosílaba, una bisílaba, una trisílaba y una polisílaba.', a:'Por ejemplo: sol (mono), ga-to (bi), pe-lo-ta (tri), ma-ri-po-sa (poli).' }
  ]},

  // ------------------------------------------------ DÍA 3
  { titulo:'La sílaba tónica', emoji:'📢', pasos:[
    { t:'learn', e:'📢', h:'La sílaba tónica', x:'La <b>sílaba tónica</b> es la que pronunciamos <b>más fuerte</b>.<br>te-<b>RRA</b>-za · ma-<b>DRID</b> · <b>LÍ</b>-mi-te<br>Las demás se llaman <b>átonas</b>.' },
    { t:'learn', e:'📣', h:'Truco para encontrarla', x:'Di la palabra como si <b>llamaras a alguien que está lejos</b>: "¡te-rraaaaa-za!" 📣<br>La sílaba que alargas es la <b>tónica</b>.<br>⚠️ Si la palabra lleva <b>tilde (´)</b>, la tónica es la que tiene la tilde: <b>LÁ</b>-gri-ma, cham-<b>PÚ</b>.' },
    { t:'gen', g:'tonica' }, { t:'gen', g:'tonica' }, { t:'gen', g:'tonica' }, { t:'gen', g:'tonica' },
    { t:'quiz', q:'¿Cuál es la sílaba tónica de "lágrima"?', o:['lá','gri','ma'], a:0, why:'¡La tilde te lo chiva! LÁ-gri-ma.' },
    { t:'quiz', q:'¿Cuál es la sílaba tónica de "ascensor"?', o:['sor','as','cen'], a:0, why:'as-cen-SOR' },
    { t:'gen', g:'tonica' }, { t:'gen', g:'tonica' }, { t:'gen', g:'tonica' }, { t:'gen', g:'tonica' },
    { t:'tf', q:'La sílaba tónica es la que se pronuncia más flojito.', a:false, why:'¡Al revés! Es la que suena MÁS FUERTE.' },
    { t:'say', q:'¿Qué es la sílaba tónica? Dime cuál es en "primavera".', a:'Es la sílaba que se pronuncia con más fuerza. En pri-ma-VE-ra es "ve".' }
  ]},

  // ------------------------------------------------ DÍA 4
  { titulo:'Sonido G suave y sonido J', emoji:'🐧', pasos:[
    { t:'learn', e:'🐱', h:'El sonido G suave', x:'Con <b>a, o, u</b> se escribe solo <b>g</b>: <b>ga</b>to, <b>go</b>rro, <b>gu</b>sano.<br>Con <b>e, i</b> hay que poner una <b>u</b> en medio: <b>gue</b>, <b>gui</b>.<br>Ejemplos: ho<b>gue</b>ra, <b>gui</b>tarra, Mi<b>gue</b>l. ¡Esa <b>u NO suena</b>! 🤫' },
    { t:'learn', e:'🐧', h:'La diéresis: güe, güi', x:'Si queremos que la <b>u SÍ suene</b> delante de e, i, le ponemos <b>dos puntitos (¨)</b>: la <b>diéresis</b>.<br>ci<b>güe</b>ña · pin<b>güi</b>no · anti<b>güe</b>dad · ver<b>güe</b>nza · bilin<b>güe</b><br>🧠 Los dos puntitos son como dos ojos que dicen: "¡pronuncia la U!" 👀' },
    { t:'learn', e:'🦒', h:'El sonido J', x:'El sonido fuerte de la <b>J</b> se escribe:<br>✅ Siempre con <b>j</b>: <b>ja</b>món, <b>jo</b>ya, <b>ju</b>gar.<br>⚠️ Con <b>e, i</b> puede ser <b>j</b> o <b>g</b>: <b>ji</b>rafa, <b>je</b>fe... pero <b>gi</b>rasol, <b>ge</b>nte, má<b>gi</b>co.<br>¡Esas hay que aprenderlas leyendo mucho! 📚' },
    { t:'quiz', q:'Completa: ___itarra 🎸', o:['gu','g','gü'], a:0, why:'gui-tarra: la u no suena → gu.' },
    { t:'quiz', q:'Completa: pin___ino 🐧', o:['gü','gu','g'], a:0, why:'¡La u suena! pin-GÜI-no → lleva diéresis.' },
    { t:'quiz', q:'Completa: ci___eña', o:['güe','gue','ge'], a:0, why:'Se oye la u: ci-güe-ña.' },
    { t:'quiz', q:'Completa: ho___era 🔥', o:['gu','gü','j'], a:0, why:'ho-gue-ra: la u no suena.' },
    { t:'quiz', q:'Completa: ___usano 🐛', o:['g','gu','j'], a:0, why:'Con "u" basta la g: gusano.' },
    { t:'sort', q:'¿Suena la U o no suena?', cajas:['🤫 gue / gui (no suena)','👀 güe / güi (suena)'],
      items:[['hoguera',0],['guitarra',0],['Miguel',0],['juguete',0],['guisante',0],['cigüeña',1],['pingüino',1],['vergüenza',1],['bilingüe',1],['antigüedad',1]] },
    { t:'quiz', q:'Completa: ___irafa 🦒', o:['j','g','gu'], a:0 },
    { t:'quiz', q:'Completa: ___irasol 🌻', o:['g','j','gu'], a:0, why:'Girasol se escribe con g (suena como j).' },
    { t:'quiz', q:'Completa: ___amón', o:['j','g','gu'], a:0, why:'Con a, o, u el sonido fuerte siempre es J: ja, jo, ju.' },
    { t:'txt', q:'✍️ Escucha y escribe la palabra:', dicta:'guitarra', a:'guitarra' },
    { t:'txt', q:'✍️ Escucha y escribe la palabra:', dicta:'pingüino', a:'pingüino', why:'¡No olvides la diéresis ü! (En el teclado: tecla ¨ y luego u.)' },
    { t:'txt', q:'✍️ Escucha y escribe la palabra:', dicta:'hoguera', a:'hoguera' },
    { t:'txt', q:'✍️ Escucha y escribe la palabra:', dicta:'jirafa', a:'jirafa' },
    { t:'say', q:'¿Cuándo se pone diéresis (los dos puntitos) en la u?', a:'Cuando la u se pronuncia en las sílabas güe y güi, como en cigüeña o pingüino.' }
  ]},

  // ------------------------------------------------ DÍA 5
  { titulo:'Palabras colectivas', emoji:'🐝', repasoFinal:12, pasos:[
    { t:'learn', e:'🐝', h:'Palabras colectivas', x:'Son palabras que, <b>en singular</b>, nombran a un <b>grupo</b> de personas, animales o cosas.<br>🐝 Muchas abejas → un <b>enjambre</b><br>⚽ Muchos futbolistas → un <b>equipo</b><br>🐑 Muchas ovejas → un <b>rebaño</b>' },
    { t:'learn', e:'📋', h:'Las que tienes que saber', x:'abeja → <b>enjambre</b> · músico → <b>orquesta</b><br>perro → <b>jauría</b> · plato → <b>vajilla</b><br>pájaro → <b>bandada</b> · amigo → <b>pandilla</b><br>oveja → <b>rebaño</b> · flor → <b>ramo</b><br>león → <b>manada</b> · barco → <b>flota</b><br>pez → <b>banco</b> · árbol → <b>bosque</b>' },
    { t:'match', q:'Une cada palabra con su colectivo:', pares:[['abeja','enjambre'],['músico','orquesta'],['perro','jauría'],['plato','vajilla'],['pájaro','bandada'],['amigo','pandilla']] },
    { t:'match', q:'¡Y ahora estas!', pares:[['oveja','rebaño'],['flor','ramo'],['león','manada'],['barco','flota'],['pez','banco'],['futbolista','equipo']] },
    { t:'quiz', q:'Un grupo de abejas se llama...', o:['Enjambre','Rebaño','Bandada'], a:0 },
    { t:'quiz', q:'¿Cuál de estas es una palabra colectiva?', o:['Orquesta','Músico','Guitarra'], a:0, why:'Orquesta = un grupo de músicos.' },
    { t:'quiz', q:'Muchos barcos juntos forman una...', o:['Flota','Manada','Jauría'], a:0 },
    { t:'quiz', q:'Un conjunto de platos, vasos y tazas es la...', o:['Vajilla','Pandilla','Bandada'], a:0 },
    { t:'quiz', q:'Muchos peces juntos forman un...', o:['Banco','Ramo','Equipo'], a:0 },
    { t:'say', q:'¿Qué es una palabra colectiva? Pon dos ejemplos.', a:'Es una palabra que en singular nombra a un grupo. Ejemplos: enjambre (abejas), rebaño (ovejas).' }
  ]}
  ]
});
})();
