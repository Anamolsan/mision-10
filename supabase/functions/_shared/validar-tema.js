// =============================================================
//  MISIÓN 10 · REVISOR DE TEMAS
//  Comprueba y limpia un tema creado automáticamente antes de que
//  llegue al juego. Se usa en el servidor (al crearlo) y en el juego
//  (al cargarlo), como doble cerrojo.
//  · Solo deja tipos de pregunta conocidos y campos conocidos.
//  · Corta textos demasiado largos.
//  · Quita cualquier código HTML salvo <b>, <i>, <u> y <br>.
//  · Descarta preguntas mal formadas (en vez de romper el juego).
// =============================================================
(function (g) {
  'use strict';
  const LIM = { corto: 90, frase: 260, largo: 700, opcion: 140 };

  // texto sin nada de HTML (para opciones, respuestas, títulos...)
  function plano(s, max) {
    if (s === null || s === undefined) return '';
    return String(s).replace(/[<>`]/g, '').replace(/"/g, '”').replace(/\s+/g, ' ').trim().slice(0, max || LIM.frase);
  }
  // texto con negrita, cursiva, subrayado y saltos de línea como mucho
  function html(s, max) {
    if (s === null || s === undefined) return '';
    let t = String(s).slice(0, max || LIM.largo)
      .replace(/&(?!(amp|lt|gt|quot|nbsp);)/g, '&amp;')
      .replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/`/g, '');
    t = t.replace(/&lt;br\s*\/?&gt;/gi, '<br>').replace(/&lt;(\/?)(b|i|u)&gt;/gi, '<$1$2>');
    for (const tag of ['b', 'i', 'u']) { // cierra las etiquetas que se hayan quedado abiertas
      const abre = (t.match(new RegExp('<' + tag + '>', 'g')) || []).length, cierra = (t.match(new RegExp('</' + tag + '>', 'g')) || []).length;
      for (let k = cierra; k < abre; k++) t += '</' + tag + '>';
    }
    return t.trim();
  }
  const emoji = s => plano(s, 8) || '📚';
  const lista = (a, min, max, fn) => Array.isArray(a) ? a.map(fn).filter(x => x !== null && x !== '' && x !== undefined).slice(0, max) : [];
  const unicos = arr => arr.filter((x, i) => arr.findIndex(y => String(y).toLowerCase() === String(x).toLowerCase()) === i);

  // cada tipo de paso: devuelve el paso limpio o null si no vale
  const PASOS = {
    learn(p) { const x = html(p.x, LIM.largo); return x ? { t: 'learn', e: emoji(p.e), h: plano(p.h, LIM.corto), x } : null; },
    quiz(p) {
      const q = plano(p.q), o = unicos(lista(p.o, 2, 5, x => plano(x, LIM.opcion))), a = Number(p.a);
      if (!q || o.length < 2 || !Number.isInteger(a) || a < 0 || a >= o.length || o.length !== lista(p.o, 2, 5, x => plano(x, LIM.opcion)).length) return null;
      return con_why({ t: 'quiz', q, o, a }, p);
    },
    tf(p) { const q = plano(p.q); return q && typeof p.a === 'boolean' ? con_why({ t: 'tf', q, a: p.a }, p) : null; },
    match(p) {
      const q = plano(p.q), pares = lista(p.pares, 2, 6, x => Array.isArray(x) && plano(x[0], LIM.opcion) && plano(x[1], LIM.opcion) ? [plano(x[0], LIM.opcion), plano(x[1], LIM.opcion)] : null);
      if (!q || pares.length < 2 || unicos(pares.map(x => x[0])).length !== pares.length || unicos(pares.map(x => x[1])).length !== pares.length) return null;
      return con_dif({ t: 'match', q, pares }, p);
    },
    order(p) { const q = plano(p.q), items = unicos(lista(p.items, 2, 8, x => plano(x, LIM.opcion))); return q && items.length >= 2 ? con_dif({ t: 'order', q, items }, p) : null; },
    sort(p) {
      const q = plano(p.q), cajas = unicos(lista(p.cajas, 2, 5, x => plano(x, 40)));
      const items = lista(p.items, 2, 14, x => Array.isArray(x) && plano(x[0], LIM.opcion) && Number.isInteger(Number(x[1])) && Number(x[1]) >= 0 && Number(x[1]) < cajas.length ? [plano(x[0], LIM.opcion), Number(x[1])] : null);
      if (!q || cajas.length < 2 || items.length < 2) return null;
      return con_why({ t: 'sort', q, cajas, items }, p);
    },
    say(p) { const q = plano(p.q), a = plano(p.a, 400); return q && a ? { t: 'say', q, a } : null; },
    num(p) { const q = plano(p.q), a = Number(p.a); return q && Number.isFinite(a) && Math.abs(a) < 1e9 ? con_why({ t: 'num', q, a }, p) : null; },
    txt(p) {
      const q = plano(p.q), a = Array.isArray(p.a) ? lista(p.a, 1, 4, x => plano(x, LIM.opcion)) : plano(p.a, LIM.opcion);
      if (!q || !a || (Array.isArray(a) && !a.length)) return null;
      const r = { t: 'txt', q, a };
      if (p.dicta) r.dicta = plano(p.dicta, LIM.opcion);
      if (p.en) r.en = plano(p.en, LIM.opcion);
      return con_why(r, p);
    }
  };
  function con_why(r, p) { const w = html(p.why, LIM.frase); if (w) r.why = w; return con_dif(r, p); }
  function con_dif(r, p) { if ([1, 2, 3].includes(Number(p.dif))) r.dif = Number(p.dif); return r; }

  function parte(d, avisos, n) {
    const pasos = [];
    (Array.isArray(d && d.pasos) ? d.pasos : []).slice(0, 45).forEach((p, i) => {
      const fn = p && PASOS[p.t];
      const r = fn ? fn(p) : null;
      if (r) pasos.push(r); else avisos.push('Parte ' + n + ', paso ' + (i + 1) + ': descartado (' + (p && p.t || 'sin tipo') + ')');
    });
    return { titulo: plano(d && d.titulo, LIM.corto) || ('Parte ' + n), emoji: emoji(d && d.emoji), pasos };
  }

  // tema completo → {ok, tema, avisos}
  function limpia(c) {
    const avisos = [];
    if (!c || typeof c !== 'object') return { ok: false, tema: null, avisos: ['No es un tema'] };
    const dias = (Array.isArray(c.dias) ? c.dias : []).slice(0, 10).map((d, i) => parte(d, avisos, i + 1))
      .filter((d, i) => { const ok = d.pasos.length >= 4 && d.pasos.some(p => p.t === 'learn') && d.pasos.some(p => p.t !== 'learn'); if (!ok) avisos.push('Parte ' + (i + 1) + ': demasiado incompleta, quitada'); return ok; });
    const fecha = /^\d{4}-\d{2}-\d{2}$/.test(String(c.fecha || '')) ? String(c.fecha) : null;
    const tema = {
      asignatura: plano(c.asignatura, 40) || 'Repaso',
      titulo: plano(c.titulo, LIM.corto) || 'Tema nuevo',
      emoji: emoji(c.emoji),
      color: /^#[0-9a-f]{6}$/i.test(String(c.color || '')) ? c.color : '#2f8fd8',
      evaluacion: [1, 2, 3].includes(Number(c.evaluacion)) ? Number(c.evaluacion) : 1,
      examen: plano(c.examen, 120),
      contenidosExamen: lista(c.contenidosExamen, 0, 25, x => Array.isArray(x) && plano(x[0], 150) ? [plano(x[0], 150), Math.min(Math.max(1, Number(x[1]) || 1), Math.max(1, dias.length))] : null),
      dias
    };
    if (fecha) tema.fecha = fecha;
    const curso = plano(c.curso, 30); if (curso) tema.curso = curso;
    return { ok: dias.length >= 1, tema, avisos };
  }

  g.ValidarTema = { limpia, plano, html };
})(typeof globalThis !== 'undefined' ? globalThis : window);
