// Número de WhatsApp con código de país y sin signos.
const WHATSAPP = '51986211208'
const $ = s => document.querySelector(s), foto = n => `img2/${n}.webp`, S = n => 'S/ ' + n
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches

// Negocios de ejemplo. t: tamaño del nombre (cqw). c: fondo, tinta, botón, texto del botón. modo: carta suma, cita elige uno.
const W = {
  punta: { n: 'Punta Sal', tipo: 'Cebichería', de: 'cebichería', f: 'Bagel', t: 21.9, img: 'r1', cab: 'r2', c: ['#fff6e6', '#1c1713', '#ff6a4d', '#1a0c08'], sala: '#0e1512', nav: ['Carta', 'Reservas', 'Delivery'], lema: 'Cebiche del día, hasta las 4 p. m.', b: 'Ver la carta', modo: 'carta', envia: 'Enviar pedido', l: [['Cebiche clásico', 38, 'r0'], ['Tartar de atún', 36, 'r6'], ['Fuente para compartir', 64, 'r4']], cuenta: 'El cliente elige sus platos, ve el total y te llega el pedido completo.' },
  molienda: { n: 'Molienda', tipo: 'Café', de: 'café', f: 'Young', t: 21, img: 'c7', cab: 'c5', c: ['#f3e7cf', '#1f3a2c', '#e8a15c', '#1f1409'], sala: '#16291f', nav: ['Café', 'Tienda', 'Local'], lema: 'Tostamos los martes. Tomas fresco toda la semana.', b: 'Pedir para recoger', modo: 'carta', envia: 'Pedir para recoger', l: [['Café helado con leche', 14, 'c6'], ['Dulces del mostrador', 9, 'k1']], h: ['8:15', '8:30', '8:45'], ht: 'Lo recojo a las', cuenta: 'Arma su café en el camino y pasa a recogerlo a la hora que eligió.' },
  norte: { n: 'Fuerza Norte', tipo: 'Gimnasio', de: 'gimnasio', f: 'Anton', t: 17.85, img: 'g5', cab: 'g1', c: ['#101311', '#ffffff', '#d9ff43', '#0b0d05'], sala: '#0a0c0b', nav: ['Clases', 'Planes', 'Sede'], lema: '', b: 'Separar clase de prueba', modo: 'cita', envia: 'Separar mi clase', l: [['Movilidad', '50 min', 'g4'], ['Funcional', '45 min', 'g6']], h: ['7:00', '18:30', '20:00'], ht: 'Hoy a las', cuenta: 'Ve los horarios y separa su clase con dos toques. Tú confirmas el cupo.' },
  bar: { n: 'Medianoche', tipo: 'Bar', de: 'bar', f: 'Lime', t: 13.4, img: 'b7', cab: 'b6', c: ['#1d0a2b', '#ffd9ef', '#ff5fb4', '#22031a'], sala: '#170522', nav: ['Tragos', 'Música', 'Mesas'], lema: 'Jueves de salsa. Viernes de vinilo. Sábado hasta las 3.', b: 'Reservar una mesa', modo: 'cita', envia: 'Reservar mesa', l: [['Mesa junto a la barra', 'Para 2', 'b4'], ['Mesa del salón', 'Para 4'], ['Rincón de los amigos', 'Para 8']], h: ['8 p. m.', '9 p. m.', '10 p. m.'], ht: 'Hoy a las', cuenta: 'Reserva sin llamar en pleno ruido. Te llega la mesa, la hora y cuántos son.' },
  filo: { n: 'Filo', tipo: 'Barbería', de: 'barbería', f: 'Abril', t: 31.4, img: 'p6', cab: 'p0', c: ['#efe4d2', '#3a1410', '#8c1f14', '#ffffff'], sala: '#2a120e', nav: ['Cortes', 'Barberos', 'Citas'], lema: 'Corte, barba y toalla caliente. Con cita o sin cita.', b: 'Elegir mi hora', modo: 'cita', envia: 'Pedir mi cita', l: [['Corte', 'S/ 30', 'p7'], ['Corte y secado', 'S/ 40', 'p2'], ['Arreglo de barba', 'S/ 25', 'p5']], h: ['11:00', '12:30', '17:30', '19:15'], ht: 'Hoy a las', cuenta: 'Te piden el corte y la hora en un solo mensaje. Tú confirmas y listo.' },
  amapola: { n: 'Amapola', tipo: 'Florería', de: 'florería', f: 'Gloock', t: 23.2, img: 'f0', cab: 'f1', c: ['#f7ead6', '#5a1d10', '#c9371c', '#ffffff'], sala: '#3c1a10', nav: ['Ramos', 'Eventos', 'Envíos'], lema: 'Ramos que salen hoy mismo.', b: 'Armar un ramo', modo: 'carta', envia: 'Encargar', l: [['Hortensias y peonías', 120, 'f4'], ['Arreglo de campo', 95, 'f5'], ['Ramo pequeño', 60, 'f7']], cuenta: 'Elige el ramo por foto y precio, sin pedirte el catálogo por chat.' },
  miga: { n: 'Miga', tipo: 'Pastelería', de: 'pastelería', f: 'Shri', t: 24.3, img: 'k6', cab: 'k0', c: ['#ffe3e8', '#7a1231', '#7a1231', '#ffffff'], sala: '#4a0c20', nav: ['Vitrina', 'Tortas', 'Pedidos'], lema: 'Recién salidas a las 8 y a las 4.', b: 'Encargar una torta', modo: 'carta', envia: 'Encargar', l: [['Torta de chocolate', 85, 'k2'], ['Torta de mango', 90, 'k3'], ['Torta de frambuesa', 80, 'k7']], h: ['Mañana', 'Viernes', 'Sábado'], ht: 'La recojo el', cuenta: 'Encarga su torta con el día de entrega. Nada de apuntar en papelitos.' },
  patitas: { n: 'Patitas', tipo: 'Veterinaria', de: 'veterinaria', f: 'Lilita', t: 25.6, img: 'd4', cab: 'd0', c: ['#ffffff', '#0b1d5c', '#1746d1', '#ffffff'], sala: '#0b1d5c', nav: ['Consultas', 'Baños'], lema: 'Consultas, vacunas y baños con cita.', b: 'Pedir una cita', modo: 'cita', envia: 'Pedir cita', l: [['Vacunas', 'S/ 50', 'd2'], ['Baño y corte', 'S/ 45', 'd5'], ['Consulta', 'S/ 60']], h: ['10:00', '11:30', '16:00'], ht: 'Mañana a las', cuenta: 'Pide su cita y te dice para qué viene antes de llegar.' },
  palma: { n: 'Casa Palma', tipo: 'Hotel', de: 'hotel', f: 'Ital', t: 19.2, img: 'h0', cab: 'h5', c: ['#fbf7f3', '#2a1c4d', '#2a1c4d', '#ffffff'], sala: '#1f153a', nav: ['Cuartos', 'Piscina', 'Llegar'], lema: 'Ocho cuartos, una piscina y el mar a dos cuadras.', b: 'Ver fechas', modo: 'cita', envia: 'Consultar fechas', l: [['Cuarto doble', 'S/ 220', 'h1'], ['Cuarto con patio', 'S/ 260', 'h3'], ['Suite', 'S/ 340', 'h6']], h: ['Este fin de semana', 'La otra semana'], ht: 'Para', cuenta: 'El huésped elige cuarto y fecha antes de escribirte.' },
  brasa: { n: 'Brasa Brava', tipo: 'Parrilla', de: 'parrilla', f: 'Alfa', t: 14.7, img: 'r7', cab: 'r13', c: ['#230906', '#ffdcc4', '#ff5a1f', '#1a0503'], sala: '#1a0503', nav: ['Cortes', 'Parrilla', 'Mesas'], lema: '', b: 'Separar mi mesa', modo: 'carta', envia: 'Enviar pedido', l: [['Bife ancho', 78, 'r10'], ['Lomo para dos', 124, 'r11']], cuenta: 'Los cortes con foto y precio, listos para pedir a la mesa o a la casa.' }
}
const K = Object.keys(W)
const web = (k, vivo) => { const x = W[k]; return `<div class="web w-${k}" ${vivo ? `role="img" aria-label="Página de ejemplo de ${x.n}, ${x.de}"` : 'aria-hidden="true"'} style="--fm:${x.f};--t:${x.t}cqw;--bt:${x.c[2]};--bs:${x.c[3]}"><img src="${foto(x.img)}" alt="" ${vivo ? '' : 'decoding="async"'}><i></i><span class="nav">${x.nav.map(n => `<span>${n}</span>`).join('')}</span><span class="dicho">${x.lema ? `<span>${x.lema}</span>` : ''}<b>${x.b}</b></span><strong>${x.n}</strong></div>` }

// Muro de la portada
const COL = [['punta', 'miga', 'norte', 'palma', 'filo'], ['patitas', 'bar', 'amapola', 'brasa', 'molienda']]
$('#muro').innerHTML = COL.map(c => `<div class="col">${[0, 1].map(v => c.map(k => `<button type="button" data-ir="${k}" ${v ? 'tabindex="-1" aria-hidden="true"' : `aria-label="Ver el ejemplo de ${W[k].de}"`}>${web(k)}</button>`).join('')).join('')}</div>`).join('')
$('#pausa').onclick = () => { const p = $('#muro').classList.toggle('para'); $('#pausa').textContent = p ? 'Reanudar movimiento' : 'Pausar movimiento' }
new IntersectionObserver(x => $('#muro').classList.toggle('fuera', !x[0].isIntersecting)).observe($('#muro'))

// Ejemplos
let k = 'punta', elegido = false, e = {}
const nuevo = () => ({ n: {}, uno: -1, h: '' })
const total = () => W[k].l.reduce((s, p, i) => s + p[1] * (e.n[i] || 0), 0)
const listo = () => { const x = W[k]; return (x.modo === 'carta' ? total() > 0 : e.uno >= 0) && (!x.h || e.h) }
function telefono(arriba) {
  const x = W[k], p = $('#pantalla'), y = p.scrollTop, carta = x.modo === 'carta', ok = listo()
  const falta = (carta ? !total() : e.uno < 0) ? 'Elige una opción' : 'Elige cuándo'
  p.innerHTML = `<div class="mini"><header class="${x.n.length > 9 && !x.n.includes(' ') ? 'largo' : ''}" style="background-image:url(${foto(x.cab)})"><h3>${x.n}</h3></header><div class="cuerpo">${x.l.map((q, i) => carta
    ? `<div class="fila">${q[2] ? `<img src="${foto(q[2])}" alt="">` : ''}<div><b>${q[0]}</b><span>${S(q[1])}</span></div><div class="mas">${e.n[i] ? `<button type="button" data-menos="${i}" aria-label="Quitar ${q[0]}">−</button><output>${e.n[i]}</output>` : ''}<button type="button" data-mas="${i}" aria-label="Agregar ${q[0]}">+</button></div></div>`
    : `<button type="button" class="fila" data-uno="${i}" aria-pressed="${e.uno === i}">${q[2] ? `<img src="${foto(q[2])}" alt="">` : ''}<div><b>${q[0]}</b><span>${q[1]}</span></div></button>`).join('')}${x.h ? `<h4>${x.ht}</h4><div class="horas">${x.h.map(h => `<button type="button" data-h="${h}" aria-pressed="${e.h === h}">${h}</button>`).join('')}</div>` : ''}</div><button type="button" class="envia" data-envia ${ok ? '' : 'disabled'}><span>${ok ? x.envia : falta}</span>${carta && total() ? `<span>${S(total())}</span>` : ''}</button></div>`
  p.scrollTop = arriba ? 0 : y
}
const recado = () => { const x = W[k]; return x.modo === 'carta' ? 'Hola, quiero:\n' + x.l.map((q, i) => e.n[i] ? `${e.n[i]} × ${q[0]}\n` : '').join('') + `Total: ${S(total())}` + (e.h ? `\n${x.ht}: ${e.h}` : '') : `Hola. ${x.envia}: ${x.l[e.uno][0]} (${x.l[e.uno][1]}).\n${x.ht} ${x.ht === 'Para' ? e.h[0].toLowerCase() + e.h.slice(1) : e.h}`.replace(/([^.])$/, '$1.') }
$('#pantalla').onclick = ev => {
  const b = ev.target.closest('button'); if (!b) return; const d = b.dataset, r = Object.keys(d).map(q => `[data-${q}="${d[q]}"]`).join('')
  if ('envia' in d) { $('#pantalla').innerHTML = `<div class="llega"><header>WhatsApp de ${W[k].n}<small>Así le llega al dueño</small></header><p class="g">${recado()}</p><p>Todo en un solo mensaje. El dueño confirma y cobra como siempre.</p><button type="button" data-volver>Volver a la página</button></div>`; $('[data-volver]').focus({ preventScroll: true }); return }
  if ('volver' in d) { e = nuevo(); telefono(1); $('#pantalla').focus({ preventScroll: true }); return }
  if ('mas' in d) e.n[d.mas] = (e.n[d.mas] || 0) + 1; else if ('menos' in d) e.n[d.menos]--; else if ('uno' in d) e.uno = +d.uno; else if ('h' in d) e.h = d.h
  telefono(); ($('#pantalla ' + r) || $('#pantalla')).focus({ preventScroll: true })
}
$('#elige').innerHTML = K.map(q => `<button type="button" data-k="${q}">${W[q].tipo}</button>`).join('')
function pon(q, suyo) {
  k = q; e = nuevo(); const x = W[k], s = $('#ejemplos').style
  if (suyo) { elegido = true; $('#cual').textContent = x.de; $('#tipo').value = x.tipo; history.replaceState(null, '', '?rubro=' + k + location.hash); escribir(); sumar() }
  s.setProperty('--sala', x.sala); s.setProperty('--fp', x.c[0]); s.setProperty('--ti', x.c[1]); s.setProperty('--bt', x.c[2]); s.setProperty('--bs', x.c[3]); s.setProperty('--fm', x.f)
  const g = $('#grande'), n = document.createElement('div'); n.className = 'capa'; n.innerHTML = web(k, 1)
  ;[...g.children].slice(0, -1).forEach(c => c.remove()); const antes = g.lastElementChild; g.append(n)
  if (antes) { antes.setAttribute('aria-hidden', 'true'); if (quieto) antes.remove(); else n.animate([{ clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0)' }], { duration: 620, easing: 'cubic-bezier(.65,0,.15,1)' }).finished.then(() => antes.remove(), () => {}) }
  $('#cuenta').textContent = x.cuenta; telefono(1)
  document.querySelectorAll('#elige button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k))
}
$('#elige').onclick = ev => { const b = ev.target.closest('button'); if (b && b.dataset.k !== k || b && !elegido) pon(b.dataset.k, 1) }
$('#muro').onclick = ev => { const b = ev.target.closest('[data-ir]'); if (b) { pon(b.dataset.ir, 1); $('#ejemplos').scrollIntoView() } }
$('#grande').onclick = () => { if (innerWidth <= 1000) $('.celular').scrollIntoView({ block: 'center' }); if (!quieto) $('.celular').animate([{ transform: 'none' }, { transform: 'scale(1.035)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }) }
// Botón fijo del celular: se esconde donde ya hay otro o donde taparía algo
const tapa = new Set(), ojo = new IntersectionObserver(l => { l.forEach(x => tapa[x.isIntersecting ? 'add' : 'delete'](x.target)); $('#fijo').classList.toggle('ve', !tapa.size) })
;['.acciones', '.celular', '.chat', '.taller', '#precios', '#contacto'].forEach(q => ojo.observe($(q)))

// Contacto
const QUIERO = ['Página web', 'Logo y colores', 'Carta y tarjetas', 'Asistente de WhatsApp']
$('#quiero').innerHTML = QUIERO.map((q, i) => `<label><input type="checkbox" value="${q}" ${i ? '' : 'checked'}>${q}</label>`).join('')
const mensaje = () => { const n = $('#nombre').value.trim(), t = $('#tipo').value.trim(), q = [...document.querySelectorAll('#quiero :checked')].map(i => i.value[0].toLowerCase() + i.value.slice(1)); return `Hola, Fernando. Te escribo por ${n || 'mi negocio'}${t ? ` (${t.toLowerCase()})` : ''}.${q.length ? `\nNecesito: ${q.join(', ')}.` : ''}` }
function escribir() { $('#mensaje').textContent = mensaje() }
const marcaQ = l => l.forEach(q => { $(`#quiero [value="${q}"]`).checked = true })
$('#form').addEventListener('input', escribir)
$('#form').addEventListener('submit', ev => { ev.preventDefault(); window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje())}`, '_blank', 'noopener'); $('#estado').textContent = 'Se abrió WhatsApp con tu mensaje. Revísalo y envíalo desde ahí.' })

// Precios: se elige una página, una marca y el asistente. Cambiar aquí y en index.html
const PRECIOS = { sencilla: ['Página sencilla', 450, 'web'], pedidos: ['Página con pedidos o citas', 790, 'web'], logo: ['Logo y colores', 200, 'marca'], completa: ['Logo, carta y tarjetas', 380, 'marca'], asistente: ['Asistente de WhatsApp', 0, 'bot'] }
const lleva = new Set(['sencilla'])
function sumar() {
  const l = Object.keys(PRECIOS).filter(o => lleva.has(o)), t = l.reduce((s, o) => s + PRECIOS[o][1], 0), bot = lleva.has('asistente')
  document.querySelectorAll('[data-op]').forEach(b => b.setAttribute('aria-pressed', lleva.has(b.dataset.op)))
  $('#lleva').textContent = l.length ? l.map(o => PRECIOS[o][0] + (PRECIOS[o][1] || !t ? '' : ' (a cotizar)')).join(' + ') : 'Todavía no eliges nada'
  $('#cuantos').textContent = l.length === 1 ? '1 servicio' : `${l.length} servicios`
  $('#desde').textContent = t ? `Desde S/\u00a0${t}` : bot ? 'A cotizar' : 'Toca una opción'
  const giro = elegido ? ` para mi negocio (${W[k].de})` : ''
  $('#cotiza').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola, Fernando. Quiero una cotización${giro}${l.length ? ':\n' + l.map(o => `- ${PRECIOS[o][0]} (${PRECIOS[o][1] ? 'desde ' + S(PRECIOS[o][1]) : 'a cotizar'})`).join('\n') : '.'}`)}`
}
$('#opciones').onclick = ev => {
  const b = ev.target.closest('[data-op]'); if (!b) return; const o = b.dataset.op, estaba = lleva.has(o)
  Object.keys(PRECIOS).forEach(x => PRECIOS[x][2] === PRECIOS[o][2] && lleva.delete(x)); if (!estaba) lleva.add(o)
  const q = { 'Página web': lleva.has('sencilla') || lleva.has('pedidos'), 'Logo y colores': lleva.has('logo') || lleva.has('completa'), 'Carta y tarjetas': lleva.has('completa'), 'Asistente de WhatsApp': lleva.has('asistente') }
  Object.keys(q).forEach(x => { $(`#quiero [value="${x}"]`).checked = q[x] }); escribir(); sumar()
}
const pide = new URLSearchParams(location.search).get('rubro'), OTROS = { resto: 'punta', cafe: 'molienda', gym: 'norte', barber: 'filo' }
const inicial = K.includes(pide) ? pide : Object.hasOwn(OTROS, pide) ? OTROS[pide] : ''
pon(inicial || 'punta', !!inicial); escribir(); sumar()

// Asistente de prueba: respuestas escritas a mano, todo ocurre en esta página
const FR = ['¿Qué tienen hoy?', '¿Hasta qué hora atienden?', 'Quiero una mesa para 4', '¿Dónde quedan?', 'Prefiero hablar con alguien']
let mesa = null, turno = 0
const plano = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
function responde(t) {
  const p = plano(t), tiene = r => r.test(p)
  if (tiene(/hablar|persona|alguien|humano|duen|encargad|reclamo|queja/)) { mesa = null; return 'Claro. Le paso tu mensaje a Rosa, la encargada. Te responde por este mismo chat.' }
  if (tiene(/alerg|gluten|celiac|intoleran|embaraz/)) return 'Con eso prefiero no equivocarme. Le aviso a Rosa para que te lo confirme con la cocina.'
  if (tiene(/mesa|reserv/)) { const n = p.match(/\d+/); mesa = { n: n && n[0] }; return mesa.n ? `Claro, mesa para ${mesa.n}. ¿Para qué día y a qué hora?` : 'Claro. ¿Para cuántas personas?' }
  if (mesa) {
    if (tiene(/cancel|olvid|ya no/)) { mesa = null; return 'Listo, no anoto la mesa. ¿Te ayudo con algo más?' }
    if (!mesa.n) { const n = p.match(/\d+/); if (n) { mesa.n = n[0]; return `Mesa para ${mesa.n}. ¿Para qué día y a qué hora?` } return '¿Cuántas personas serán? Dímelo en número.' }
    if (tiene(/\d|hoy|manana|lunes|martes|miercoles|jueves|viernes|sabado|domingo|noche|tarde/)) { const r = `Anotado: mesa para ${mesa.n}, ${t.trim().replace(/[.!]+$/, '').toLowerCase()}. Le aviso a Rosa y ella te confirma por aquí.`; mesa = null; return r }
  }
  if (tiene(/hora|abiert|abren|cierr|atiend/)) return 'Hoy atendemos hasta las 4 p. m. De martes a domingo abrimos a las 11 a. m.'
  if (tiene(/donde|direcci|ubic|llegar|quedan/)) return 'Estamos en Barranco, a dos cuadras del parque. ¿Te mando el mapa?'
  if (tiene(/deliver|envi|domicilio/)) return 'Sí, llevamos a Barranco, Miraflores y Surco. ¿Qué te gustaría pedir?'
  if (tiene(/pag|yape|plin|tarjeta|efectivo/)) return 'Puedes pagar con Yape, Plin, tarjeta o efectivo.'
  if (tiene(/carta|menu|tienen|plato|preci|cuest|cebiche|ceviche|vale/)) return 'Hoy tenemos:\nCebiche clásico, S/ 38\nTartar de atún, S/ 36\nFuente para compartir, S/ 64'
  if (tiene(/graci|chau|adios/)) return 'A ti. Te esperamos.'
  if (tiene(/^(hola|buen)/)) return 'Hola, soy el asistente de Punta Sal. Puedo contarte de la carta, el horario o anotar una mesa.'
  if (tiene(/^si\b/)) return 'Perfecto. Te lo mando en un momento.'
  return 'Eso prefiero que te lo responda una persona. Ya le avisé a Rosa y te escribe por aquí.'
}
const burbuja = (t, c) => { const d = document.createElement('p'); d.className = c; d.textContent = t; $('#hilo').append(d); $('#hilo').scrollTop = 1e6; return d }
function manda(t) { t = t.trim(); if (!t) return; burbuja(t, 'yo'); const r = responde(t); const d = burbuja('Escribiendo…', 'el espera'); setTimeout(() => { d.textContent = r; d.classList.remove('espera'); $('#hilo').scrollTop = 1e6 }, quieto ? 0 : 750) }
$('#frases').innerHTML = FR.map(f => `<button type="button">${f}</button>`).join('')
$('#frases').onclick = ev => { if (ev.target.matches('button')) manda(ev.target.textContent) }
$('#escribe').onsubmit = ev => { ev.preventDefault(); manda($('#dice').value); $('#dice').value = '' }
burbuja('Hola, soy el asistente de Punta Sal. ¿En qué te ayudo?', 'el')
;['¿Aceptan Yape?', 'Quiero una mesa para 4'].forEach(t => { burbuja(t, 'yo'); burbuja(responde(t), 'el') })

// Sección «¿No tienes nada?»
const marca = { nombre: 'Doña Carmen', estilo: 'casero', simbolo: 'olla', lista: [['Lomo saltado', 28], ['Ají de gallina', 24], ['Arroz con pollo', 22], ['Chicha morada', 8]] }
const LISTAS = { olla: marca.lista, taza: [['Café pasado', 8], ['Capuchino', 12], ['Torta del día', 14], ['Jugo de naranja', 10]], copa: [['Pisco sour', 28], ['Chilcano', 24], ['Cerveza', 14], ['Piqueo', 38]], pesa: [['Clase suelta', 20], ['Mes completo', 120], ['Tres meses', 300], ['Evaluación', 30]], tijera: [['Corte', 30], ['Corte y barba', 45], ['Tinte', 80], ['Peinado', 40]], hoja: [['Ensalada', 24], ['Jugo verde', 14], ['Bowl de quinua', 28], ['Infusión', 8]] }
const EST = { casero: ['Casero', 'Young', '#5a1f3d', '#f8e8dc'], fuerte: ['Fuerte', 'Anton', '#17191b', '#f2c500'], alegre: ['Alegre', 'Capra', '#0f6b57', '#fff1e2'], nocturno: ['Nocturno', 'Neon', '#241d5c', '#ffb3a8'] }
const SIM = { olla: 'Olla', taza: 'Taza', copa: 'Copa', pesa: 'Pesa', tijera: 'Tijera', hoja: 'Hoja' }
let mesa3
const marcar = () => { $('#nada').dataset.estilo = marca.estilo; document.querySelectorAll('[data-e]').forEach(b => b.setAttribute('aria-pressed', b.dataset.e === marca.estilo)); document.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === marca.simbolo)) }
$('#estilos').innerHTML = Object.keys(EST).map(k => `<button type="button" data-e="${k}" style="--a:${EST[k][2]};--b:${EST[k][3]};font-family:${EST[k][1]}">${EST[k][0]}</button>`).join('')
$('#simbolos').innerHTML = Object.keys(SIM).map(k => `<button type="button" data-s="${k}" aria-label="${SIM[k]}"><canvas width="90" height="90"></canvas></button>`).join('')
marcar()
const viste = si => { mesa3?.pintar(si); $('#alterna').textContent = si ? 'Ver sin diseño' : 'Ver con diseño' ; $('#alterna').dataset.si = si ? 1 : '' }
async function abreMesa() {
  await Promise.all([...Object.values(EST).map(x => x[1]), '650 20px Hanken'].map(f => document.fonts.load(f.includes('px') ? f : `20px ${f}`, 'Ññáé')))
  await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'mesa.js'; s.onload = ok; s.onerror = no; document.head.append(s) })
  document.querySelectorAll('[data-s]').forEach(b => { const g = b.firstChild.getContext('2d'); g.scale(.9, .9); g.fillStyle = g.strokeStyle = '#15181a'; g.lineCap = g.lineJoin = 'round'; Mesa.SIMBOLOS[b.dataset.s](g) })
  mesa3 = Mesa.crear($('#mesa'), marca); window.mesa3 = mesa3
  new IntersectionObserver((x, o) => { if (x[0].isIntersecting) { o.disconnect(); setTimeout(() => viste(true), quieto ? 0 : 700) } }, { threshold: .45 }).observe($('#mesa'))
}
new IntersectionObserver((x, o) => { if (x[0].isIntersecting) { o.disconnect(); abreMesa().catch(() => { $('.escenario').hidden = true; $('.taller').classList.add('sola') }) } }, { rootMargin: '900px' }).observe($('#nada'))
let tm
$('#marca').addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { marca.nombre = $('#marca').value.trim() || 'Tu negocio'; mesa3?.cambia(marca); if (!$('#alterna').dataset.si) viste(true) }, 90) })
$('#mando').addEventListener('click', ev => { const b = ev.target.closest('[data-e],[data-s]'); if (!b) return; if (b.dataset.e) marca.estilo = b.dataset.e; else { marca.simbolo = b.dataset.s; marca.lista = LISTAS[b.dataset.s] } marcar(); mesa3?.cambia(marca); mesa3?.pintar(true, true); $('#alterna').textContent = 'Ver sin diseño'; $('#alterna').dataset.si = 1 })
$('#alterna').onclick = () => viste(!$('#alterna').dataset.si)
document.querySelectorAll('[data-gira]').forEach(b => b.onclick = () => mesa3?.gira(+b.dataset.gira))
$('#mando').addEventListener('submit', ev => { ev.preventDefault(); marcaQ(['Logo y colores', 'Carta y tarjetas']); if ($('#marca').value.trim() && $('#marca').value !== 'Doña Carmen') $('#nombre').value = $('#marca').value.trim(); escribir(); $('#contacto').scrollIntoView() })
