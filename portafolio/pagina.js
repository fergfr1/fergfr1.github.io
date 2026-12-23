const $ = id => document.getElementById(id);
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
let idioma = 'es';
const T = {
  es: { pausa: 'Pausar', sigue: 'Mover', conSonido: 'Escuchar', sinSonido: 'Silenciar', parar: 'Pausar', seguir: 'Reproducir',
    ordenar: 'Ordenar todo', lio: 'Volver al lío', antes: 'Ocho filas. En rojo, lo que Excel no puede sumar u ordenar bien.', despues: 'Cinco filas limpias, dos repetidas fuera y una apartada: no dice cuántos se vendieron.', revisar: 'revisar', titulo: 'Fernando C. · Video y automatización' },
  en: { pausa: 'Pause', sigue: 'Play', conSonido: 'Turn sound on', sinSonido: 'Mute', parar: 'Pause', seguir: 'Play',
    ordenar: 'Clean it all', lio: 'Back to the mess', antes: 'Eight rows. In red, what Excel cannot add up or sort properly.', despues: 'Five clean rows, two repeats removed and one set aside: it does not say how many were sold.', revisar: 'check', titulo: 'Fernando C. · Video and automation' },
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
const pelicula = document.querySelector('.pelicula video');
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
}
$('ordenar').onclick = () => {
  limpio = !limpio;
  if (document.startViewTransition && !quieto) document.startViewTransition(pintarTabla); else pintarTabla();
};

/* 4. Idioma */
function ponerIdioma(nuevo) {
  idioma = nuevo;
  document.documentElement.lang = nuevo;
  document.title = T[nuevo].titulo;
  document.querySelectorAll('[data-en]').forEach(e => { e.dataset.es ??= e.textContent; e.textContent = e.dataset[nuevo]; });
  document.querySelectorAll('[data-idioma]').forEach(b => b.setAttribute('aria-pressed', b.dataset.idioma === nuevo));
  try { localStorage.setItem('idioma', nuevo); } catch {}
  actual = -1; cantar(); mandos(); pintarTabla(); fondo();
}
document.querySelectorAll('[data-idioma]').forEach(b => b.addEventListener('click', () => ponerIdioma(b.dataset.idioma)));
let guardado; try { guardado = localStorage.getItem('idioma'); } catch {}
ponerIdioma(guardado || (navigator.language.startsWith('es') ? 'es' : 'en'));
alBajar();
