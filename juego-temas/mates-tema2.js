// =============================================================
//  MATEMÁTICAS · TEMA 2 · 3º de Primaria
//  Problemas (3 dic) · Cálculo (9 dic) · Numeración, medida y geometría (10 dic)
//  Las preguntas 'gen' se inventan cada vez con números nuevos.
// =============================================================
(function(){
const R = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const P = a => a[Math.floor(Math.random()*a.length)];
const mezcla = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
// opciones: la buena primero (índice 0) + distractores distintos
const opciones = (buena, malas) => { const o=[buena]; malas.forEach(m=>{ if(!o.includes(m) && o.length<4) o.push(m); }); return o; };

// ---------- números en letra ----------
const U = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
const DEC = ['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
const CEN = ['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
function letras99(n){ if (n<30) return U[n]; const d=Math.floor(n/10), u=n%10; return DEC[d] + (u ? ' y '+U[u] : ''); }
function letras999(n){ if (n===100) return 'cien'; const c=Math.floor(n/100), r=n%100; return [c?CEN[c]:'', r?letras99(r):''].filter(Boolean).join(' '); }
function letras(n){ if (n===0) return 'cero'; const m=Math.floor(n/1000), r=n%1000; return [m? (m===1?'mil':letras999(m)+' mil') : '', r?letras999(r):''].filter(Boolean).join(' '); }

// ---------- dibujos ----------
function reloj(h, m){
  const ah = ((h%12) + m/60) * 30, am = m*6;
  const num = [...Array(12)].map((_,i)=>{ const a=(i+1)*30*Math.PI/180; return `<text x="${100+72*Math.sin(a)}" y="${100-72*Math.cos(a)+7}" text-anchor="middle" font-size="20" font-weight="700" fill="#1d3346">${i+1}</text>`; }).join('');
  const marcas = [...Array(60)].map((_,i)=>{ const a=i*6*Math.PI/180, r1=i%5?86:82; return `<line x1="${100+r1*Math.sin(a)}" y1="${100-r1*Math.cos(a)}" x2="${100+90*Math.sin(a)}" y2="${100-90*Math.cos(a)}" stroke="#1d3346" stroke-width="${i%5?1:3}"/>`; }).join('');
  return `<svg viewBox="0 0 200 200" width="200" height="200"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#2f8fd8" stroke-width="8"/>${marcas}${num}
    <line x1="100" y1="100" x2="${100+45*Math.sin(ah*Math.PI/180)}" y2="${100-45*Math.cos(ah*Math.PI/180)}" stroke="#1d3346" stroke-width="8" stroke-linecap="round"/>
    <line x1="100" y1="100" x2="${100+70*Math.sin(am*Math.PI/180)}" y2="${100-70*Math.cos(am*Math.PI/180)}" stroke="#e5534b" stroke-width="5" stroke-linecap="round"/>
    <circle cx="100" cy="100" r="7" fill="#1d3346"/></svg>`;
}
const digital = (h, m) => `<div style="display:inline-block;background:#1d3346;color:#7ef0a0;font-family:'Courier New',monospace;font-size:3rem;font-weight:700;padding:8px 22px;border-radius:16px;letter-spacing:4px">${h}:${String(m).padStart(2,'0')}</div>`;
const HN = ['','la una','las dos','las tres','las cuatro','las cinco','las seis','las siete','las ocho','las nueve','las diez','las once','las doce'];
const may = s => s[0].toUpperCase()+s.slice(1);
function horaTexto(h, m){
  const sig = h%12+1;
  if (m===0) return may(HN[h])+' en punto';
  if (m===15) return may(HN[h])+' y cuarto';
  if (m===30) return may(HN[h])+' y media';
  return may(HN[sig])+' menos cuarto';
}
// ángulos: vértice en (40,150), lado base horizontal
const rad = g => g*Math.PI/180;
function rayo(g, l=150, x=40, y=150, col='#1d3346'){ return `<line x1="${x}" y1="${y}" x2="${x+l*Math.cos(rad(g))}" y2="${y-l*Math.sin(rad(g))}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`; }
function arco(g1, g2, r=36, col='#e5534b', x=40, y=150){
  const p1=[x+r*Math.cos(rad(g1)), y-r*Math.sin(rad(g1))], p2=[x+r*Math.cos(rad(g2)), y-r*Math.sin(rad(g2))];
  return `<path d="M${p1} A${r},${r} 0 ${g2-g1>180?1:0} 0 ${p2}" fill="none" stroke="${col}" stroke-width="4"/>`;
}
function angulo(tipo){
  const g = tipo==='recto' ? 90 : tipo==='agudo' ? R(25,65) : R(115,155);
  const marca = tipo==='recto' ? `<path d="M64,150 L64,126 L40,126" fill="none" stroke="#e5534b" stroke-width="4"/>` : arco(0, g);
  return `<svg viewBox="0 0 230 170" width="230" height="170">${rayo(0)}${rayo(g, 120)}${marca}<circle cx="40" cy="150" r="5" fill="#1d3346"/></svg>`;
}
function rectas(tipo){
  if (tipo==='paralelas'){ const s=R(-20,20); return `<svg viewBox="0 0 230 160" width="230" height="160"><line x1="20" y1="${50+s}" x2="210" y2="${50-s}" stroke="#2f8fd8" stroke-width="5"/><line x1="20" y1="${110+s}" x2="210" y2="${110-s}" stroke="#e5534b" stroke-width="5"/></svg>`; }
  const a=R(20,60); return `<svg viewBox="0 0 230 160" width="230" height="160"><line x1="20" y1="${80+a}" x2="210" y2="${80-a}" stroke="#2f8fd8" stroke-width="5"/><line x1="20" y1="${80-a/2}" x2="210" y2="${80+a/2}" stroke="#e5534b" stroke-width="5"/><circle cx="115" cy="80" r="5" fill="#1d3346"/></svg>`;
}
function relacion(tipo){
  if (tipo==='consecutivos'){ const a=R(35,60), b=a+R(35,60); return `<svg viewBox="0 0 230 170" width="230" height="170">${rayo(0)}${rayo(a,130)}${rayo(b,120)}${arco(0,a,34,'#e5534b')}${arco(a,b,46,'#2fb36d')}<circle cx="40" cy="150" r="5" fill="#1d3346"/></svg>`; }
  if (tipo==='adyacentes'){ const a=R(50,130); return `<svg viewBox="0 0 230 170" width="230" height="170"><line x1="10" y1="150" x2="220" y2="150" stroke="#1d3346" stroke-width="5"/>${rayo(a,120,115,150)}${arco(0,a,30,'#e5534b',115,150)}${arco(a,180,38,'#2fb36d',115,150)}<circle cx="115" cy="150" r="5" fill="#1d3346"/></svg>`; }
  const a=R(25,40); // opuestos por el vértice
  const L=(g)=>`<line x1="${115-110*Math.cos(rad(g))}" y1="${85+110*Math.sin(rad(g))}" x2="${115+110*Math.cos(rad(g))}" y2="${85-110*Math.sin(rad(g))}" stroke="#1d3346" stroke-width="5"/>`;
  return `<svg viewBox="0 0 230 170" width="230" height="170">${L(a)}${L(-a)}${arco(-a,a,30,'#e5534b',115,85)}${arco(180-a,180+a,30,'#e5534b',115,85)}<circle cx="115" cy="85" r="5" fill="#1d3346"/></svg>`;
}
const cuenta = (a, op, b) => { const w = Math.max(String(a).length, String(b).length)+2; const pad = s => String(s).padStart(w,' '); return `<div class="cuenta">${pad(a)}<br>${op}${pad(b).slice(1)}<div class="ln"></div></div>`; };

// ---------- problemas ----------
const PROBLEMAS = [
  () => { const a=R(120,480), b=R(110,450); return {q:`En el colegio hay ${a} niños y ${b} niñas. ¿Cuántos alumnos hay en total?`, a:a+b, op:'Suma'}; },
  () => { const a=R(150,600), b=R(40,a-30); return {q:`Lucas tenía ${a} cromos y ha regalado ${b} a sus amigos. ¿Cuántos cromos le quedan?`, a:a-b, op:'Resta'}; },
  () => { const a=R(300,900), b=R(100,a-50); return {q:`En julio una heladería vendió ${a} helados y en junio vendió ${b}. ¿Cuántos helados más vendió en julio?`, a:a-b, op:'Resta'}; },
  () => { const n=R(2,9), m=R(2,5); return {q:`Hay ${n} cajas y en cada caja hay ${m} lápices. ¿Cuántos lápices hay en total?`, a:n*m, op:'Multiplicación'}; },
  () => { const n=R(2,9); return {q:`En una granja hay ${n} vacas. ¿Cuántas patas tienen entre todas?`, a:n*4, op:'Multiplicación'}; },
  () => { const a=R(150,500), b=R(50,300); return {q:`Un libro tiene ${a+b} páginas. Pablo ya ha leído ${a}. ¿Cuántas páginas le faltan por leer?`, a:b, op:'Resta'}; },
  () => { const a=R(20,60), b=R(10,40), c=R(5,a+b-5); return {q:`En un autobús van ${a} personas. En una parada suben ${b} y bajan ${c}. ¿Cuántas personas hay ahora en el autobús?`, a:a+b-c, op:'Suma y resta'}; },
  () => { const a=R(20,80), b=R(10,50), c=R(5,a+b-5); return {q:`Ana tiene ${a} euros. Su abuela le regala ${b} euros y se gasta ${c} euros en un libro. ¿Cuánto dinero le queda?`, a:a+b-c, op:'Suma y resta'}; },
  () => { const n=R(2,5), m=R(3,9); return {q:`Cada semana Sara lee ${n} cuentos. ¿Cuántos cuentos leerá en ${m} semanas?`, a:n*m, op:'Multiplicación'}; },
  () => { const a=R(1200,4800), b=R(300,1100); return {q:`Un camión lleva ${a} kilos de fruta. Descarga ${b} kilos en una tienda. ¿Cuántos kilos le quedan?`, a:a-b, op:'Resta'}; },
  () => { const a=R(1100,3500), b=R(400,2500); return {q:`Un estadio tenía ${a} personas y llegan ${b} más. ¿Cuántas personas hay ahora?`, a:a+b, op:'Suma'}; },
  () => { const n=R(3,9); return {q:`Una araña tiene 8 patas y un insecto 6. ¿Cuántas patas tienen ${n} insectos?`, a:n*6, op:'Multiplicación', nota:'(6 × '+n+')'}; }
];
const OPS = ['Suma','Resta','Multiplicación','Suma y resta'];

TEMAS.push({
  id: 'mates-t2',
  asignatura: 'Matemáticas',
  titulo: 'Tema 2 · Números y cálculo',
  evaluacion: 1,
  emoji: '🧮',
  color: '#e8742a',
  examen: 'Problemas 3 dic · Cálculo 9 dic · Números y geometría 10 dic',
  fecha: '2026-12-03',
  fechas: ['2026-12-03','2026-12-09','2026-12-10'],

  contenidosExamen: [
    ['Problemas como los de clase (3 dic)', 1],
    ['Restas con llevada (9 dic)', 2],
    ['Operaciones combinadas de sumas y restas (9 dic)', 2],
    ['Tablas de multiplicar hasta el 5 (9 dic)', 3],
    ['Números de 4 cifras: descomponer, leer, escribir, comparar (10 dic)', 4],
    ['Anterior y posterior, pares e impares, aproximar (10 dic)', 4],
    ['Las horas: en punto, y cuarto, y media, menos cuarto (10 dic)', 5],
    ['Rectas paralelas y secantes; ángulos (10 dic)', 5]
  ],

  gen: {
    problema(){ const p = P(PROBLEMAS)(); return {t:'num', q:'🧩 '+p.q, a:p.a, why:'Operación: '+p.op.toLowerCase()+'.'}; },
    queOp(){ const p = P(PROBLEMAS)(); return {t:'quiz', q:'¿Qué operación hay que hacer? 🤔<br><span style="font-weight:400">'+p.q+'</span>', o:[p.op, ...OPS.filter(x=>x!==p.op)], a:0, html:true,
      why: p.op==='Suma'?'"En total", "juntos", "llegan más" → SUMA.':p.op==='Resta'?'"Quedan", "faltan", "cuántos más" → RESTA.':p.op==='Multiplicación'?'"Cada", "grupos iguales", "veces" → MULTIPLICACIÓN.':'Primero se suma lo que llega y luego se resta lo que se va.'}; },
    resta(){ let a=R(1200,9800), b=R(300,a-100); return {t:'num', q:'Resuelve la resta (¡cuidado con las llevadas!):', fig:cuenta(a,'−',b), a:a-b}; },
    restaPeq(){ let a=R(200,980); if (a%10===9) a-=5; const ub=R(a%10+1,9); let b=R(1,Math.floor(a/10)-1)*10+ub; return {t:'num', q:'Resuelve la resta:', fig:cuenta(a,'−',b), a:a-b}; },
    suma(){ const a=R(1200,6800), b=R(300,2900); return {t:'num', q:'Resuelve la suma:', fig:cuenta(a,'+',b), a:a+b}; },
    combinada(){ const n=R(3,4); let v=R(10,30), txt=String(v);
      for(let i=1;i<n;i++){ const suma = v<8 || Math.random()<.5; const x = suma ? R(2,20) : R(1, Math.min(v,20)); v = suma? v+x : v-x; txt += (suma?' + ':' − ')+x; }
      return {t:'num', q:'Calcula de izquierda a derecha:', fig:`<div class="grande-txt">${txt} = ?</div>`, a:v}; },
    parentesis(){ const a=R(19,40), b=R(2,9), c=R(1,9), forma=R(0,2); let txt, v;
      if (forma===0){ txt=`${a} − (${b} + ${c})`; v=a-(b+c); }
      else if (forma===1){ txt=`${a} + (${b+c} − ${c})`; v=a+b; }
      else { const d=R(1,9); txt=`${a} − (${b} + ${c}) + ${d}`; v=a-(b+c)+d; }
      return {t:'num', q:'Primero lo que está dentro del paréntesis:', fig:`<div class="grande-txt">${txt} = ?</div>`, a:v}; },
    tabla(){ const a=R(1,5), b=R(1,10); return Math.random()<.5 ? {t:'num', q:'Tabla del '+a+':', fig:`<div class="grande-txt">${a} × ${b} = ?</div>`, a:a*b} : {t:'num', q:'Tabla del '+a+':', fig:`<div class="grande-txt">${b} × ${a} = ?</div>`, a:a*b}; },
    tablaHueco(){ const a=R(2,5), b=R(2,10); return {t:'num', q:'¿Qué número falta?', fig:`<div class="grande-txt">${a} × ? = ${a*b}</div>`, a:b}; },
    descomponer(){ const n=R(1000,9999), d=String(n).split('').map(Number);
      if (Math.random()<.5){ const f = x => `${x[0]} UM + ${x[1]} C + ${x[2]} D + ${x[3]} U`; const malas=[f([d[0],d[2],d[1],d[3]]), f([d[3],d[1],d[2],d[0]]), f([d[0],d[1],d[3],d[2]])];
        return {t:'quiz', q:`¿Cómo se descompone el número ${n}?`, o:opciones(f(d), malas), a:0, why:'UM = unidades de millar, C = centenas, D = decenas, U = unidades.'}; }
      return {t:'num', q:'¿Qué número es?', fig:`<div class="grande-txt">${d[0]*1000} + ${d[1]*100} + ${d[2]*10} + ${d[3]}</div>`, a:n}; },
    leer(){ const n=R(1000,9999), m1=n+R(1,9)*100>9999?n-R(1,9)*100:n+R(1,9)*100, m2=n%10===9?n-1:n+1, m3=Number(String(n).split('').reverse().join(''))||n+10;
      return {t:'quiz', q:`¿Cómo se lee el número ${n}?`, o:opciones(letras(n), [letras(m1), letras(m2), letras(m3>999&&m3<10000?m3:n+1000>9999?n-1000:n+1000)]), a:0}; },
    escribir(){ const n=R(1000,9999); return {t:'num', q:'Escribe con cifras:', fig:`<div class="grande-txt" style="font-size:1.4rem">${letras(n)}</div>`, a:n}; },
    comparar(){ const a=R(1000,9999); let b = P([a+R(1,9), a-R(1,9)*10, a+R(1,9)*100, Number(String(a).slice(0,2)+String(a)[3]+String(a)[2]), a]); if (b<1000||b>9999) b=a+1;
      const s = a>b?'>':a<b?'<':'='; return {t:'quiz', q:`¿Qué signo va en el hueco?<br><span class="grande-txt" style="display:inline-block;margin-top:8px">${a} ⬜ ${b}</span>`, html:true, o:[s, ...['>','<','='].filter(x=>x!==s)], a:0, why:'> mayor que · < menor que · La boca del cocodrilo se come al número más grande 🐊'}; },
    mayor(){ const base=R(1000,9000); const ns=mezcla([base, base+R(1,9)*10, base+R(1,9)*100, base-R(1,9)].filter(x=>x>=1000)); const max=Math.max(...ns);
      return {t:'quiz', q:'¿Cuál es el número MAYOR?', o:[String(max), ...ns.filter(x=>x!==max).map(String)], a:0}; },
    anterior(){ const n = P([R(1001,9999), R(1,9)*1000, R(1,9)*1000+R(1,9)*100, R(1000,9900)-(R(1000,9900)%10)]); return {t:'num', q:`¿Qué número va justo ANTES de ${n}?`, a:n-1, why:'El anterior es uno menos (−1).'}; },
    posterior(){ const n = P([R(1000,9998), R(1,8)*1000+999, R(1000,9000)+99, R(1000,9900)+9]); return {t:'num', q:`¿Qué número va justo DESPUÉS de ${n}?`, a:n+1, why:'El posterior es uno más (+1).'}; },
    par(){ const n=R(1000,9999); return {t:'quiz', q:`El número ${n}, ¿es par o impar?`, o: n%2===0?['Par','Impar']:['Impar','Par'], a:0, why:'Mira la última cifra: si acaba en 0, 2, 4, 6 u 8 es PAR.'}; },
    aproximar(){ const n=R(1000,9999), tipo=P(['decenas','centenas','millares']), f={decenas:10,centenas:100,millares:1000}[tipo];
      return {t:'num', q:`Aproxima ${n} a las ${tipo}:`, a:Math.round(n/f)*f, why:'Mira la cifra de la derecha: si es 5 o más, se redondea hacia arriba.'}; },
    cifra(){ const n=R(1000,9999), d=String(n), pos=P([['unidades de millar',0],['centenas',1],['decenas',2],['unidades',3]]);
      return {t:'num', q:`En el número ${n}, ¿qué cifra está en las ${pos[0]}?`, a:Number(d[pos[1]])}; },
    hora(){ const h=R(1,12), m=P([0,15,30,45]); const buena=horaTexto(h,m);
      const malas=[0,15,30,45].filter(x=>x!==m).map(x=>horaTexto(h,x)).concat([horaTexto(h%12+1,m)]);
      return {t:'quiz', q:'¿Qué hora marca el reloj?', fig:reloj(h,m), o:opciones(buena, mezcla(malas)), a:0, why:'La aguja corta marca la hora y la larga (roja) los minutos.'}; },
    horaDigital(){ const h=R(1,12), m=P([0,15,30,45]); const buena=horaTexto(h,m);
      return {t:'quiz', q:'¿Qué hora es?', fig:digital(h,m), o:opciones(buena, mezcla([0,15,30,45].filter(x=>x!==m).map(x=>horaTexto(h,x)))), a:0, why:':00 en punto · :15 y cuarto · :30 y media · :45 menos cuarto (de la hora siguiente).'}; },
    aDigital(){ const h=R(1,12), m=P([0,15,30,45]); const f=(H,M)=>H+':'+String(M).padStart(2,'0');
      return {t:'quiz', q:`¿Cómo se ve "${horaTexto(h,m).toLowerCase()}" en un reloj digital?`, o:opciones(f(h,m), mezcla([f(h,(m+15)%60), f(h,(m+30)%60), f(h%12+1,m)])), a:0}; },
    angulo(){ const tipo=P(['recto','agudo','obtuso']); return {t:'quiz', q:'¿Qué tipo de ángulo es?', fig:angulo(tipo), o:[tipo[0].toUpperCase()+tipo.slice(1), ...['Recto','Agudo','Obtuso'].filter(x=>x.toLowerCase()!==tipo)], a:0,
      why:'Recto: como una esquina (90°). Agudo: más pequeño, cerradito. Obtuso: más grande, abierto.'}; },
    rectas(){ const tipo=P(['paralelas','secantes']); return {t:'quiz', q:'¿Cómo son estas rectas?', fig:rectas(tipo), o: tipo==='paralelas'?['Paralelas','Secantes']:['Secantes','Paralelas'], a:0,
      why:'Paralelas: nunca se cortan (como las vías del tren). Secantes: se cortan en un punto.'}; },
    relacion(){ const tipo=P(['consecutivos','adyacentes','opuestos por el vértice']); const o=['Consecutivos','Adyacentes','Opuestos por el vértice'];
      return {t:'quiz', q:'¿Qué relación tienen los dos ángulos marcados?', fig:relacion(tipo), o:[o.find(x=>x.toLowerCase()===tipo), ...o.filter(x=>x.toLowerCase()!==tipo)], a:0,
      why:'Consecutivos: comparten un lado y el vértice. Adyacentes: consecutivos que juntos forman una línea recta (suman 180°).'}; }
  },

  dias: [
  // ------------------------------------------------ DÍA 1 · PROBLEMAS (examen 3 dic)
  { titulo:'Problemas', emoji:'🧩', pasos:[
    { t:'learn', e:'🧩', h:'¿Cómo se resuelve un problema?', x:'1️⃣ <b>Lee</b> el problema despacio (¡dos veces!).<br>2️⃣ Busca los <b>datos</b> (los números).<br>3️⃣ ¿Qué te <b>pregunta</b>?<br>4️⃣ Piensa la <b>operación</b> y hazla.<br>5️⃣ Escribe la <b>solución</b> con palabras: "Le quedan 25 cromos".' },
    { t:'learn', e:'🔑', h:'Palabras pista', x:'➕ <b>SUMA</b>: en total, juntos, entre todos, llegan, le dan, gana...<br>➖ <b>RESTA</b>: quedan, faltan, pierde, regala, gasta, ¿cuántos más?, ¿cuántos menos?<br>✖️ <b>MULTIPLICACIÓN</b>: cada, cada uno, grupos iguales, veces, el doble...' },
    { t:'learn', e:'🚌', h:'Problemas de dos pasos', x:'"En un autobús van 30 personas. Suben 12 y bajan 8."<br>1️⃣ Primero <b>suma</b> los que suben: 30 + 12 = 42<br>2️⃣ Luego <b>resta</b> los que bajan: 42 − 8 = 34<br>✅ Solución: hay <b>34 personas</b>.' },
    { t:'gen', g:'queOp' }, { t:'gen', g:'queOp' }, { t:'gen', g:'queOp' },
    { t:'gen', g:'problema' }, { t:'gen', g:'problema' }, { t:'gen', g:'problema' }, { t:'gen', g:'problema' },
    { t:'quiz', q:'Si en un problema pone "¿cuántos le QUEDAN?", ¿qué operación suele ser?', o:['Resta','Suma','Multiplicación'], a:0 },
    { t:'quiz', q:'Si pone "hay 4 bolsas y en CADA bolsa hay 5 caramelos", ¿qué operación es?', o:['Multiplicación','Resta','Suma'], a:0 },
    { t:'gen', g:'problema' }, { t:'gen', g:'problema' }, { t:'gen', g:'queOp' }, { t:'gen', g:'problema' },
    { t:'say', q:'Explica los pasos para resolver un problema.', a:'Leer bien, buscar los datos, ver qué pregunta, hacer la operación y escribir la solución con palabras.' }
  ]},

  // ------------------------------------------------ DÍA 2 · RESTAS Y COMBINADAS (9 dic)
  { titulo:'Restas con llevada y combinadas', emoji:'➖', pasos:[
    { t:'learn', e:'➖', h:'Restas con llevada', x:'Empieza siempre por las <b>unidades</b> (la derecha).<br>Si el número de arriba es <b>más pequeño</b> que el de abajo, <b>no se puede</b>: le ponemos un 1 delante (le sumamos 10) y <b>nos llevamos una</b>, que se suma a la cifra de abajo de la siguiente columna.', fig:cuenta(452,'−',178) },
    { t:'learn', e:'🔍', h:'Ejemplo: 452 − 178', x:'U: 2 − 8 no se puede → 12 − 8 = <b>4</b>, me llevo 1.<br>D: 7 + 1 = 8 → 5 − 8 no se puede → 15 − 8 = <b>7</b>, me llevo 1.<br>C: 1 + 1 = 2 → 4 − 2 = <b>2</b>.<br>✅ Resultado: <b>274</b>. ¡Comprueba sumando 274 + 178 = 452!' },
    { t:'learn', e:'🔢', h:'Operaciones combinadas', x:'Si solo hay sumas y restas, se hacen <b>en orden, de izquierda a derecha</b>.<br>19 + 15 − 28 → 34 − 28 = <b>6</b><br>Si hay <b>paréntesis ( )</b>, ¡lo de dentro va <b>primero</b>!<br>14 − (9 + 2) − 3 → 14 − 11 − 3 = <b>0</b>' },
    { t:'gen', g:'restaPeq' }, { t:'gen', g:'restaPeq' }, { t:'gen', g:'resta' }, { t:'gen', g:'resta' },
    { t:'gen', g:'combinada' }, { t:'gen', g:'combinada' }, { t:'gen', g:'parentesis' }, { t:'gen', g:'parentesis' },
    { t:'quiz', q:'En 20 − (5 + 3), ¿qué se hace primero?', o:['5 + 3','20 − 5','Da igual'], a:0, why:'¡Lo de dentro del paréntesis siempre primero!' },
    { t:'gen', g:'resta' }, { t:'gen', g:'combinada' }, { t:'gen', g:'parentesis' }, { t:'gen', g:'suma' }, { t:'gen', g:'resta' }
  ]},

  // ------------------------------------------------ DÍA 3 · TABLAS (9 dic)
  { titulo:'Tablas del 1 al 5', emoji:'✖️', pasos:[
    { t:'learn', e:'✖️', h:'Multiplicar es sumar veces', x:'3 × 4 es sumar <b>4 veces el 3</b>: 3 + 3 + 3 + 3 = <b>12</b>.<br>🔄 El orden no importa: 3 × 4 = 4 × 3.' },
    { t:'learn', e:'🧠', h:'Trucos de las tablas', x:'1️⃣ Tabla del <b>1</b>: el mismo número.<br>2️⃣ Tabla del <b>2</b>: es el doble.<br>5️⃣ Tabla del <b>5</b>: acaban siempre en <b>0 o 5</b>.<br>4️⃣ Tabla del <b>4</b>: el doble del doble.<br>3️⃣ Tabla del <b>3</b>: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30.' },
    { t:'gen', g:'tabla' }, { t:'gen', g:'tabla' }, { t:'gen', g:'tabla' }, { t:'gen', g:'tabla' }, { t:'gen', g:'tabla' },
    { t:'gen', g:'tablaHueco' }, { t:'gen', g:'tablaHueco' },
    { t:'order', q:'Ordena la tabla del 4:', items:['4','8','12','16','20','24','28','32','36','40'] },
    { t:'gen', g:'tabla' }, { t:'gen', g:'tabla' }, { t:'gen', g:'tabla' }, { t:'gen', g:'tablaHueco' }, { t:'gen', g:'tabla' }, { t:'gen', g:'tabla' },
    { t:'gen', g:'problema' }
  ]},

  // ------------------------------------------------ DÍA 4 · NÚMEROS DE 4 CIFRAS (10 dic)
  { titulo:'Números de 4 cifras', emoji:'🔢', pasos:[
    { t:'learn', e:'🔢', h:'Las cifras de un número', x:'En <b>3452</b>:<br><b>3</b> → unidades de millar (UM) = 3000<br><b>4</b> → centenas (C) = 400<br><b>5</b> → decenas (D) = 50<br><b>2</b> → unidades (U) = 2<br>Descomponer: 3 UM + 4 C + 5 D + 2 U = 3000 + 400 + 50 + 2' },
    { t:'learn', e:'📝', h:'Leer y escribir', x:'3452 se lee: <b>tres mil cuatrocientos cincuenta y dos</b>.<br>⚠️ 100 = <b>cien</b>, pero 105 = <b>ciento</b> cinco.<br>⚠️ 500 = <b>quinientos</b>, 700 = <b>setecientos</b>, 900 = <b>novecientos</b>.' },
    { t:'learn', e:'🐊', h:'Comparar, anterior y posterior', x:'Para comparar, mira primero las <b>UM</b>; si son iguales, las <b>C</b>, luego las <b>D</b>...<br>🐊 &gt; mayor que · &lt; menor que (la boca se come al mayor).<br>⬅️ <b>Anterior</b>: uno menos (2999 ← 3000).<br>➡️ <b>Posterior</b>: uno más (3000 → 3001).' },
    { t:'learn', e:'🎯', h:'Pares, impares y aproximar', x:'<b>Pares</b>: acaban en 0, 2, 4, 6, 8. <b>Impares</b>: en 1, 3, 5, 7, 9.<br><b>Aproximar</b>: miro la cifra de la derecha de la que redondeo. Si es <b>0-4 → bajo</b>; si es <b>5-9 → subo</b>.<br>3452 a las decenas → <b>3450</b> · a las centenas → <b>3500</b> · a los millares → <b>3000</b>' },
    { t:'gen', g:'descomponer' }, { t:'gen', g:'descomponer' }, { t:'gen', g:'cifra' }, { t:'gen', g:'leer' }, { t:'gen', g:'escribir' },
    { t:'gen', g:'comparar' }, { t:'gen', g:'mayor' }, { t:'gen', g:'anterior' }, { t:'gen', g:'posterior' },
    { t:'gen', g:'par' }, { t:'gen', g:'par' }, { t:'gen', g:'aproximar' }, { t:'gen', g:'aproximar' }, { t:'gen', g:'aproximar' },
    { t:'gen', g:'leer' }, { t:'gen', g:'escribir' }, { t:'gen', g:'comparar' }, { t:'gen', g:'anterior' }
  ]},

  // ------------------------------------------------ DÍA 5 · HORAS Y GEOMETRÍA (10 dic)
  { titulo:'Las horas y la geometría', emoji:'⏰', repasoFinal:12, pasos:[
    { t:'learn', e:'⏰', h:'Leer el reloj', x:'🕐 La aguja <b>corta</b> marca la <b>hora</b>. La aguja <b>larga</b> marca los <b>minutos</b>.<br>Larga en el 12 → <b>en punto</b> · en el 3 → <b>y cuarto</b> · en el 6 → <b>y media</b> · en el 9 → <b>menos cuarto</b> (¡de la hora siguiente!).', fig:reloj(3,15) },
    { t:'learn', e:'📟', h:'Reloj digital', x:'<b>4:00</b> → las cuatro en punto<br><b>4:15</b> → las cuatro y cuarto<br><b>4:30</b> → las cuatro y media<br><b>4:45</b> → las cinco menos cuarto ⚠️' },
    { t:'gen', g:'hora' }, { t:'gen', g:'hora' }, { t:'gen', g:'horaDigital' }, { t:'gen', g:'aDigital' }, { t:'gen', g:'hora' },
    { t:'learn', e:'📏', h:'Rectas paralelas y secantes', x:'<b>Paralelas</b>: nunca se cortan, aunque las alargues (como las vías del tren 🛤️).<br><b>Secantes</b>: se cortan en un punto.', fig:rectas('paralelas')+rectas('secantes') },
    { t:'learn', e:'📐', h:'Tipos de ángulos', x:'<b>Recto</b>: como la esquina de un folio (90°).<br><b>Agudo</b>: más pequeño que el recto.<br><b>Obtuso</b>: más grande que el recto.', fig:angulo('agudo')+angulo('recto')+angulo('obtuso') },
    { t:'learn', e:'🔺', h:'Ángulos consecutivos y adyacentes', x:'<b>Consecutivos</b>: dos ángulos que tienen <b>un lado y el vértice en común</b>.<br><b>Adyacentes</b>: dos ángulos consecutivos que <b>suman 180°</b> (sus lados de fuera forman una línea recta).<br>(En clase también visteis los <b>opuestos por el vértice</b>: cuando dos rectas se cruzan.)', fig:relacion('consecutivos')+relacion('adyacentes') },
    { t:'gen', g:'rectas' }, { t:'gen', g:'angulo' }, { t:'gen', g:'angulo' }, { t:'gen', g:'angulo' }, { t:'gen', g:'relacion' }, { t:'gen', g:'relacion' },
    { t:'tf', q:'Dos rectas paralelas se cortan en un punto.', a:false, why:'¡Las paralelas NUNCA se cortan! Las que se cortan son las secantes.' },
    { t:'tf', q:'Los ángulos adyacentes suman 180°.', a:true },
    { t:'gen', g:'hora' }, { t:'gen', g:'relacion' }, { t:'gen', g:'angulo' }
  ]}
  ]
});
})();
