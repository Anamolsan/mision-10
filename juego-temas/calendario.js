// =============================================================
//  CALENDARIO DE EXÁMENES (3º de Primaria)
//  tema: el id del tema del juego que sirve para estudiarlo
//  partes: (opcional) qué partes del tema entran en ese examen, empezando en 0
// =============================================================
// Evaluación que se está estudiando ahora. Las anteriores quedan como "repaso".
window.EVALUACION_ACTUAL = 1;

window.CALENDARIO = [
  { fecha:'2026-12-03', asig:'Lengua', emoji:'📖', tema:'lengua-t2',
    prepara:['Separar las sílabas de una palabra','Encontrar la sílaba tónica','Monosílabas, bisílabas, trisílabas y polisílabas','Sonido G suave (ga, go, gu, gue, gui, güe, güi) y sonido J','Palabras colectivas'] },
  { fecha:'2026-12-03', asig:'Mates · Problemas', emoji:'🧮', tema:'mates-t2', partes:[0],
    prepara:['Problemas como los hechos en clase (sumas, restas y multiplicaciones)','Leer bien el problema, escribir la operación y la solución'] },
  { fecha:'2026-12-04', asig:'Sociales', emoji:'💧', tema:'sociales-t2', nota:'3ºA el viernes 4 · 3ºB el jueves 3',
    prepara:['Dónde hay agua en la Tierra y usos del agua salada y dulce','Río, afluente, cauce, caudal y curso','Partes del curso de un río','Cómo contaminamos el agua y cómo cuidarla','Lago, iceberg, ríos subterráneos y acuíferos','Ríos de España en el mapa y algún río de Aragón'] },
  { fecha:'2026-12-09', asig:'Mates · Cálculo', emoji:'➗', tema:'mates-t2', partes:[1,2],
    prepara:['Restas con llevada','Operaciones combinadas de sumas y restas (con y sin paréntesis)','Tablas de multiplicar hasta el 5'] },
  { fecha:'2026-12-09', asig:'Inglés · Big Test', emoji:'🏆', tema:'ingles-t2', dia:5, partes:[0,1,2,3,4,5], nota:'Entra todo el tema',
    prepara:['Body parts de las 3 semanas, colours y numbers 1-10',"have got / has got / hasn't got y preguntas (Has she got...? Yes, she has.)","Verb to be: is / isn't y preguntas (Is he happy? No, he isn't.)",'Adjectives y descripciones de personas y monstruos','From head to toe (I am a giraffe and I bend my neck)','Thanksgiving','Dictado de palabras y frases'] },
  { fecha:'2026-12-10', asig:'Naturales', emoji:'🐞', tema:'naturales-t2',
    prepara:['Las funciones vitales de los animales','Vertebrados e invertebrados','Los 6 grupos de invertebrados','Los moluscos: características y grupos','Los insectos: características y grupos'] },
  { fecha:'2026-12-10', asig:'Mates · Números, medida y geometría', emoji:'📐', tema:'mates-t2', partes:[3,4],
    prepara:['Números de 4 cifras: descomponer, leer, escribir, comparar, anterior y posterior','Pares e impares','Aproximar a decenas, centenas y millares','Las horas: en punto, y cuarto, y media, menos cuarto (reloj de agujas y digital)','Rectas paralelas y secantes','Ángulos rectos, agudos y obtusos; consecutivos y adyacentes'] },
  { fecha:'2026-11-30', asig:'Inglés · Mini-test Thanksgiving', emoji:'💂', tema:'ingles-t2', dia:4, nota:'8 palabras + 2 frases dictadas',
    prepara:['Thanksgiving, England, pilgrims, Mayflower, hungry','Indians, share, celebrate, together, thank you','Escribirlas bien (spelling) mirando el dibujo','2 frases que dicta la profe'] }
];
