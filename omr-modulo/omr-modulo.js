/* Palermo OMR · módulo de pruebas 0.5.0-20261211-1833a7a1. Se carga desde index.html con el cargador (omr-cargador). Todo en el dispositivo. */
(function () {
'use strict';
var VERSION = '0.5.0-20261211-1833a7a1';
/* Palermo OMR · reproductor EXPERIMENTAL (independiente de Sonoro y del reproductor habitual).
   Consume palermo.sonoro-events.v1 (ver sonoro_adapter.py). No toca ningún estado de la app.
   Reproducir NO valida la interpretación musical: la compara una persona con la partitura. */
const SCHEMA = 'palermo.sonoro-events.v1';

function validar(doc) {
  const p = [];
  if (!doc || doc.schema !== SCHEMA) return ['esquema inesperado'];
  if (!doc.playable) return ['no reproducible: ' + ((doc.blocked_reasons || []).join('; ') || 'sin motivo')];
  const ids = new Set();
  for (const n of doc.notas || []) {
    if (ids.has(n.id)) p.push('id repetido ' + n.id); ids.add(n.id);
    if (!Number.isInteger(n.midi) || n.midi < 21 || n.midi > 108) p.push(n.id + ': midi fuera de 21..108');
    if (![n.seg, n.durSeg].every(x => typeof x === 'number' && Number.isFinite(x))) { p.push(n.id + ': tiempos no numéricos'); continue; }
    if (n.seg < 0 || n.durSeg <= 0) p.push(n.id + ': seg<0 o durSeg<=0');
    if (!['S', 'A', 'T', 'B'].includes(n.satb)) p.push(n.id + ': satb inválido');
    if (n.tambien !== undefined && !(Array.isArray(n.tambien) && n.tambien.every(v => ['S', 'A', 'T', 'B'].includes(v)))) p.push(n.id + ': tambien inválido');
  }
  if (!(doc.notas || []).length) p.push('sin notas');
  return p;
}

const frecuencia = midi => 440 * Math.pow(2, (midi - 69) / 12);

/* Sintetizador mínimo (seno + envolvente). Es sustituible: `nota(ctx, dest, midi, t, dur, vol)`. */
function notaSimple(ctx, dest, midi, t, dur, vol) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'triangle'; o.frequency.value = frecuencia(midi);
  vol = vol * 0.3;   // nivel por nota bajo: con varias voces a la vez la suma no debe saturar
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.02);
  g.gain.setValueAtTime(vol, Math.max(t + 0.02, t + dur - 0.05)); g.gain.linearRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.02);
  return o;
}

/* Instrumentos sintetizados (seno/sierra + envolvente + filtros), PORTADOS del Estudio Sonoro de la app (`sonNota`, index.html) para que el módulo suene igual.
   Copia propia del proyecto; no se modifica Sonoro. Piano: parciales con decaimiento según la altura. Voz «aah»: sierra + 3 formantes + vibrato.
   Órgano, trompeta, violín y violonchelo: ver cada rama. Devuelve la lista de nodos para poder detenerlos. */
const INSTRUMENTOS = { piano: 'Piano', organo: 'Órgano', trompeta: 'Trompeta', violin: 'Violín', chelo: 'Violonchelo', voz: 'Voz «aah»' };
function crearNotaSonoro(instr = 'piano') {
  return function notaSonoro(ctx, dest, midi, t, dur, vol) {
    const nodos = [], f = frecuencia(midi), g = ctx.createGain(); g.connect(dest); const fin = t + Math.max(0.12, dur);
    if (instr === 'voz') {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.3; lg.gain.value = f * 0.007; lfo.connect(lg); lg.connect(o.frequency);
      const mezcla = ctx.createGain(); mezcla.gain.value = 1;
      [[800, 9, 1], [1150, 10, 0.5], [2900, 12, 0.25]].forEach(fo => { const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = fo[0]; b.Q.value = fo[1]; const gg = ctx.createGain(); gg.gain.value = fo[2]; o.connect(b); b.connect(gg); gg.connect(mezcla); });
      mezcla.connect(g);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * 0.3, t + 0.07); g.gain.setValueAtTime(vol * 0.3, Math.max(t + 0.08, fin - 0.08)); g.gain.linearRampToValueAtTime(0.0001, fin + 0.1);
      o.start(t); lfo.start(t); o.stop(fin + 0.15); lfo.stop(fin + 0.15); nodos.push(o, lfo);
    } else if (instr === 'organo' || instr === 'trompeta' || instr === 'violin' || instr === 'chelo') {
      const dur2 = Math.max(0.12, dur), fin2 = t + dur2, tail = instr === 'organo' ? 0.09 : 0.12, atk = { organo: 0.02, trompeta: 0.045, violin: 0.07, chelo: 0.1 }[instr], niv = { organo: 0.17, trompeta: 0.2, violin: 0.2, chelo: 0.24 }[instr] * vol;
      const salida = ctx.createGain(); salida.connect(g);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(niv, t + atk); g.gain.setValueAtTime(niv, Math.max(t + atk + 0.01, fin2 - tail)); g.gain.linearRampToValueAtTime(0.0001, fin2 + tail);
      const iniciar = (o, hasta) => { o.start(t); o.stop(hasta); nodos.push(o); };
      if (instr === 'organo') {   // barras de registro (8', 4', 2 2/3', 2', 1 3/5', 1') + vibrato leve
        const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 6.2; lg.gain.value = f * 0.0025; lfo.connect(lg); iniciar(lfo, fin2 + tail + 0.1);
        [[1, 1], [2, 0.8], [3, 0.45], [4, 0.5], [5, 0.2], [8, 0.12]].forEach(c => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * c[0]; lg.connect(o.frequency); const gg = ctx.createGain(); gg.gain.value = c[1] / 3; o.connect(gg); gg.connect(salida); iniciar(o, fin2 + tail + 0.1); });
      } else {
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; o.connect(flt); flt.connect(salida);
        const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.connect(lg); lg.connect(o.frequency); iniciar(lfo, fin2 + tail + 0.1);
        if (instr === 'trompeta') {
          flt.Q.value = 1.2; flt.frequency.setValueAtTime(f * 1.6, t); flt.frequency.linearRampToValueAtTime(Math.min(7000, f * 7), t + 0.07); flt.frequency.linearRampToValueAtTime(Math.min(5000, f * 5), t + 0.2);
          lfo.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.004, t + Math.max(0.4, dur2 * 0.7));
        } else if (instr === 'violin') {
          flt.frequency.value = Math.min(6500, 1400 + f * 3.2); flt.Q.value = 0.8; lfo.frequency.value = 5.6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.009, t + 0.25);
          const cuerpo = ctx.createBiquadFilter(); cuerpo.type = 'peaking'; cuerpo.frequency.value = 3000; cuerpo.gain.value = 4; flt.disconnect(); flt.connect(cuerpo); cuerpo.connect(salida);
        } else {
          flt.frequency.value = Math.min(3200, 700 + f * 4); flt.Q.value = 0.9; lfo.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.007, t + 0.3);
          const cuerpo = ctx.createBiquadFilter(); cuerpo.type = 'peaking'; cuerpo.frequency.value = 220; cuerpo.gain.value = 5; flt.disconnect(); flt.connect(cuerpo); cuerpo.connect(salida);
        }
        iniciar(o, fin2 + tail + 0.1);
      }
    } else {   // piano
      const comp = [[1, 1], [2, 0.5], [3, 0.28], [4, 0.14], [5, 0.07]], flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = Math.min(9000, 1800 + f * 4); flt.connect(g);
      const tau = Math.max(0.35, 2.2 - midi / 60), end = t + Math.max(dur, 0.3) + 0.25;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * 0.2, t + 0.012); g.gain.setTargetAtTime(0.0001, t + 0.02, tau * 0.45);
      if (dur < tau * 2) { g.gain.cancelScheduledValues(t + dur); g.gain.setTargetAtTime(0.0001, t + dur, 0.09); }
      comp.forEach((c, i) => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * c[0] * (1 + i * 0.0004); const gg = ctx.createGain(); gg.gain.value = c[1]; o.connect(gg); gg.connect(flt); o.start(t); o.stop(end + 0.5); nodos.push(o); });
    }
    return nodos;
  };
}

/* Cadena de salida protegida (misma idea que la de Sonoro): ganancia de entrada → compresor → limitador → salida. */
const _cadenas = new WeakMap();
function cadenaMaestra(ctx, destino) {
  if (typeof ctx.createDynamicsCompressor !== 'function') return destino;
  let m = _cadenas.get(destino); if (m) return m;
  const ent = ctx.createGain(); ent.gain.value = 0.7;
  const c1 = ctx.createDynamicsCompressor(); c1.threshold.value = -22; c1.knee.value = 16; c1.ratio.value = 4; c1.attack.value = 0.006; c1.release.value = 0.25;
  const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.1;
  const sal = ctx.createGain(); sal.gain.value = 0.85; ent.connect(c1); c1.connect(lim); lim.connect(sal); sal.connect(destino);
  _cadenas.set(destino, ent); return ent;
}

function volumen(n) { return 0.8 / Math.sqrt(Math.max(1, n.simul || 1)); }

/* ¿La nota pertenece a alguna de las voces elegidas? (un unísono pertenece a dos voces: satb + tambien). */
const enVoces = (n, voces) => !voces || voces.includes(n.satb) || (n.tambien || []).some(v => voces.includes(v));

/* Programa las notas (sin las duplicadas por unísono) y devuelve lo programado para poder compararlo.
   desde/hasta: sección en segundos de la obra. escala: segundos reales por segundo de obra (2 = el doble de lento).
   cruzadas: también suena, desde `desde`, lo que ya estaba sonando (se usa al cambiar el tempo con la obra en marcha).
   Una nota bajo ligadura de expresión (`leg`) se alarga un poco para enlazar con la siguiente (legato). */
function programar(ctx, dest, doc, t0, { nota = notaSimple, voces = null, desde = 0, hasta = Infinity, escala = 1, cruzadas = false } = {}) {
  const prob = validar(doc);
  if (prob.length) throw new Error('Datos no reproducibles: ' + prob[0]);
  const prog = [], nodos = [];
  for (const n of doc.notas) {
    if (n.dup || !enVoces(n, voces) || n.seg >= hasta - 1e-9) continue;
    const fin = n.seg + n.durSeg, cruza = cruzadas && n.seg < desde - 1e-9 && fin > desde + 0.03;
    if (n.seg < desde - 1e-9 && !cruza) continue;
    const ini = Math.max(n.seg, desde), t = t0 + (ini - desde) * escala, dur = (Math.min(fin, hasta) - ini) * escala + (n.leg ? 0.05 : 0);   // la sección corta la nota que la cruza
    const nd = nota(ctx, dest, n.midi, t, dur, volumen(n)); (Array.isArray(nd) ? nd : [nd]).forEach(x => nodos.push(x));   // un instrumento puede devolver varios nodos
    prog.push({ id: n.id, midi: n.midi, satb: n.satb, t, dur });
  }
  const finDoc = Math.max(0, ...doc.notas.map(n => n.seg + n.durSeg));
  return { prog, nodos, t0, escala, desde, fin: t0 + (Math.min(finDoc, hasta) - desde) * escala };
}

/* Controles independientes: reproducir, detener, reiniciar. */
function crearReproductor(contextoFactory, opciones = {}) {
  let ctx = null, sesion = null, estado = 'detenido';
  const api = {
    get estado() { return estado; },
    get sesion() { return sesion; },
    ctx() { return ctx; },
    reproducir(doc, extra = {}) {
      api.detener();
      ctx = ctx || contextoFactory();
      const t0 = ctx.currentTime + 0.1;
      sesion = programar(ctx, cadenaMaestra(ctx, extra.dest || ctx.destination), doc, t0, { ...opciones, ...extra });
      sesion.doc = doc; sesion.opc = extra; estado = 'reproduciendo';
      return sesion;
    },
    detener() {
      if (sesion) for (const o of sesion.nodos) { try { o.stop(); } catch (e) { /* ya terminado */ } }
      sesion = null; estado = 'detenido';
    },
    reiniciar() {
      if (!sesion) return null;
      const { doc, opc } = sesion; return api.reproducir(doc, opc);
    },
  };
  return api;
}

/* Palermo OMR · práctica con la partitura abierta (EXPERIMENTAL, en el dispositivo; nada se envía a ningún servidor).
   - Convierte la lectura del motor Sonoro (notas con midi, seg, durSeg, tq, sist, claveSol) en el formato del reproductor.
   - Reparte las voces S/A/T/B con la MISMA regla que usa Sonoro (apilado por instante).
   - Graba la voz del cantante (micrófono) y, si se quiere, la música que suena. */

/* Reparto de voces S/A/T/B. Misma regla de rangos que Sonoro (S = la más alta, B = la más baja, A = 2.ª desde arriba,
   T = la más alta de clave de fa), PERO el apilado incluye las notas que siguen sonando de instantes anteriores:
   así, si el soprano sostiene una blanca mientras el alto hace dos negras, la segunda negra sigue siendo alto
   (apilar solo por instante la marcaba como soprano). Las notas ligadas (continuación) no cuentan como ataque. */
function asignarSatb(notas) {
  let extras = 0; const porSist = {};
  notas.forEach(n => { n.satb = null; (porSist[n.sist] = porSist[n.sist] || []).push(n); });
  Object.values(porSist).forEach(lista => {
    const cuerpo = lista.filter(n => !n.ligada), onsets = [...new Set(cuerpo.map(n => Math.round(n.tq * 48)))].sort((x, y) => x - y);
    onsets.forEach(k => {
      const nuevas = cuerpo.filter(n => Math.round(n.tq * 48) === k);
      const suena = cuerpo.filter(n => { const i = Math.round(n.tq * 48); return i === k || (i < k && k < Math.round((n.tq + (n.dur > 0 ? n.dur : 0)) * 48)); });
      const a = suena.slice().sort((x, y) => y.midi - x.midi), rot = new Map();
      const S = a[0], B = a.length > 1 ? a[a.length - 1] : null; rot.set(S, 'S'); if (B) rot.set(B, 'B');
      let A = null, T = null; const med = a.slice(1, a.length - 1);
      if (a.length >= 3) A = a[1];
      const fa = a.filter(n => !n.claveSol && n !== B);
      if (a.length >= 4) T = fa.length ? fa[0] : a[2];
      if (T && T === A) T = med.find(n => n !== A) || null;
      if (A) rot.set(A, 'A'); if (T) rot.set(T, 'T');
      nuevas.forEach(n => { if (n.satb) return; if (rot.has(n)) n.satb = rot.get(n); else { n.satb = 'x'; extras++; } });
    });
  });
  return extras;
}

/* Reparto de voces según cómo se ESCRIBE un coro (no solo por altura):
   - Sistema de 4 pentagramas: un pentagrama = una voz (de arriba abajo S, A, T, B).
   - Sistema de 2 pentagramas (sol arriba, fa abajo): el de arriba lleva S y A, el de abajo T y B.
       · Compás con plicas en las dos direcciones: plica hacia arriba = voz alta del pentagrama, hacia abajo = voz baja.
       · Compás con una sola dirección de plica: las notas apiladas se reparten (más alta = voz alta, más baja = voz baja);
         una nota sola la cantan las dos voces a la vez (unísono) → `satb` = la alta y `tambien` = [la baja].
   - Cualquier otro sistema: regla anterior por altura (asignarSatb).
   Las notas ligadas (continuación) no se asignan: no se vuelven a atacar. Devuelve cuántas notas quedaron sin voz. */
function porPentagrama(lista, pents) {
  let extras = 0; const rank = new Map(pents.map((p, i) => [p, i]));
  lista.forEach(n => { n.satb = null; delete n.tambien; });
  if (pents.length === 4) { lista.forEach(n => { n.satb = 'SATB'[rank.get(n.pent)]; }); return 0; }
  const par = [['S', 'A'], ['T', 'B']], porPC = {};
  lista.forEach(n => { const k = n.pent + '|' + n.compas; (porPC[k] = porPC[k] || []).push(n); });
  Object.values(porPC).forEach(g => {
    const [alta, baja] = par[rank.get(g[0].pent)], cuerpo = g.filter(n => !n.ligada), K = n => Math.round(n.tq * 48);
    const dos = cuerpo.some(n => n.carril === 'u') && cuerpo.some(n => n.carril === 'd');
    if (dos) {
      const grupos = {}; cuerpo.forEach(n => { const k = (n.carril === 'd' ? 'd' : 'u') + K(n); (grupos[k] = grupos[k] || []).push(n); });
      Object.entries(grupos).forEach(([k, ns]) => {
        ns.sort((a, b) => k[0] === 'd' ? a.midi - b.midi : b.midi - a.midi);
        ns.forEach((n, i) => { if (i === 0) n.satb = k[0] === 'd' ? baja : alta; else { n.satb = 'x'; extras++; } });
      });
      return;
    }
    [...new Set(cuerpo.map(K))].sort((x, y) => x - y).forEach(k => {
      const nuevas = cuerpo.filter(n => K(n) === k);
      const suena = cuerpo.filter(n => { const i = K(n); return i === k || (i < k && k < Math.round((n.tq + (n.dur > 0 ? n.dur : 0)) * 48)); }).sort((a, b) => b.midi - a.midi);
      nuevas.forEach(n => {
        if (n.satb) return;
        if (suena.length === 1) { n.satb = alta; n.tambien = [baja]; }
        else if (n === suena[0]) n.satb = alta;
        else if (n === suena[suena.length - 1]) n.satb = baja;
        else { n.satb = 'x'; extras++; }
      });
    });
  });
  return extras;
}
function asignarVoces(notas) {
  const porSist = {}; let extras = 0;
  notas.forEach(n => (porSist[n.sist] = porSist[n.sist] || []).push(n));
  Object.values(porSist).forEach(lista => {
    const pents = [...new Set(lista.map(n => n.pent))].sort((a, b) => a - b);
    if ((pents.length === 2 || pents.length === 4) && lista.every(n => Number.isInteger(n.pent))) extras += porPentagrama(lista, pents);
    else extras += asignarSatb(lista);
  });
  return extras;
}

/* Gramática de la ligadura de unión: la nota ligada (continuación) NO se vuelve a atacar; su duración se suma a la nota
   que la inicia. Une cada continuación con la nota previa de la misma altura que termina donde ella empieza (también entre
   sistemas y páginas, porque `seg` es continuo). Si el lector ya había alargado la nota inicial, no coincide y no se duplica.
   Devuelve cuántas ligaduras unió. */
function fusionarLigaduras(ns, tol = 0.06) {
  let unidas = 0;
  const cola = ns.filter(n => n.ligada && !n._fusionada).sort((a, b) => a.seg - b.seg);
  cola.forEach(L => {
    let mejor = null, dm = tol;
    ns.forEach(H => {
      if (H === L || H.midi !== L.midi || H.ligada && !H._cadena) return;
      const d = Math.abs(H.seg + H.durSeg - L.seg);
      if (d <= dm) { dm = d; mejor = H; }
    });
    if (mejor) { mejor.durSeg += L.durSeg; mejor._cadena = true; L._fusionada = true; unidas++; }
  });
  return unidas;
}

/* paginas: [{ lt: {notas, informe} }] en orden. Las páginas se encadenan una tras otra (orden impreso, sin repeticiones). */
/* Ligadura de unión que CRUZA el cambio de página (la curva sale del último sistema y la nota destino está en el primero de la página siguiente).
   El lector de Sonoro la deja sin pareja (`tieSale` sin `tieA`) y, sin esta unión, la nota se volvería a atacar al empezar la página.
   Une cada cabeza con la primera nota de IGUAL altura del pentagrama equivalente (misma posición dentro del sistema) de la página siguiente,
   que debe estar entre sus dos primeros ataques; suma su duración a la cabeza y la marca como continuación. Devuelve cuántas unió. */
function unirEntrePaginas(pags, fins) {
  let unidas = 0;
  for (let i = 0; i + 1 < pags.length; i++) {
    const A = pags[i], B = pags[i + 1]; if (!A.length || !B.length) continue;
    const finA = fins ? fins[i] : A.reduce((m, n) => Math.max(m, n.seg + n.durSeg), 0), sUlt = Math.max(...A.map(n => n.sist));
    // cabeza = nota del ÚLTIMO sistema que termina al final de la página; una continuación que a su vez sale de la página (cadena de 3 o más páginas) también cuenta
    const cabezas = A.filter(n => n.tieSale && n.sist === sUlt && (!n.ligada || n._fusionada) && n.seg + n.durSeg >= finA - 0.5 && !n._salida); if (!cabezas.length) continue;
    const sB = Math.min(...B.map(n => n.sist)), pentsB = [...new Set(B.filter(n => n.sist === sB).map(n => n.pent))].sort((a, b) => a - b);
    cabezas.forEach(h => {
      const pentsA = [...new Set(A.filter(n => n.sist === h.sist).map(n => n.pent))].sort((a, b) => a - b), pB = pentsB[pentsA.indexOf(h.pent)];
      if (pB === undefined) return;
      const delPent = B.filter(n => n.sist === sB && n.pent === pB), segs = [...new Set(delPent.map(n => n.seg))].sort((a, b) => a - b);
      const c = delPent.filter(n => n.midi === h.midi && !n.ligada && !n._fusionada && segs.indexOf(n.seg) <= 1 && n.seg <= 0.5).sort((a, b) => a.seg - b.seg)[0];
      if (!c) return;
      // la duración suma el pequeño hueco hasta el final de la página y el inicio de la siguiente: así sigue el reloj de la obra
      const raiz = h._raiz || h; raiz.durSeg += Math.max(0, finA - (h.seg + h.durSeg)) + c.seg + c.durSeg; c.ligada = true; c._fusionada = true; c._raiz = raiz; raiz._cadena = true; h._salida = true; unidas++;
    });
  }
  return unidas;
}

function documentoDePaginas(paginas, titulo = 'partitura abierta') {
  const notas = []; let off = 0, comp = 0, val = 0, extras = 0, ligs = 0, legs = 0, ligLector = 0, sueltas = 0, entrePag = 0; const dudosos = [], secs = [];
  const todas = paginas.map(p => (p.lt.notas || []).map(n => ({ midi: n.midi, seg: n.seg, durSeg: n.durSeg, tq: n.tq, dur: n.dur, sist: n.sist, claveSol: !!n.claveSol, ligada: !!n.ligada, pent: n.pent, carril: n.carril, compas: n.compas, x: n.x, y: n.y, leg: !!(n.leg || (n.nota && n.nota.leg)), tieSale: !!(n.nota && n.nota.tieSale && !n.nota.tieA) })));
  const finPag = todas.map(ns => ns.reduce((m, n) => Math.max(m, n.seg + n.durSeg), 0));   // el final de cada página se mide ANTES de unir ligaduras entre páginas
  entrePag = unirEntrePaginas(todas, finPag);
  paginas.forEach((p, i) => {
    const ns = todas[i];
    extras += asignarVoces(ns);
    ligs += fusionarLigaduras(ns); ligLector += (paginas[i].lt.notas || []).filter(n => n.ligada).length; sueltas += Number(p.sueltas) || 0;
    const fin = finPag[i], porSist = {};
    ns.forEach((n, j) => {
      if (n.ligada || !['S', 'A', 'T', 'B'].includes(n.satb) || !(n.durSeg > 0) || !(n.midi >= 21 && n.midi <= 108)) return;
      const seg = +(n.seg + off).toFixed(4), dur = +n.durSeg.toFixed(4);
      const nn = { id: `p${i + 1}-${j}`, midi: n.midi, seg, durSeg: dur, satb: n.satb, dup: false, simul: 1, pag: i + 1 };
      if (n.tambien) nn.tambien = n.tambien.slice(); if (n.leg) { nn.leg = true; legs++; } if (Number.isFinite(n.x) && Number.isFinite(n.y)) { nn.x = +n.x.toFixed(2); nn.y = +n.y.toFixed(2); }
      notas.push(nn);
      const q = porSist[n.sist] = porSist[n.sist] || { desde: Infinity, hasta: 0 }; q.desde = Math.min(q.desde, seg); q.hasta = Math.max(q.hasta, Math.min(seg + dur, off + fin));
    });
    Object.keys(porSist).map(Number).sort((a, b) => porSist[a].desde - porSist[b].desde).forEach((k, m) => secs.push({ id: `p${i + 1}-s${m + 1}`, pagina: i + 1, sistema: m + 1, desde: +porSist[k].desde.toFixed(3), hasta: +porSist[k].hasta.toFixed(3) }));
    const inf = p.lt.informe || { compases: 0, validos: 0, dudosos: [] };
    comp += inf.compases; val += inf.validos; (inf.dudosos || []).forEach(d => dudosos.push({ pagina: i + 1, d }));
    off += fin;
  });
  notas.sort((a, b) => a.seg - b.seg || a.midi - b.midi);
  const vis = {};
  notas.forEach(n => { const k = Math.round(n.seg * 40) + '|' + n.midi; (vis[k] = vis[k] || []).push(n); });
  Object.values(vis).forEach(g => { g.sort((x, y) => y.durSeg - x.durSeg); g.slice(1).forEach(n => { n.dup = true; }); });
  const cnt = {}; notas.forEach(n => { if (!n.dup) { const k = Math.round(n.seg * 40); cnt[k] = (cnt[k] || 0) + 1; } });
  notas.forEach(n => { n.simul = cnt[Math.round(n.seg * 40)] || 1; });
  return { schema: 'palermo.sonoro-events.v1', work_id: titulo, playable: notas.length > 0, blocked_reasons: notas.length ? [] : ['el lector no encontró notas'],
    validada: false, fuente: 'lectura automática del motor Sonoro, sin revisión humana', notas,
    total_seg: +(Math.max(0, ...notas.map(n => n.seg + n.durSeg))).toFixed(3),
    secciones: secs, paginas: paginas.map(p => ({ w: +p.w || 0, h: +p.h || 0 })),
    informe: { compases: comp, validos: val, dudosos, notasSinVoz: extras, ligadurasUnidas: ligs, ligadurasEntrePaginas: entrePag, ligadasPorLector: ligLector, curvasSinPareja: sueltas, legatos: legs } };
}

/* Grabador: `ctx` es un AudioContext; `pedirMic()` devuelve un MediaStream; `Recorder` es MediaRecorder (inyectable). */
function crearGrabador({ ctx, pedirMic, Recorder }) {
  let rec = null, flujo = null, trozos = [], destino = null, entrada = null, mezcla = null;
  return {
    get grabando() { return !!rec; },
    /* Devuelve el nodo al que debe enviarse la música (suena y, si se pidió, se graba). */
    async iniciar({ incluirMusica = true } = {}) {
      if (rec) throw new Error('Ya se está grabando');
      flujo = await pedirMic();
      destino = ctx.createMediaStreamDestination();
      entrada = ctx.createMediaStreamSource(flujo); entrada.connect(destino);       // el micrófono solo se graba, no suena (evita eco)
      mezcla = ctx.createGain(); mezcla.connect(ctx.destination);
      if (incluirMusica) mezcla.connect(destino);
      trozos = []; rec = new Recorder(destino.stream);
      rec.ondataavailable = e => { if (e.data && e.data.size) trozos.push(e.data); };
      rec.start();
      return mezcla;
    },
    parar() {
      return new Promise((res, rej) => {
        if (!rec) return rej(new Error('No se está grabando'));
        const r = rec; rec = null;
        r.onstop = () => { try { flujo.getTracks().forEach(t => t.stop()); } catch (e) { /* ya parado */ } res(new Blob(trozos, { type: r.mimeType || 'audio/webm' })); };
        r.stop();
      });
    },
  };
}


  var DEMO = {"schema":"palermo.sonoro-events.v1","work_id":"sint-1","playable":true,"blocked_reasons":[],"notas":[{"id":"e7:36","evento":"e7","midi":36,"nombre":"Do2","seg":0.0,"durSeg":3.0,"tq":0.0,"dur":3.0,"satb":"B","sist":0,"compas":0,"ligada":false,"leg":false,"dup":false,"simul":5},{"id":"e6:48","evento":"e6","midi":48,"nombre":"Do3","seg":0.0,"durSeg":4.0,"tq":0.0,"dur":4.0,"satb":"T","sist":0,"compas":0,"ligada":false,"leg":false,"dup":false,"simul":5},{"id":"e6:55","evento":"e6","midi":55,"nombre":"Sol3","seg":0.0,"durSeg":4.0,"tq":0.0,"dur":4.0,"satb":"T","sist":0,"compas":0,"ligada":false,"leg":false,"dup":false,"simul":5},{"id":"e3:62","evento":"e3","midi":62,"nombre":"Re4","seg":0.0,"durSeg":1.0,"tq":0.0,"dur":1.0,"satb":"A","sist":0,"compas":0,"ligada":false,"leg":false,"dup":false,"simul":5},{"id":"e1:67","evento":"e1","midi":67,"nombre":"Sol4","seg":0.0,"durSeg":2.0,"tq":0.0,"dur":2.0,"satb":"S","sist":0,"compas":0,"ligada":false,"leg":false,"dup":false,"simul":5},{"id":"e4:64","evento":"e4","midi":64,"nombre":"Mi4","seg":1.0,"durSeg":1.0,"tq":1.0,"dur":1.0,"satb":"A","sist":0,"compas":0,"ligada":false,"leg":false,"dup":false,"simul":1},{"id":"e5:65","evento":"e5","midi":65,"nombre":"Fa4","seg":2.0,"durSeg":2.0,"tq":2.0,"dur":2.0,"satb":"A","sist":0,"compas":0,"ligada":false,"leg":false,"dup":false,"simul":2},{"id":"e2:67","evento":"e2","midi":67,"nombre":"Sol4","seg":2.0,"durSeg":4.0,"tq":2.0,"dur":4.0,"satb":"S","sist":0,"compas":0,"ligada":false,"leg":false,"dup":false,"simul":2},{"id":"e15:59","evento":"e15","midi":59,"nombre":"Si3","seg":4.0,"durSeg":1.0,"tq":4.0,"dur":1.0,"satb":"T","sist":0,"compas":1,"ligada":false,"leg":false,"dup":false,"simul":2},{"id":"e14:62","evento":"e14","midi":62,"nombre":"Re4","seg":4.0,"durSeg":4.0,"tq":4.0,"dur":4.0,"satb":"A","sist":0,"compas":1,"ligada":false,"leg":false,"dup":false,"simul":2},{"id":"e16:59","evento":"e16","midi":59,"nombre":"Si3","seg":5.0,"durSeg":1.0,"tq":5.0,"dur":1.0,"satb":"T","sist":0,"compas":1,"ligada":false,"leg":false,"dup":false,"simul":1},{"id":"e17:59","evento":"e17","midi":59,"nombre":"Si3","seg":6.0,"durSeg":1.0,"tq":6.0,"dur":1.0,"satb":"T","sist":0,"compas":1,"ligada":false,"leg":false,"dup":false,"simul":2},{"id":"e10:70","evento":"e10","midi":70,"nombre":"La♯4","seg":6.0,"durSeg":0.5,"tq":6.0,"dur":0.5,"satb":"S","sist":0,"compas":1,"ligada":false,"leg":false,"dup":false,"simul":2},{"id":"e11:70","evento":"e11","midi":70,"nombre":"La♯4","seg":6.5,"durSeg":0.5,"tq":6.5,"dur":0.5,"satb":"S","sist":0,"compas":1,"ligada":false,"leg":false,"dup":false,"simul":1},{"id":"e18:59","evento":"e18","midi":59,"nombre":"Si3","seg":7.0,"durSeg":1.0,"tq":7.0,"dur":1.0,"satb":"T","sist":0,"compas":1,"ligada":false,"leg":false,"dup":false,"simul":2},{"id":"e12:70","evento":"e12","midi":70,"nombre":"La♯4","seg":7.0,"durSeg":0.5,"tq":7.0,"dur":0.5,"satb":"S","sist":0,"compas":1,"ligada":false,"leg":false,"dup":false,"simul":2},{"id":"e13:70","evento":"e13","midi":70,"nombre":"La♯4","seg":7.5,"durSeg":0.5,"tq":7.5,"dur":0.5,"satb":"S","sist":0,"compas":1,"ligada":false,"leg":false,"dup":false,"simul":1}],"total_seg":8.0,"notice":"Reproducción experimental e independiente del reproductor habitual. Que suene no valida la interpretación musical: debe compararla una persona con la partitura.","informe":{"compases":2,"validos":2,"dudosos":[]}};
  var doc = DEMO, voces = {S: 1, A: 1, T: 1, B: 1}, factor = 1, R = null, host = null, AC = null, grab = null, urlGrab = null, ultima = null, destGrab = null, raf = 0, pagPedida = 0;
  var rango = {desde: 0, hasta: Infinity, etq: 'toda la obra'}, instr = 'piano', leida = false, leidaDe = '', leyendo = false, pidioDemo = false, modoAct = 'todo';
  var COL = {S: '#c2410c', A: '#a16207', T: '#1d4ed8', B: '#7e22ce'}, NOM = {S: 'Soprano', A: 'Alto', T: 'Tenor', B: 'Bajo'};
  function $(i) { return document.getElementById(i); }
  /* El atributo `hidden` NO oculta un elemento que tenga `display` en su estilo: se oculta con style.display. */
  function ver(el, si, tipo) { if (el) el.style.display = si ? (tipo || '') : 'none'; }
  function msg(t) { var e = $('omrp-msg'); if (e) e.textContent = t || ''; }
  function ctx() { if (!AC) AC = (window.__omrCtxF || function () { return new (window.AudioContext || window.webkitAudioContext)(); })(); try { if (AC.state === 'suspended' && AC.resume) AC.resume(); } catch (e) { /* sin audio */ } return AC; }
  function reproduciendo() { return !!(R && R.estado === 'reproduciendo'); }
  function vocesElegidas() { return Object.keys(voces).filter(function (k) { return voces[k]; }); }
  function posicion() { var s = R && R.sesion; if (!s) return rango.desde; return s.desde + Math.max(0, ctx().currentTime - s.t0) / s.escala; }
  function pintar(x) {
    var c = $('omrp-roll'); if (!c) return; var r = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; c.width = w * r; c.height = h * r;
    var g = c.getContext('2d'); g.scale(r, r); var ns = (doc.notas || []).filter(function (n) { return !n.dup; }); if (!ns.length) return;
    var T = Math.max.apply(0, ns.map(function (n) { return n.seg + n.durSeg; })), lo = Math.min.apply(0, ns.map(function (n) { return n.midi; })) - 1, hi = Math.max.apply(0, ns.map(function (n) { return n.midi; })) + 1;
    var X = function (s) { return s / T * (w - 8) + 4; }, Y = function (m) { return h - 6 - (m - lo) / (hi - lo) * (h - 12); }, H = Math.max(3, (h - 12) / (hi - lo) - 1);
    ns.forEach(function (n) { g.globalAlpha = enVoces(n, vocesElegidas()) ? 1 : 0.15; g.fillStyle = COL[n.satb]; g.fillRect(X(n.seg), Y(n.midi) - H / 2, Math.max(2, X(n.seg + n.durSeg) - X(n.seg) - 1), H); });
    g.globalAlpha = 1; if (x != null) { g.fillStyle = '#888'; g.fillRect(X(x), 0, 2, h); }
    var i = doc.informe || {}, q = i.compases ? ' · lectura: ' + i.validos + '/' + i.compases + ' compases con ritmo verificado' : '';
    $('omrp-info').textContent = ns.length + ' notas · ' + T.toFixed(1) + ' s · ' + (doc.work_id || '') + q + (doc.validada === false ? ' · SIN REVISIÓN HUMANA' : '');
  }
  function chips() {
    var b = $('omrp-voces'); b.innerHTML = '';
    'SATB'.split('').forEach(function (k) {
      var e = document.createElement('button'); e.type = 'button'; e.style.cssText = 'border-left:6px solid ' + COL[k] + ';' + (voces[k] ? '' : 'opacity:.45;text-decoration:line-through'); e.textContent = NOM[k];
      e.onclick = function () { voces[k] = voces[k] ? 0 : 1; chips(); if (reproduciendo()) sonar(null, posicion()); else pintar(0); }; b.appendChild(e);
    });
  }
  /* ---- secciones (un sistema = un renglón de la partitura) ---- */
  function secciones() {
    var s = $('omrp-sec'); if (!s) return; s.innerHTML = ''; var o = document.createElement('option'); o.value = ''; o.textContent = 'Toda la obra'; s.appendChild(o);
    (doc.secciones || []).forEach(function (x) { var e = document.createElement('option'); e.value = x.id; e.textContent = 'Pág. ' + x.pagina + ' · sistema ' + x.sistema + ' (' + x.desde.toFixed(1) + '–' + x.hasta.toFixed(1) + ' s)'; s.appendChild(e); });
    s.onchange = elegirSec; elegirSec();
  }
  function elegirSec() {
    var id = $('omrp-sec') ? $('omrp-sec').value : '', x = (doc.secciones || []).filter(function (q) { return q.id === id; })[0];
    rango = x ? {desde: x.desde, hasta: x.hasta, etq: 'pág ' + x.pagina + ' sist ' + x.sistema} : {desde: 0, hasta: Infinity, etq: 'toda la obra'};
  }
  /* ---- seguimiento sobre la partitura: marca las notas que suenan y pasa de página (solo AÑADE una capa; no toca la de Sonoro) ---- */
  function capa() {
    var w = $('est-wrap'), ink = $('est-ink'); if (!w || !ink || !ink.width) return null;
    var c = $('omrp-capa'); if (!c) { c = document.createElement('canvas'); c.id = 'omrp-capa'; c.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none'; w.appendChild(c); }
    if (c.width !== ink.width || c.height !== ink.height) { c.width = ink.width; c.height = ink.height; } c.style.width = ink.style.width; c.style.height = ink.style.height; return c;
  }
  function pagina() { try { return EST.page | 0; } catch (e) { return 0; } }
  function irPagina(n) {
    try { if (typeof estIrPagina === 'function') { estIrPagina(n); return; } } catch (e) { /* sigue con los botones */ }
    var d = n - pagina(), b = document.querySelector('[data-est="' + (d > 0 ? 'next' : 'prev') + '"]'); for (var i = 0; b && i < Math.abs(d); i++) b.click();
  }
  function marcar(s) {
    var c = capa(); if (!c) return; var g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); if (s == null) return;
    var vs = vocesElegidas(), act = (doc.notas || []).filter(function (n) { return !n.dup && n.x !== undefined && enVoces(n, vs) && n.seg <= s && s < n.seg + Math.max(n.durSeg, 0.3); });   // se sostiene al menos 0,3 s para no parpadear en notas muy cortas
    if (!act.length) return;
    var P = pagina(), dest = act.reduce(function (a, n) { return n.seg < a.seg ? n : a; }).pag;
    if (dest === P) pagPedida = 0;
    else if (P && dest && $('omrp-seguir') && $('omrp-seguir').checked && dest !== pagPedida) { pagPedida = dest; irPagina(dest); }
    var pg = doc.paginas && doc.paginas[P - 1]; if (!pg || !pg.w) return; var k = c.width / pg.w, y0 = c.height;
    act.filter(function (n) { return n.pag === P; }).forEach(function (n) {
      g.beginPath(); g.arc(n.x * k + 3 * k, y0 - n.y * k, Math.max(9, 8 * k), 0, 7); g.globalAlpha = 0.55; g.fillStyle = COL[n.satb]; g.fill(); g.globalAlpha = 1; g.lineWidth = Math.max(2, 1.5 * k); g.strokeStyle = COL[n.satb]; g.stroke();
    });
  }
  /* ---- reproducción ---- */
  /* Tres alturas del panel: 'mini' (solo transporte: deja leer la partitura), 'barra' (+ voces, velocidad, seguir) y 'todo' (+ ajustes y tomas). Al sonar pasa solo a 'mini'. */
  function modo(m) {
    modoAct = m; if (m === 'todo') setTimeout(function () { if ($('omrp-roll')) pintar(0); }, 0); ver($('omrp-ctrl'), m !== 'mini', 'flex'); ver($('omrp-cuerpo'), m === 'todo', 'flex');
    var a = $('omrp-min'), c = $('omrp-ctl'); if (a) a.textContent = m === 'todo' ? '▾ Minimizar' : '▴ Ajustes'; if (c) c.textContent = m === 'mini' ? '⚙ Voces y velocidad' : '⚙ Ocultar voces';
  }
  function alternar(id) { if (id === 'omrp-min') modo(modoAct === 'todo' ? 'mini' : 'todo'); else modo(modoAct === 'mini' ? 'barra' : 'mini'); }
  function anim() {
    if (!reproduciendo()) { marcar(null); return; }
    var s = posicion(), r = $('omrp-roll'), p = $('omrp-pos'), au = AC ? ' · audio ' + AC.state : '';
    if (p) p.textContent = 'Pág. ' + (pagina() || '–') + ' · ' + Math.floor(s / 60) + ':' + ('0' + Math.floor(s % 60)).slice(-2) + ' de ' + Math.floor(doc.total_seg / 60) + ':' + ('0' + Math.floor(doc.total_seg % 60)).slice(-2) + au;
    if (r && r.offsetParent) pintar(s);
    marcar(s);
    if (s > Math.min(doc.total_seg, rango.hasta) + 0.5) { if (grab && grab.grabando) pararGrab(); else { R.detener(); marcar(null); } return; }
    raf = requestAnimationFrame(anim);
  }
  /* desde != null: se vuelve a programar desde esa posición (cambio de tempo o de voces con la obra en marcha); la grabación no se interrumpe. */
  function sonar(dest, desde) {
    try {
      R = R || crearReproductor(ctx); var cruz = desde != null, ini = cruz ? desde : rango.desde;
      R.reproducir(doc, {nota: (window.__omrNotaF || crearNotaSonoro)(instr), voces: vocesElegidas(), dest: dest || destGrab || undefined, desde: ini, hasta: rango.hasta, escala: 1 / factor, cruzadas: cruz});
      msg(doc === DEMO ? '⚠ Está sonando el EJEMPLO sintético, no su partitura. Pulse «Leer la partitura abierta».' : ''); if (!cruz) modo('mini'); cancelAnimationFrame(raf); anim();   // al cambiar velocidad/voces/sonido con la obra en marcha, el panel NO se encoge: se está usando
    } catch (e) { msg('No se reproduce: ' + e.message); }
  }
  function ir() {
    ctx(); if (!(grab && grab.grabando)) destGrab = null;
    var C = CTX();   // sin lectura previa y con una partitura abierta: primero se lee (si no, sonaría el ejemplo sintético y no la partitura)
    var hayPdf = C && C.pdf && C.pdf() && C.motor && C.motor(), cancion = hayPdf && C.cancion ? C.cancion() : '';
    if (hayPdf && !pidioDemo && (!leida || leidaDe !== cancion)) {   // sin lectura previa (o se cambió de canción): primero se lee
      if (leyendo) return; leyendo = true;
      leer().then(function () { leyendo = false; if (leida) sonar(null); }, function () { leyendo = false; }); return;
    }
    sonar(null);
  }
  function detener() { if (R) R.detener(); cancelAnimationFrame(raf); marcar(null); pintar(0); }
  function cambiarVel() {
    var v = parseInt($('omrp-vel').value, 10) || 100; factor = v / 100; $('omrp-vel-t').textContent = v + ' %';
    if (reproduciendo()) sonar(null, posicion());
  }
  /* ---- lectura ---- */
  async function leer() {
    var C = CTX(); if (!C || !C.motor() || !C.pdf()) { msg('Abra primero una partitura en el lector. Esta lectura funciona con PDF vectoriales (exportados de Sibelius o similar), no con imágenes escaneadas.'); return; }
    try {
      var N = C.pdf().numPages, lib = await C.pdfjs(), estado = {}, pags = [], bpm = parseInt($('omrp-bpm').value, 10) || 90;
      for (var i = 1; i <= N; i++) {
        msg('Leyendo página ' + i + ' de ' + N + '…');
        var page = await C.pdf().getPage(i), r = await C.motor().analizarPagina(lib, page, estado); estado = r.estado;
        var est = Object.assign({}, r.estado); est.bpm = bpm; pags.push({lt: C.motor().lineaTiempo(r, est), w: r.w, h: r.h, sueltas: r.ligaduras ? r.ligaduras.sueltas : 0});
      }
      var d = documentoDePaginas(pags, (C.cancion() || 'partitura abierta'));
      if (!d.playable) { msg('El lector no encontró notas legibles. Si la partitura es una imagen escaneada, hará falta el análisis OMR (servicio).'); return; }
      doc = d; leida = true; leidaDe = C.cancion ? C.cancion() : ''; pidioDemo = false; secciones(); pintar(0);
      var v = {S: 0, A: 0, T: 0, B: 0}, inf = d.informe; d.notas.forEach(function (n) { if (!n.dup) { v[n.satb]++; (n.tambien || []).forEach(function (x) { v[x]++; }); } });
      msg('Lectura lista: ' + d.notas.length + ' notas · S ' + v.S + ' · A ' + v.A + ' · T ' + v.T + ' · B ' + v.B + ' · ligaduras de unión sumadas: ' + inf.ligadasPorLector + ' · legato: ' + inf.legatos + ' · curvas sin pareja: ' + inf.curvasSinPareja + (inf.notasSinVoz ? ' · notas sin voz: ' + inf.notasSinVoz : '') + '. Esta lectura NO está validada: compárela con la partitura.');
    } catch (e) { msg('No se pudo leer la partitura: ' + (e && e.message || e)); }
  }
  /* ---- grabación ---- */
  async function grabar() {
    try {
      if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) || !window.MediaRecorder) { msg('Este navegador no permite grabar audio.'); return; }
      var c = ctx(); grab = grab || crearGrabador({ctx: c, pedirMic: function () { return navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true}}); }, Recorder: window.MediaRecorder});
      destGrab = await grab.iniciar({incluirMusica: $('omrp-incl').checked});
      $('omrp-grab').disabled = true; $('omrp-parar').disabled = false;
      sonar(destGrab); msg('Grabando… use audífonos para que el micrófono no recoja la música de los altavoces.');
    } catch (e) { grab = null; destGrab = null; msg('No se pudo grabar: ' + (e && e.message || e)); }
  }
  async function pararGrab() {
    try {
      detener(); if (!grab || !grab.grabando) return;
      var blob = await grab.parar(); destGrab = null; $('omrp-grab').disabled = false; $('omrp-parar').disabled = true;
      if (ultima) {   // la toma anterior pasa a la lista; así se pueden grabar varias secciones y conservarlas todas
        var f = document.createElement('div'), au = document.createElement('audio'), l = document.createElement('a'), t = document.createElement('div');
        t.style.cssText = 'font-size:.8rem;color:#5d6a62'; t.textContent = ultima.etq; au.controls = true; au.src = ultima.url; au.style.width = '100%'; l.href = ultima.url; l.download = ultima.nombre; l.textContent = '⬇ Descargar'; f.appendChild(t); f.appendChild(au); f.appendChild(l); $('omrp-tomas').appendChild(f);
      }
      urlGrab = URL.createObjectURL(blob);
      var nom = 'practica-' + vocesElegidas().join('') + '-' + rango.etq.replace(/[^a-z0-9]+/gi, '-') + '.webm', etq = 'Toma: ' + vocesElegidas().map(function (k) { return NOM[k]; }).join(' + ') + ' · ' + rango.etq;
      ultima = {url: urlGrab, nombre: nom, etq: etq}; $('omrp-eti').textContent = etq;
      var a = $('omrp-audio'); a.src = urlGrab; ver(a, true, 'block'); var d = $('omrp-desc'); d.href = urlGrab; d.download = nom; ver(d, true, 'inline');
      modo('todo');
      msg('Grabación lista (' + Math.round(blob.size / 1024) + ' KB). Se queda solo en este dispositivo; si cierra la ventana se pierde, salvo que la descargue.');
    } catch (e) { msg('No se pudo cerrar la grabación: ' + (e && e.message || e)); }
  }
  var CTX = function () { return null; };
  function abrir(ctxApp) {
    if (ctxApp) CTX = function () { return ctxApp; };
    if (host) { ver(host, true, 'flex'); pintar(0); return; }
    if (!$('omrp-estilo')) {   // la app da a sus botones un estilo de ancho completo: el panel usa el suyo, compacto
      var st = document.createElement('style'); st.id = 'omrp-estilo';
      st.textContent = '#omrp-modal button{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;padding:3px 8px;border:1px solid #8a9a90;border-radius:8px;background:#eef3ef;color:#1d2420;font:600 12px system-ui,sans-serif;cursor:pointer;white-space:nowrap;width:auto}'
        + '#omrp-modal button:disabled{opacity:.4;cursor:default}#omrp-modal button:focus-visible{outline:2px solid #1d4ed8}#omrp-modal label,#omrp-modal summary{cursor:pointer}#omrp-modal input[type=checkbox]{width:auto;margin:0;flex:none}#omrp-modal label{white-space:nowrap}';
      document.head.appendChild(st);
    }
    host = document.createElement('div'); host.id = 'omrp-modal';
    host.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;display:flex;justify-content:center;pointer-events:none;padding:0 8px';
    host.innerHTML = '<div role="dialog" aria-label="Práctica con la partitura" style="pointer-events:auto;background:#fff;color:#1d2420;border:1px solid #9aa9a0;border-radius:12px 12px 0 0;box-shadow:0 -4px 16px rgba(0,0,0,.25);max-width:680px;width:100%;max-height:38vh;overflow:auto;padding:4px 8px;display:flex;flex-direction:column;gap:4px;font:14px system-ui,sans-serif">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>🎧 Práctica</b> <span style="font-size:.65rem;color:#5d6a62">v' + VERSION + '</span><span><button type="button" id="omrp-min">▾ Minimizar</button> <button type="button" id="omrp-cerrar">✕ Cerrar</button></span></div>'
      + '<div id="omrp-barra" style="display:flex;flex-direction:column;gap:4px">'
      + '<div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center"><button type="button" id="omrp-play">▶ Reproducir</button><button type="button" id="omrp-stop">■ Detener</button><button type="button" id="omrp-rest">↻ Reiniciar</button><button type="button" id="omrp-grab">● Grabar</button><button type="button" id="omrp-parar" disabled>■ Parar y guardar</button><button type="button" id="omrp-ctl">⚙ Voces y velocidad</button></div>'
      + '<div id="omrp-pos" style="font-size:.8rem;color:#3f4a44"></div><div id="omrp-msg" role="status" style="font-size:.85rem"></div></div>'
      + '<div id="omrp-ctrl" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><span id="omrp-voces" style="display:flex;flex-wrap:wrap;gap:6px"></span><label style="color:#1d2420;display:inline-flex;align-items:center;gap:4px;font-size:.85rem">Sonido <select id="omrp-instr">' + Object.keys(INSTRUMENTOS).map(function (k) { return '<option value="' + k + '">' + INSTRUMENTOS[k] + '</option>'; }).join('') + '</select></label><label style="color:#1d2420;display:inline-flex;align-items:center;gap:4px;font-size:.85rem">Velocidad <input id="omrp-vel" type="range" min="50" max="150" step="5" value="100" style="width:8em;vertical-align:middle"> <span id="omrp-vel-t">100 %</span></label><label style="color:#1d2420;display:inline-flex;align-items:center;gap:4px;font-size:.85rem"><input type="checkbox" id="omrp-seguir" checked> Seguir en la partitura</label></div>'
      + '<div id="omrp-cuerpo" style="display:flex;flex-direction:column;gap:8px;border-top:1px solid #d5dbd4;padding-top:6px">'
      + '<div style="font-size:.85rem;color:#5d6a62">Todo ocurre en este dispositivo. Lee la partitura abierta con el lector de Sonoro (sin modificarlo), la reproduce por voz y puede grabar su voz encima. Que suene no valida la lectura: la compara una persona con la partitura.</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><button type="button" id="omrp-leer">📖 Leer la partitura abierta</button><button type="button" id="omrp-demo">Ejemplo de prueba</button><label style="color:#1d2420;display:inline-flex;align-items:center;gap:4px;font-size:.85rem">Tempo de lectura <input id="omrp-bpm" type="number" min="30" max="240" value="90" style="width:4.5em"> negras/min</label></div>'
      + '<div style="font-size:.85rem">Qué parte practico: <select id="omrp-sec" style="max-width:100%"></select></div>'
      + '<details><summary style="font-size:.85rem">Ver las notas leídas</summary><canvas id="omrp-roll" style="width:100%;height:140px;border:1px solid #d5dbd4;border-radius:6px"></canvas></details><div id="omrp-info" style="font-size:.8rem;color:#5d6a62"></div>'
      + '<div style="border-top:1px solid #d5dbd4;padding-top:8px;display:flex;flex-direction:column;gap:8px"><b>Mis tomas</b>'
      + '<label style="color:#1d2420;display:inline-flex;align-items:center;gap:4px;font-size:.85rem"><input type="checkbox" id="omrp-incl" checked> Incluir la música en la grabación (si no, solo mi voz)</label>'
      + '<div id="omrp-eti" style="font-size:.8rem;color:#5d6a62"></div><audio id="omrp-audio" controls style="width:100%;display:none"></audio><a id="omrp-desc" style="display:none">⬇ Descargar la grabación</a><div id="omrp-tomas" style="display:flex;flex-direction:column;gap:6px"></div></div>'
      + '<details><summary style="font-size:.85rem">Avanzado: cargar eventos (.json)</summary><input type="file" id="omrp-f" accept=".json,application/json"></details>'
      + '</div></div>';
    document.body.appendChild(host); chips(); host.querySelector('details').addEventListener('toggle', function () { pintar(0); });
    $('omrp-vel').oninput = cambiarVel; $('omrp-instr').onchange = function () { instr = this.value; if (reproduciendo()) sonar(null, posicion()); }; modo('todo');
    /* Los botones se atienden en la fase de CAPTURA de window: así funcionan aunque otro código de la página detenga la propagación de los clics. */
    var ACC = window.__omrpACC = {
      'omrp-play': ir, 'omrp-rest': ir, 'omrp-stop': detener, 'omrp-leer': leer, 'omrp-grab': grabar, 'omrp-parar': pararGrab, 'omrp-min': function () { alternar('omrp-min'); }, 'omrp-ctl': function () { alternar('omrp-ctl'); },
      'omrp-demo': function () { doc = DEMO; pidioDemo = true; secciones(); pintar(0); msg('Ejemplo sintético cargado (no es su partitura).'); },
      'omrp-cerrar': function () { var fin = function () { detener(); ver(host, false); }; if (grab && grab.grabando) pararGrab().then(fin, fin); else fin(); }
    };
    if (!window.__omrpClic) { window.__omrpClic = true; window.addEventListener('click', function (e) { var b = e.target && e.target.closest ? e.target.closest('#omrp-modal button') : null; var A = window.__omrpACC; if (!b || b.disabled || !A || !A[b.id]) return; e.stopImmediatePropagation(); e.preventDefault(); A[b.id](); }, true); }
    $('omrp-f').onchange = function (e) { var f = e.target.files[0]; if (!f) return; f.text().then(function (t) { var d = JSON.parse(t), p = validar(d); if (p.length) { msg('Rechazado: ' + p.slice(0, 3).join(' | ')); return; } doc = d; leida = true; pidioDemo = true; secciones(); msg('Cargado: ' + f.name); pintar(0); }).catch(function (x) { msg('Archivo inválido: ' + x.message); }); };
    secciones(); pintar(0);
  }


window.PalermoOMRModulo = {version: VERSION, abrir: abrir, estado: function () { return {doc: doc, rango: rango, pos: posicion(), voces: vocesElegidas(), factor: factor, programadas: (R && R.sesion) ? R.sesion.prog.length : 0}; }};
})();
