const $ = id => document.getElementById(id);
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
let idioma = 'es';
const T = {
  es: { pausa: 'Pausar', sigue: 'Mover', conSonido: 'Escuchar', sinSonido: 'Silenciar', parar: 'Pausar', seguir: 'Reproducir',
    ordenar: 'Ordenar todo', lio: 'Volver al lío', antes: 'Ocho filas de la muestra. En rojo, lo que hay que arreglar antes de sumar.', malo: 'Cada forma de escribir cuenta como un producto distinto, y las filas con coma en el precio o sin cantidad se quedan fuera de la suma.', bueno: 'Ya se puede responder: lo que más vende es el sándwich. Se quitaron 27 repetidas, y 12 sin cantidad quedaron aparte para revisar.', grafico: 'Gráfico de barras de ventas por producto. ', despues: 'Cinco filas limpias, dos repetidas fuera y una apartada: no dice cuántos se vendieron.', revisar: 'revisar', titulo: 'Fernando C. · Video y automatización' },
  en: { pausa: 'Pause', sigue: 'Play', conSonido: 'Turn sound on', sinSonido: 'Mute', parar: 'Pause', seguir: 'Play',
    ordenar: 'Clean it all', lio: 'Back to the mess', antes: 'Eight rows of the sample. In red, what needs fixing before adding up.', malo: 'Each spelling counts as a different product, and rows with a comma in the price or no quantity are left out of the sum.', bueno: 'Now there is an answer: sandwiches sell best. 27 repeats were removed, and 12 rows with no quantity were set aside to check.', grafico: 'Bar chart of sales by product. ', despues: 'Five clean rows, two repeats removed and one set aside: it does not say how many were sold.', revisar: 'check', titulo: 'Fernando C. · Video and automation' },
};

/* 1. La ciudad: del día a la noche */
const seccion = document.querySelector('.dia'), dia = $('dia'), noche = $('noche');
let fondoActivo = !quieto, seVe = true, n = 0;
function fondo() {
  if (fondoActivo && seVe) {
    if (n < 1) dia.play().catch(() => {}); else dia.pause();
    if (n > 0) { if (noche.paused) { noche.currentTime = dia.currentTime; noche.play().catch(() => {}); } } else noche.pause();
  } else { dia.pause(); noche.pause(); }
  $('pausa').textContent = T[idioma][fondoActivo ? 'pausa' : 'sigue'];
  $('pausa').setAttribute('aria-label', $('pausa').textContent + (idioma === 'es' ? ' el video de fondo' : ' the background video'));
}
function alBajar() {
  const antes = n, r = seccion.getBoundingClientRect(), tramo = r.height - innerHeight;
  const p = tramo > 0 ? Math.min(1, Math.max(0, -r.top / tramo)) : 0;
  n = Math.min(1, Math.max(0, (p - .08) / .72));
  if (n === antes) return;
  seccion.style.setProperty('--n', n);
  seccion.style.setProperty('--t', Math.min(1, Math.max(0, (n - .3) / .16)));
  if ((n > 0) !== (antes > 0) || (n < 1) !== (antes < 1)) fondo();
}
addEventListener('scroll', alBajar, { passive: true });
addEventListener('resize', alBajar);
new IntersectionObserver(e => { seVe = e.at(-1).isIntersecting; fondo(); }).observe(seccion);
$('pausa').onclick = () => { fondoActivo = !fondoActivo; fondo(); };

/* 2. El gol: cada palabra se enciende cuando suena */
const FRASES = [
  { t: 'Mientras limpias un canal de riego,', en: 'While you clean an irrigation canal,', i: 0, p: [.09, .3, .68, .82, 1.04, 1.16] },
  { t: 'te llega un audio de papá.', en: 'you get a voice note from dad.', i: 1.46, p: [1.46, 1.76, 1.92, 2.1, 2.28, 2.44] },
  { t: 'Apenas se entiende lo que dice.', en: 'You can barely make out the words.', i: 3.1, p: [3.18, 3.66, 3.66, 3.98, 4.18, 4.28] },
  { t: '¡Gooooool!', en: 'Goal!', i: 6.3, p: [6.3], gol: true },
  { t: 'Lima acaba de meter un gol.', en: 'Lima has just scored.', i: 9.2, p: [10.36, 10.64, 11.1, 11.32, 11.52, 11.68] },
];
const clip = $('clip'), gol = $('gol');
/* la mesa de edición: el volumen de la voz está medido en el propio clip */
const ONDA = [14,98,65,66,82,74,77,38,50,52,59,52,74,52,64,48,40,26,49,51,65,46,45,56,39,50,38,40,29,26,9,8,16,15,25,29,29,39,32,26,31,25,37,33,30,21,23,17,4,5,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,51,67,65,70,72,73,90,77,92,93,92,97,87,83,84,100,98,99,94,97,97,77,39,44,26,30,22,33,61,64,72,66,87,73,64,69,100,77,65,52,34,39,20,26,18,40,67,65,75,67,40,16,100,64,65,39,28,43,47,21,27,22,11];
$('onda').append(...ONDA.map(v => { const e = document.createElement('s'); e.style.height = Math.max(4, v) + '%'; return e; }));
$('bloques').append(...FRASES.map((f, i) => { const e = document.createElement('u'), fin = Math.min(12, f.gol ? 8.6 : f.p.at(-1) + .3); e.textContent = f.t; e.style.left = f.i / 12 * 100 + '%'; e.style.width = (fin - f.i) / 12 * 100 + '%'; return e; }));
$('tiempo').oninput = e => { clip.currentTime = +e.target.value; };
let actual = -1, paradoPorMi = quieto;
function cantar() {
  const s = clip.currentTime;
  let k = FRASES.length - 1; while (k && s < FRASES[k].i) k--;
  const f = FRASES[k];
  if (k !== actual) {
    actual = k;
    $('frase').replaceChildren(...f.t.split(' ').flatMap(w => { const e = document.createElement('span'); e.textContent = w; return [e, ' ']; }));
    $('traduccion').textContent = idioma === 'en' ? f.en : '';
    gol.classList.toggle('estalla', !!f.gol);
  }
  $('pista').style.setProperty('--p', s / 12);
  if (document.activeElement !== $('tiempo') || !clip.paused) $('tiempo').value = s;
  [...$('bloques').children].forEach((e, i) => e.classList.toggle('viva', i === k));
  const dichas = f.p.filter(x => x <= s).length;
  [...$('frase').children].forEach((e, i) => { e.className = i === dichas - 1 ? 'ahora' : i < dichas ? 'dicha' : ''; });
}
function bucle() { cantar(); if (!clip.paused) requestAnimationFrame(bucle); }
function mandos() {
  $('sonido').textContent = T[idioma][clip.muted ? 'conSonido' : 'sinSonido'];
  $('parar').textContent = T[idioma][clip.paused ? 'seguir' : 'parar'];
}
clip.addEventListener('play', () => { mandos(); bucle(); });
clip.addEventListener('pause', mandos);
clip.addEventListener('volumechange', mandos);
clip.addEventListener('seeked', cantar);
$('sonido').onclick = () => { clip.muted = !clip.muted; if (!clip.muted) { clip.currentTime = 0; paradoPorMi = false; clip.play(); } };
$('parar').onclick = () => { paradoPorMi = !clip.paused; clip.paused ? clip.play() : clip.pause(); };
new IntersectionObserver(e => { if (e.at(-1).isIntersecting) { if (!paradoPorMi) clip.play().catch(() => {}); } else clip.pause(); }, { threshold: .35 }).observe(clip);
const pelicula = $('pelicula');
document.querySelectorAll('[data-seg]').forEach(b => { b.onclick = () => { pelicula.currentTime = +b.dataset.seg; pelicula.play().catch(() => {}); }; });
pelicula.addEventListener('play', () => { clip.muted = true; });

/* 3. Excel: ocho filas reales de la muestra */
const FILAS = [
  { a: 'north', x: '14px', r: '-1.1deg', antes: ['N1068', 'Apr 24, 2026', ' sandwich ', '10', '7,90', ''], b: ['N1068', '2026-04-24', 'Sandwich', '10', '$7.90', '$79.00'] },
  { a: 'north', x: '-10px', r: '.7deg', antes: ['N1124', '13/05/2026', 'SANDWICH', '8', '7.90', ''], b: ['N1124', '2026-05-13', 'Sandwich', '8', '$7.90', '$63.20'] },
  { a: 'center', x: '20px', r: '-.5deg', antes: ['C1117', '2026-05-25', 'Tea', '', '3.20', ''], b: ['C1117', '2026-05-25', 'Tea', '?', '$3.20', '*'], aparte: true },
  { a: 'north', x: '-4px', r: '1.2deg', antes: ['N1032', '27/01/2026', 'Cake', '11', '5.50', ''], b: ['N1032', '2026-01-27', 'Cake', '11', '$5.50', '$60.50'] },
  { a: 'north', x: '17px', r: '-.8deg', antes: ['N1124', '13/05/2026', 'SANDWICH', '8', '7.90', ''] },
  { a: 'south', x: '-14px', r: '.4deg', antes: ['S1135', 'Apr 13, 2026', 'TEA', '6', '3,20', ''], b: ['S1135', '2026-04-13', 'Tea', '6', '$3.20', '$19.20'] },
  { a: 'north', x: '8px', r: '-1.3deg', antes: ['N1032', '27/01/2026', 'Cake', '11', '5.50', ''] },
  { a: 'center', x: '-7px', r: '.9deg', antes: ['C1008', '16/01/2026', ' tea ', '7', '$3.20', ''], b: ['C1008', '2026-01-16', 'Tea', '7', '$3.20', '$22.40'] },
];
let limpio = false;
function pintarTabla() {
  let filas = FILAS.map((f, i) => ({ ...f, i }));
  if (limpio) filas = filas.filter(f => f.b).sort((p, q) => (p.aparte ? 1 : 0) - (q.aparte ? 1 : 0) || p.b[1].localeCompare(q.b[1]));
  $('filas').className = limpio ? '' : 'lio';
  $('filas').replaceChildren(...filas.map(f => {
    const tr = document.createElement('tr');
    tr.style.cssText = `--x:${f.x};--r:${f.r};view-transition-name:fila-${f.i}`;
    if (limpio && f.aparte) tr.className = 'aparte';
    [f.a, ...(limpio ? f.b : f.antes)].forEach((v, j) => {
      const td = document.createElement('td');
      td.textContent = v === '*' ? T[idioma].revisar : v;
      if (j === 0) td.className = 'arch'; else if (j > 3) td.className = 'n';
      if (j === 1 && !f.b) td.classList.add('mal');
      if (j && f.b && f.antes[j - 1] !== f.b[j - 1] && !(f.aparte && limpio)) td.classList.add(limpio ? 'bien' : 'mal');
      tr.append(td);
    });
    return tr;
  }));
  $('ordenar').textContent = T[idioma][limpio ? 'lio' : 'ordenar'];
  $('nota').textContent = T[idioma][limpio ? 'despues' : 'antes'];
  pintarReporte();
}
$('ordenar').onclick = () => {
  limpio = !limpio;
  if (document.startViewTransition && !quieto) document.startViewTransition(pintarTabla); else pintarTabla();
};

/* 3b. El reporte: 15 nombres mal escritos se juntan en 5 productos.
   [como estaba escrito, suma tal cual, suma ya limpia]; salen de los mismos archivos que se pueden descargar */
const VENTAS = [[' tea ', 534.4, 582.4], ['COFFEE', 922.5, 1215], ['Coffee', 351, 513], ['Sandwich', 821.6, 987.5], ['TEA', 265.6, 512], ['Cake', 731.5, 924], ['Juice', 580, 772], [' juice ', 528, 808], ['SANDWICH', 1192.9, 1469.4], ['Tea', 592, 739.2], [' cake ', 594, 836], [' sandwich ', 884.8, 1137.6], [' coffee ', 738, 913.5], ['CAKE', 803, 957], ['JUICE', 500, 600]];
const PRODUCTOS = ['Sandwich', 'Cake', 'Coffee', 'Juice', 'Tea'], TOPE = 3594.5, ALTO = 28, BLOQUE = 84;
const dinero = v => '$' + Math.round(v).toLocaleString('en-US');
const acumulado = {}, barras = [], pon = (clase, texto, y) => {
  const e = document.createElement('span'); e.className = clase; e.textContent = texto; e.style.setProperty('--y', y + 'px'); $('barras').append(e); return e;
};
VENTAS.forEach(([nombre, sucio, bien], i) => {
  const p = PRODUCTOS.findIndex(x => x.toLowerCase() === nombre.trim().toLowerCase());
  const b = pon('barra-v', '', 0), desde = acumulado[p] || 0; acumulado[p] = desde + bien;
  barras.push({ b, p, sucio: `translate(0,calc(${i * ALTO + 4}px*var(--k,1))) scale(${sucio / TOPE},.4)`, limpio: `translate(${desde / TOPE * 100}%,calc(${p * BLOQUE + 18}px*var(--k,1))) scale(${bien / TOPE},1)` });
  pon('rotulo sucio', `"${nombre}"`, i * ALTO);
  pon('valor sucio', dinero(sucio), i * ALTO).style.setProperty('--w', sucio / TOPE);
});
PRODUCTOS.forEach((n, p) => {
  pon('rotulo limpio', n, p * BLOQUE + 18);
  pon('valor limpio', dinero(acumulado[p]), p * BLOQUE + 18).style.setProperty('--w', acumulado[p] / TOPE);
});
$('barras').setAttribute('role', 'img');
const contando = new WeakMap();
function contar(e, hasta, formato) {
  const de = contando.get(e)?.v ?? hasta, turno = { v: de }, t0 = performance.now(); contando.set(e, turno);
  const paso = ahora => {
    if (contando.get(e) !== turno) return;
    const x = quieto || de === hasta ? 1 : Math.min(1, Math.max(0, (ahora - t0) / 700));
    turno.v = de + (hasta - de) * (1 - (1 - x) ** 3); e.textContent = formato(Math.round(turno.v));
    if (x < 1) requestAnimationFrame(paso);
  };
  paso(t0);
}
const entero = v => String(v);
function pintarReporte() {
  $('reporte').classList.toggle('ordenado', limpio);
  barras.forEach(o => { o.b.style.transform = o[limpio ? 'limpio' : 'sucio']; o.b.style.transitionDelay = o.p * 45 + 'ms'; });
  contar($('k-total'), limpio ? 12967 : 10039, dinero);
  contar($('k-prod'), limpio ? 5 : 15, entero);
  contar($('k-fuera'), limpio ? 12 : 138, entero);
  $('lectura').textContent = T[idioma][limpio ? 'bueno' : 'malo'];
  $('barras').setAttribute('aria-label', T[idioma].grafico + (limpio ? PRODUCTOS.map((n, p) => `${n} ${dinero(acumulado[p])}`) : VENTAS.map(([n, s]) => `${n.trim()} ${dinero(s)}`)).join(', '));
}

/* 3c. El bot: cifras de ejemplo, no son vistas reales */
const VISTAS = [
  { img: 1, es: 'El ejército de terracota', en: 'The Terracotta Army', v: [[8420, 2310, 1120], [9135, 2604, 1185], [9980, 2950, 1240]] },
  { img: 2, es: 'China tiene una sola hora', en: 'China has one time zone', v: [[41300, 6140, 1640], [45870, 6520, 1790], [48200, 6905, 1930]] },
  { img: 3, es: 'La ciudad que se muda', en: 'The city that is moving', v: [[17250, 3480, 5210], [18030, 3815, 5960], [19460, 4020, 6730]] },
];
let queNoche = 2, anotado = quieto;
const miles = v => idioma === 'en' ? v.toLocaleString('en-US') : v > 9999 ? v.toLocaleString('en-US').replace(',', '\u00a0') : String(v);
VISTAS.forEach((o, i) => {
  const tr = document.createElement('tr');
  tr.innerHTML = `<th scope="row"><img src="img/ep${o.img}.webp" alt="" width="56" height="56" loading="lazy"><span></span></th>` + '<td class="n"><b></b><small></small></td>'.repeat(3);
  o.tr = tr; $('vistas').append(tr);
  [...tr.children].forEach((c, j) => c.style.setProperty('--d', (i * 3 + j) * 90 + 'ms'));
});
function pintarNoche() {
  $('bot').classList.toggle('espera', !anotado);
  document.querySelectorAll('[data-noche]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.noche === queNoche));
  VISTAS.forEach(o => {
    o.tr.querySelector('span').textContent = o[idioma];
    o.tr.querySelectorAll('td').forEach((td, j) => {
      const v = o.v[queNoche][j], d = queNoche ? v - o.v[queNoche - 1][j] : 0;
      contar(td.children[0], v, miles);
      td.children[1].className = d < 0 ? 'baja' : '';
      td.children[1].textContent = d ? (d > 0 ? '+' : '\u2212') + Math.abs(d) : '';
    });
  });
}
document.querySelectorAll('[data-noche]').forEach(b => { b.onclick = () => { queNoche = +b.dataset.noche; pintarNoche(); }; });
new IntersectionObserver((e, o) => { if (e.at(-1).isIntersecting) { anotado = true; $('bot').classList.remove('espera'); o.disconnect(); } }, { threshold: .4 }).observe($('vistas'));
new IntersectionObserver(e => { if (e.at(-1).isIntersecting && !quieto) $('cuarto').play().catch(() => {}); else $('cuarto').pause(); }, { threshold: .3 }).observe($('cuarto'));

/* el gráfico ocupa todo el alto de su panel */
new ResizeObserver(([e]) => $('barras').style.setProperty('--k', Math.max(1, e.contentRect.height / 420).toFixed(3))).observe($('barras'));

/* 3d. La calle del final */
let calleActiva = !quieto, calleSeVe = false;
function calle() {
  if (calleActiva && calleSeVe) $('calle').play().catch(() => {}); else $('calle').pause();
  $('pausa-calle').textContent = T[idioma][calleActiva ? 'pausa' : 'sigue'];
  $('pausa-calle').setAttribute('aria-label', $('pausa-calle').textContent + (idioma === 'es' ? ' la calle animada' : ' the animated street'));
}
$('pausa-calle').onclick = () => { calleActiva = !calleActiva; calle(); };
new IntersectionObserver(e => { calleSeVe = e.at(-1).isIntersecting; calle(); }, { rootMargin: '200px' }).observe($('calle'));

/* 4. Idioma */
function ponerIdioma(nuevo) {
  idioma = nuevo;
  document.documentElement.lang = nuevo;
  document.title = T[nuevo].titulo;
  document.querySelectorAll('[data-en]').forEach(e => { e.dataset.es ??= e.textContent; e.textContent = e.dataset[nuevo]; });
  document.querySelectorAll('[data-alt-en]').forEach(e => { e.dataset.altEs ??= e.alt; e.alt = nuevo === 'en' ? e.dataset.altEn : e.dataset.altEs; });
  document.querySelectorAll('[data-idioma]').forEach(b => b.setAttribute('aria-pressed', b.dataset.idioma === nuevo));
  try { localStorage.setItem('idioma', nuevo); } catch {}
  actual = -1; cantar(); mandos(); pintarTabla(); pintarNoche(); fondo(); calle();
}
document.querySelectorAll('[data-idioma]').forEach(b => b.addEventListener('click', () => ponerIdioma(b.dataset.idioma)));
let guardado; try { guardado = localStorage.getItem('idioma'); } catch {}
ponerIdioma(guardado || (navigator.language.startsWith('es') ? 'es' : 'en'));
alBajar();
