// =============================================================
//  INGLÉS · UNIT 2 · BODY PARTS · 3º de Primaria
//  Mini-test todos los lunes: 8 palabras + 2 frases dictadas
// =============================================================
(function(){
const P = a => a[Math.floor(Math.random()*a.length)];
const mezcla = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };

// [inglés, español, emoji]
const W1 = [['face','cara','🙂'],['nose','nariz','👃'],['hair','pelo','💇'],['ears','orejas','👂'],['eyes','ojos','👀'],['mouth','boca','👄'],['tooth','diente','🦷'],['teeth','dientes','😁']];
const W2 = [['cheeks','mejillas','😊'],['tongue','lengua','👅'],['arm','brazo','💪'],['hand','mano','✋'],['finger','dedo','☝️'],['leg','pierna','🦵'],['foot','pie','🦶'],['feet','pies','👣']];
const W3 = [['head','cabeza','🙆'],['neck','cuello','🦒'],['shoulders','hombros','🤷'],['back','espalda','🔙'],['chest','pecho','🦍'],['hips','caderas','💃'],['knees','rodillas','🏃'],['toes','dedos del pie','🦶']];
const ADJ = [['tall','alto','🌲'],['short','bajo','🧒'],['big','grande','🐘'],['small','pequeño','🐭'],['happy','contento','😄'],['angry','enfadado','😠'],['fat','gordo','🐷'],['thin','delgado','🥢'],['long','largo','📏'],['blond','rubio','👱']];
const COL = [['red','rojo','#e53935'],['blue','azul','#1e88e5'],['yellow','amarillo','#fdd835'],['green','verde','#43a047'],['orange','naranja','#fb8c00'],['purple','morado','#8e24aa'],['pink','rosa','#f48fb1'],['black','negro','#212121'],['white','blanco','#ffffff'],['brown','marrón','#6d4c41'],['grey','gris','#9e9e9e']];
const NUM = [['one',1],['two',2],['three',3],['four',4],['five',5],['six',6],['seven',7],['eight',8],['nine',9],['ten',10]];
const TH = [['Thanksgiving','Acción de Gracias','🦃'],['England','Inglaterra','🏰'],['pilgrims','peregrinos','🧳'],['Mayflower','el barco Mayflower','⛵'],['hungry','hambriento','🍽️'],['Indians','indios (nativos americanos)','🏕️'],['share','compartir','🤝'],['celebrate','celebrar','🎉'],['together','juntos','👨‍👩‍👧‍👦'],['thank you','gracias','🙏']];
const cuadro = c => `<span class="cuadro" style="background:${c}"></span>`;

function oye(lista){ const w = P(lista); const otros = mezcla(lista.filter(x=>x!==w)).slice(0,3);
  return {t:'quiz', q:'🎧 Escucha y toca el dibujo correcto:', en:w[0], o:[w[2], ...otros.map(x=>x[2])], a:0, why:`<b>${w[0]}</b> = ${w[1]}`}; }
function traduce(lista){ const w = P(lista); const otros = mezcla(lista.filter(x=>x!==w)).slice(0,3);
  return {t:'quiz', q:`¿Cómo se dice <b>${w[1]}</b> en inglés? ${w[2]||''}`, html:true, o:[w[0], ...otros.map(x=>x[0])], a:0}; }
function escribe(lista){ const w = P(lista); return {t:'txt', q:`✍️ Escucha y escribe en inglés: ${w[2]||''} (${w[1]})`, en:w[0], a:w[0]}; }

const SUJ = [['She','has'],['He','has'],['It','has'],['I','have'],['You','have']];
const DESC = ['long brown hair','short blond hair','blue eyes','green eyes','brown eyes','a small nose','a big mouth','black hair','four arms','five green eyes','one white tooth','two big ears'];
const FRASES = ['She has got blue eyes','He has got short brown hair','It has got four arms','I have got green eyes','She has got long blond hair','It hasn\'t got a nose','He is happy','She isn\'t angry','It is big','He is tall'];

TEMAS.push({
  id: 'ingles-t2',
  asignatura: 'Inglés',
  titulo: 'Unit 2 · Body parts',
  evaluacion: 1,
  emoji: '💂',
  color: '#3f51b5',
  examen: 'Mini-test cada lunes · lunes 30: Thanksgiving',
  fecha: '2026-11-30',
  libre: true,      // cada día es una semana: se pueden abrir en cualquier orden
  diaActual: 4,     // semana que toca ahora

  contenidosExamen: [
    ['Semana 1: face, nose, hair, ears, eyes, mouth, tooth, teeth', 1],
    ['Semana 2: cheeks, tongue, arm, hand, finger, leg, foot, feet', 2],
    ['Colours, numbers y "have got / has got"', 3],
    ['Semana 3: adjectives + verb to be', 4],
    ['Semana 4 (lunes 30): Thanksgiving', 5]
  ],

  gen: {
    oye1(){ return oye(W1); }, oye2(){ return oye(W2); }, oye3(){ return oye(W3); }, oyeAdj(){ return oye(ADJ); }, oyeTh(){ return oye(TH); },
    tr1(){ return traduce(W1); }, tr2(){ return traduce(W2); }, trAdj(){ return traduce(ADJ); }, trTh(){ return traduce(TH); },
    es1(){ return escribe(W1); }, es2(){ return escribe(W2); }, esAdj(){ return escribe(ADJ); }, esTh(){ return escribe(TH); },
    dictTh(){ const f = P(['We celebrate Thanksgiving together.','The pilgrims are hungry.','We share the food.','Thank you for the food.','The Mayflower is big.','We will celebrate at school.','The Indians share food with the pilgrims.']);
      return {t:'txt', q:'✍️ Dictado: escucha la frase y escríbela.', en:f, a:[f], why:'Fíjate en las mayúsculas y en los espacios.'}; },
    color(){ const c = P(COL); const otros = mezcla(COL.filter(x=>x!==c)).slice(0,3);
      return Math.random()<.5 ? {t:'quiz', q:'🎧 Escucha y toca el color:', en:c[0], o:[cuadro(c[2]), ...otros.map(x=>cuadro(x[2]))], html:true, a:0, why:`<b>${c[0]}</b> = ${c[1]}`}
        : {t:'quiz', q:`¿Qué color es este? ${cuadro(c[2])}`, html:true, o:[c[0], ...otros.map(x=>x[0])], a:0}; },
    numero(){ const n = P(NUM); return Math.random()<.5 ? {t:'num', q:'🎧 Escucha el número y escríbelo con cifras:', en:n[0], a:n[1]}
        : {t:'txt', q:`✍️ Escribe en inglés el número <b>${n[1]}</b>:`, a:n[0]}; },
    hasHave(){ const [s, v] = P(SUJ), d = P(DESC); return {t:'quiz', q:`Completa: <b>${s} ___ got ${d}.</b>`, html:true, o:[v, v==='has'?'have':'has', 'is'], a:0,
      why:'I / You / We / They → <b>have got</b>. He / She / It → <b>has got</b>.'}; },
    isHas(){ const a = P(ADJ.filter(x=>!['long','blond'].includes(x[0]))), s = P(['She','He','It']);
      return {t:'quiz', q:`Completa: <b>${s} ___ ${a[0]}.</b> ${a[2]}`, html:true, o:['is','has got','are'], a:0, why:'Para decir cómo es alguien (alto, contento...) usamos <b>is</b> (verbo to be).'}; },
    dictado(){ const f = P(FRASES); return {t:'txt', q:'✍️ Dictado: escucha la frase y escríbela.', en:f, a:[f, f.replace("hasn't","has not")], why:'Fíjate en las mayúsculas y los espacios.'}; }
  },

  dias: [
  // ------------------------------------------------ DÍA 1
  { titulo:'Semana 1 · The face', emoji:'🙂', pasos:[
    { t:'learn', e:'🙂', h:'Parts of the face', x:'🙂 <b>face</b> = cara · 👃 <b>nose</b> = nariz<br>💇 <b>hair</b> = pelo · 👂 <b>ears</b> = orejas<br>👀 <b>eyes</b> = ojos · 👄 <b>mouth</b> = boca<br>🦷 <b>tooth</b> = diente · 😁 <b>teeth</b> = dientes', en:'face. nose. hair. ears. eyes. mouth. tooth. teeth.' },
    { t:'learn', e:'🦷', h:'¡Ojo! tooth y teeth', x:'Un diente → <b>tooth</b> 🦷<br>Muchos dientes → <b>teeth</b> 😁<br>(¡No se dice "tooths"!)', en:'one tooth. many teeth.' },
    { t:'gen', g:'oye1' }, { t:'gen', g:'oye1' }, { t:'gen', g:'oye1' },
    { t:'match', q:'Une cada palabra con su significado:', pares:W1.slice(0,6).map(w=>[w[0], w[1]]) },
    { t:'gen', g:'tr1' }, { t:'gen', g:'tr1' }, { t:'gen', g:'oye1' },
    { t:'gen', g:'es1' }, { t:'gen', g:'es1' }, { t:'gen', g:'es1' }, { t:'gen', g:'es1' },
    { t:'gen', g:'color' }, { t:'gen', g:'color' },
    { t:'say', q:'Señala tu cara y di en inglés 5 partes.', a:'face, nose, hair, ears, eyes, mouth, teeth...' }
  ]},

  // ------------------------------------------------ DÍA 2
  { titulo:'Semana 2 · Body parts', emoji:'🦶', pasos:[
    { t:'learn', e:'✋', h:'Body parts (week 2)', x:'😊 <b>cheeks</b> = mejillas · 👅 <b>tongue</b> = lengua<br>💪 <b>arm</b> = brazo · ✋ <b>hand</b> = mano<br>☝️ <b>finger</b> = dedo · 🦵 <b>leg</b> = pierna<br>🦶 <b>foot</b> = pie · 👣 <b>feet</b> = pies', en:'cheeks. tongue. arm. hand. finger. leg. foot. feet.' },
    { t:'learn', e:'🐧', h:'From head to toe', x:'<b>head</b> = cabeza · <b>neck</b> = cuello · <b>shoulders</b> = hombros<br><b>back</b> = espalda · <b>chest</b> = pecho · <b>hips</b> = caderas<br><b>knees</b> = rodillas · <b>toes</b> = dedos del pie<br>"I am a penguin and I can turn my <b>head</b>. Can you do it? I can do it!" 🐧', en:'head. neck. shoulders. back. chest. hips. knees. toes. I am a penguin and I can turn my head. Can you do it? I can do it!' },
    { t:'learn', e:'🔟', h:'Numbers 1-10', x:'1 one · 2 two · 3 three · 4 four · 5 five<br>6 six · 7 seven · 8 eight · 9 nine · 10 ten', en:'one, two, three, four, five, six, seven, eight, nine, ten' },
    { t:'gen', g:'oye2' }, { t:'gen', g:'oye2' }, { t:'gen', g:'oye2' },
    { t:'match', q:'Une cada palabra con su significado:', pares:W2.slice(0,6).map(w=>[w[0], w[1]]) },
    { t:'quiz', q:'Un pie es "foot". ¿Y dos pies?', o:['feet','foots','foot'], a:0, why:'Como tooth → teeth, foot → <b>feet</b>.' },
    { t:'gen', g:'tr2' }, { t:'gen', g:'oye3' }, { t:'gen', g:'oye3' },
    { t:'gen', g:'es2' }, { t:'gen', g:'es2' }, { t:'gen', g:'es2' },
    { t:'gen', g:'numero' }, { t:'gen', g:'numero' }, { t:'gen', g:'numero' }
  ]},

  // ------------------------------------------------ DÍA 3
  { titulo:'Colours y have got', emoji:'👾', pasos:[
    { t:'learn', e:'🎨', h:'Colours', x:'red 🔴 rojo · blue 🔵 azul · yellow amarillo · green verde<br>orange naranja · purple morado · pink rosa<br>black negro · white blanco · brown marrón · grey gris', en:'red, blue, yellow, green, orange, purple, pink, black, white, brown, grey' },
    { t:'learn', e:'✋', h:'Have got = tener', x:'<b>I have got</b> · <b>You have got</b> · We / They have got<br><b>She has got</b> · <b>He has got</b> · <b>It has got</b> 👈 ¡con has!<br>Ejemplo: <b>She has got blue eyes.</b> = Ella tiene ojos azules.', en:'I have got. You have got. She has got. He has got. It has got. She has got blue eyes.' },
    { t:'learn', e:'🚫', h:'Hasn\'t got y preguntas', x:'Negativa: <b>It hasn\'t got a nose.</b> = No tiene nariz.<br>Pregunta: <b>Has she got long hair?</b><br>Respuestas: <b>Yes, she has.</b> / <b>No, she hasn\'t.</b>', en:'It hasn\'t got a nose. Has she got long hair? Yes, she has. No, she hasn\'t.' },
    { t:'learn', e:'👾', h:'Orden: número + color + parte', x:'En inglés el <b>color va antes</b> de la cosa:<br>five <b>green eyes</b> = cinco ojos verdes<br>long <b>brown hair</b> = pelo largo marrón<br>"It has got <b>four orange ears</b>."', en:'It has got five green eyes. It has got four orange ears.' },
    { t:'gen', g:'hasHave' }, { t:'gen', g:'hasHave' }, { t:'gen', g:'hasHave' },
    { t:'order', q:'Ordena la frase:', items:['She','has','got','blue','eyes.'] },
    { t:'order', q:'Ordena la frase del monstruo 👾:', items:['It','has','got','five','green','eyes.'] },
    { t:'quiz', q:'¿Cómo se dice "Él tiene el pelo corto y rubio"?', o:['He has got short blond hair.','He have got short blond hair.','He has got hair short blond.'], a:0 },
    { t:'quiz', q:'"Has she got green eyes?" — Sí. ¿Qué contestas?', o:['Yes, she has.','Yes, she is.','Yes, she have.'], a:0 },
    { t:'gen', g:'color' }, { t:'gen', g:'color' },
    { t:'gen', g:'dictado' }, { t:'gen', g:'dictado' },
    { t:'say', q:'Describe tu cara en inglés: "I have got ... hair. I have got ... eyes."', a:'Por ejemplo: I have got short brown hair. I have got green eyes. I have got a small nose.' }
  ]},

  // ------------------------------------------------ DÍA 4
  { titulo:'Semana 3 · Adjectives', emoji:'😄', pasos:[
    { t:'learn', e:'🐘', h:'Adjectives', x:'🌲 <b>tall</b> = alto · 🧒 <b>short</b> = bajo<br>🐘 <b>big</b> = grande · 🐭 <b>small</b> = pequeño<br>😄 <b>happy</b> = contento · 😠 <b>angry</b> = enfadado<br>🐷 <b>fat</b> = gordo · 🥢 <b>thin</b> = delgado', en:'tall. short. big. small. happy. angry. fat. thin.' },
    { t:'learn', e:'✅', h:'Verb to be (ser / estar)', x:'<b>I am</b> · <b>You are</b> · <b>He is</b> · <b>She is</b> · <b>It is</b> · We are · They are<br>Negativa: I\'m not · You aren\'t · <b>He isn\'t</b> · <b>She isn\'t</b> · <b>It isn\'t</b><br>Ejemplo: <b>The elephant is big. It isn\'t small.</b>', en:'He is. She is. It is. He isn\'t. She isn\'t. It isn\'t. The elephant is big. It isn\'t small.' },
    { t:'learn', e:'❓', h:'Preguntas con to be', x:'<b>Is he happy?</b> → Yes, he is. / No, he isn\'t.<br><b>Is it big?</b> → Yes, it is. / No, it isn\'t.', en:'Is he happy? Yes, he is. No, he isn\'t.' },
    { t:'gen', g:'oyeAdj' }, { t:'gen', g:'oyeAdj' }, { t:'gen', g:'trAdj' },
    { t:'match', q:'Une los contrarios:', pares:[['tall','short'],['big','small'],['happy','angry'],['fat','thin']] },
    { t:'gen', g:'isHas' }, { t:'gen', g:'isHas' }, { t:'gen', g:'isHas' },
    { t:'quiz', q:'¿Cuál es la negativa de "She is happy"?', o:['She isn\'t happy.','She hasn\'t happy.','She not happy.'], a:0 },
    { t:'quiz', q:'¿Qué diferencia hay?', o:['"is" = es/está · "has got" = tiene','Significan lo mismo','"is" = tiene · "has got" = es'], a:0 },
    { t:'gen', g:'esAdj' }, { t:'gen', g:'esAdj' }, { t:'gen', g:'esAdj' },
    { t:'gen', g:'dictado' },
    { t:'say', q:'Di en inglés: "El elefante es grande. No es pequeño."', a:'The elephant is big. It isn\'t small.' }
  ]},

  // ------------------------------------------------ DÍA 5
  { titulo:'Semana 4 · Thanksgiving', emoji:'🦃', pasos:[
    { t:'learn', e:'🦃', h:'Thanksgiving', x:'<b>Thanksgiving</b> = Día de Acción de Gracias 🦃<br>Los <b>pilgrims</b> (peregrinos) salieron de <b>England</b> (Inglaterra) en el barco <b>Mayflower</b> ⛵.<br>Llegaron a América y tenían mucha hambre: estaban <b>hungry</b> 🍽️.<br>Los <b>Indians</b> les ayudaron, y juntos (<b>together</b>) <b>celebrate</b> (celebran) y <b>share</b> (comparten) la comida. <b>Thank you!</b> 🙏', en:'Thanksgiving. England. pilgrims. Mayflower. hungry. Indians. share. celebrate. together. thank you.' },
    { t:'gen', g:'oyeTh' }, { t:'gen', g:'oyeTh' }, { t:'gen', g:'oyeTh' },
    { t:'match', q:'Une cada palabra con su significado:', pares:[['share','compartir'],['celebrate','celebrar'],['together','juntos'],['hungry','hambriento'],['thank you','gracias']] },
    { t:'gen', g:'trTh' }, { t:'gen', g:'trTh' },
    { t:'quiz', q:'¿Cómo se llamaba el barco de los pilgrims?', o:['Mayflower','Titanic','England'], a:0 },
    { t:'learn', e:'✍️', h:'Spelling: ¡a escribirlas bien!', x:'Fíjate en las letras difíciles:<br><b>Tha<u>nks</u>gi<u>v</u>ing</b> · <b>E<u>ng</u>land</b> (con mayúscula) · <b>pil<u>g</u>rims</b><br><b>Ma<u>y</u>flo<u>w</u>er</b> · <b>hun<u>g</u>ry</b> · <b>Ind<u>ia</u>ns</b> (con mayúscula)<br><b>sha<u>re</u></b> · <b>cele<u>b</u>rate</b> · <b>to<u>g</u>e<u>th</u>er</b> · <b>tha<u>nk</u> you</b> (dos palabras)', en:'Thanksgiving. England. pilgrims. Mayflower. hungry. Indians. share. celebrate. together. thank you.' },
    { t:'txt', q:'✍️ Escucha y escribe en inglés: 🦃 Acción de Gracias', en:'Thanksgiving', a:'Thanksgiving' },
    { t:'txt', q:'✍️ Escucha y escribe en inglés: 🏰 Inglaterra', en:'England', a:'England' },
    { t:'txt', q:'✍️ Escucha y escribe en inglés: 🧳 peregrinos', en:'pilgrims', a:'pilgrims' },
    { t:'txt', q:'✍️ Escucha y escribe en inglés: ⛵ el barco', en:'Mayflower', a:'Mayflower' },
    { t:'txt', q:'✍️ Escucha y escribe en inglés: 🍽️ hambriento', en:'hungry', a:'hungry' },
    { t:'txt', q:'✍️ Escucha y escribe en inglés: 🏕️ indios', en:'Indians', a:'Indians' },
    { t:'txt', q:'✍️ Escucha y escribe en inglés: 🤝 compartir', en:'share', a:'share' },
    { t:'txt', q:'✍️ Escucha y escribe en inglés: 🎉 celebrar', en:'celebrate', a:'celebrate' },
    { t:'txt', q:'✍️ Escucha y escribe en inglés: 👨‍👩‍👧‍👦 juntos', en:'together', a:'together' },
    { t:'txt', q:'✍️ Escucha y escribe en inglés: 🙏 gracias', en:'thank you', a:'thank you' },
    { t:'learn', e:'🎯', h:'¡Simulacro de mini-test!', x:'Como el lunes: <b>8 palabras</b> y <b>2 frases</b> dictadas.<br>Escucha bien y escribe despacio. ¡Tú puedes! 💪' },
    { t:'gen', g:'esTh' }, { t:'gen', g:'esTh' }, { t:'gen', g:'esTh' }, { t:'gen', g:'esTh' }, { t:'gen', g:'esTh' }, { t:'gen', g:'esTh' }, { t:'gen', g:'esTh' }, { t:'gen', g:'esTh' },
    { t:'gen', g:'dictTh' }, { t:'gen', g:'dictTh' },
    { t:'say', q:'Cuenta en inglés qué es Thanksgiving con 3 palabras que sepas.', a:'Por ejemplo: The pilgrims were hungry. The Indians share food. We celebrate together. Thank you!' }
  ]}
  ]
});
})();
