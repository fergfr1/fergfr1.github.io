const CAFES={
 colina:{color:'#087d3a',sobre:'#fff',n:'Finca Colina Soñada',r:'Ayacucho',lugar:'La Mar, Ayacucho',p:'Isaías Lagos',alt:'1700 m',v:'Bourbon',s:'Azúcar morena, manzana verde y durazno',img:'img/colina.webp'},
 paraiso:{color:'#24a9be',sobre:'#2b0a28',n:'Finca El Paraíso',r:'Puno',lugar:'Sandia, Puno',p:'Clinton Apaza',alt:'1920 m',v:'Bourbon',s:'Durazno, manzana verde y azúcar morena',img:'img/paraiso.webp'},
 timbuyacu:{color:'#f4663d',sobre:'#2b0a28',n:'Finca Timbuyacu',r:'Amazonas',lugar:'Rodríguez de Mendoza, Amazonas',p:'Alfonso Tejada',alt:'1700 m',v:'Caturra y Catuai',s:'Caramelo, naranja y manzana verde',img:'img/timbuyacu.webp'}};
const MOLIENDAS=['Grano entero','Para filtrado','Para prensa francesa','Para moka italiana','Para espresso','Para cafetera eléctrica'];
// Recetas generales de ejemplo: Origen debe poner las suyas.
const RECETAS={
 'Filtrado':{cafe:'15 g',agua:'240 ml',mol:'Media',t:'3:00',pasos:[[0,'Moja el café con 40 ml y espera'],[35,'Vierte en círculos hasta 150 ml'],[75,'Completa los 240 ml'],[180,'Listo, sirve']]},
 'Prensa francesa':{cafe:'18 g',agua:'270 ml',mol:'Gruesa',t:'4:00',pasos:[[0,'Vierte toda el agua y revuelve'],[30,'Tapa sin bajar el émbolo'],[230,'Baja el émbolo despacio'],[240,'Listo, sirve']]},
 'Moka':{cafe:'Llena el filtro',agua:'Bajo la válvula',mol:'Media fina',t:'4:00',pasos:[[0,'Fuego bajo, tapa abierta'],[150,'Atento: empieza a salir'],[210,'Retira del fuego cuando burbujee'],[240,'Listo, sirve']]}};
const fam=(ops,f)=>Object.fromEntries(ops.map(o=>[o,f(o)]));
const MERCH={
 termo:{n:'Termo Origen',precio:170,que:'Color',ops:['Celeste','Crema','Negro','Rosado'],tono:{Celeste:'#b9d3dc',Crema:'#f1d2a6',Negro:'#2a2426',Rosado:'#ecb9a4'},fotos:{Celeste:'img/termo-celeste.webp',Crema:'img/termo-crema.webp',Negro:'img/termo.webp',Rosado:'img/termo-rosado.webp'},corto:'710 ml, en cuatro colores',largo:'Guarda 710 ml. Tráelo a cualquiera de nuestros locales y paga 15% menos en todas las bebidas con café.'},
 vaso:{n:'Vaso Origen',precio:78,que:'Color',ops:['Negro','Blanco'],tono:{Negro:'#2a2426',Blanco:'#f0e4d0'},fotos:{Negro:'img/vaso.webp',Blanco:'img/vaso-blanco.webp'},corto:'350 ml, para llevar',largo:'Guarda 350 ml. Tráelo a cualquiera de nuestros locales y paga 15% menos en todas las bebidas con café.'},
 polo:{n:'Polo Origen',precio:50,que:'Talla',ops:['XS','S','M','L','XL'],fotos:{},img:'img/polo-espalda.webp',otra:'img/polo.webp',corto:'«Un buen café no ocurre por accidente»',largo:'De algodón, con la ilustración estampada en serigrafía en la espalda y el logo en el pecho. «Un buen café no ocurre por accidente».'}};
const PROD={...Object.fromEntries(Object.entries(CAFES).map(([k,x])=>[k,{...x,precio:45,ops:MOLIENDAS,fotos:{}}])),...MERCH};
const foto=(k,o)=>PROD[k].fotos[o]||PROD[k].img;
// Tarifa comprobada en su carrito el 24 dic 2026 para Lima Metropolitana: 1 a 4 productos S/ 15; 5 y 6, S/ 20; 8, S/ 25; 12, S/ 35.
const envio=n=>15+5*Math.max(0,Math.ceil((n-4)/2));
const suma=()=>Object.entries(carro).reduce((a,[k,v])=>a+v*PROD[k.split('|')[0]].precio,0);
const $=(s,d=document)=>d.querySelector(s),$$=(s,d=document)=>[...d.querySelectorAll(s)];
const url=new URLSearchParams(location.search).get('c');let cafe=CAFES[url]?url:'paraiso',lado=document.querySelector('.ficha')?'b':'a',metodo='Filtrado',seg=0,reloj=null;
let carro={};try{const g=JSON.parse(localStorage.getItem('origen-maqueta')||'{}');for(const[k,v]of Object.entries(g)){const[c,m]=k.split('|');if(PROD[c]?.ops.includes(m)&&Number.isInteger(v)&&v>0&&v<100)carro[k]=v}}catch{}
const guarda=()=>{try{localStorage.setItem('origen-maqueta',JSON.stringify(carro))}catch{}};
const cant=()=>Object.values(carro).reduce((a,b)=>a+b,0);
function agrega(c,m,n=1,abre=true){const k=c+'|'+m;carro[k]=(carro[k]||0)+n;guarda();pintaCarro();if(abre&&!$('.carro').open)$('.carro').showModal()}
const lineas=()=>Object.entries(carro).map(([k,v])=>{const[c,m]=k.split('|'),x=PROD[c];return`<li><img src="${foto(c,m).replace(".webp","-s.webp")}" alt=""><div><strong>${x.n}</strong><small>${m}${CAFES[c]?', 250 g':''}</small><div class="q"><button type="button" data-q="${k}" data-d="-1" aria-label="Quitar uno de ${x.n}, ${m}">−</button><b>${v}</b><button type="button" data-q="${k}" data-d="1" aria-label="Agregar uno de ${x.n}, ${m}">+</button></div></div><b>S/ ${v*x.precio}</b></li>`}).join('');
const cuenta=()=>{const n=cant();return`<p><span>Productos</span><span>S/ ${suma()}</span></p><p><span>Envío a Lima Metropolitana</span><span>S/ ${envio(n)}</span></p><p class="gran"><span>Total</span><span>S/ ${suma()+envio(n)}</span></p>`};
function pintaCarro(){const n=cant();$('.carrito-b').textContent=`Carrito (${n})`;
 $('.carro').innerHTML=`<header><h3>Tu carrito</h3><button data-cierra>Cerrar</button></header>${n?`<ul>${lineas()}</ul><div class="tot">${cuenta()}${n<4?'<small>Hasta cuatro productos pagan el mismo envío.</small>':''}<a class="boton" href="pagar.html">Ir a pagar</a></div>`:'<div class="vacio"><p>Todavía no elegiste nada. Cada café de 250 g cuesta S/ 45.</p><a class="boton" href="tienda.html">Ver la tienda</a></div>'}`;pintaResumen()}
function pintaResumen(){const z=$('.resumen');if(!z)return;const n=cant();$('.pago').classList.toggle('nada',!n);z.innerHTML=n?`<h2>Tu pedido</h2><ul>${lineas()}</ul><div class="tot">${cuenta()}</div>`:'<h2>Tu carrito está vacío</h2><p>Elige un café o algo de merch para continuar.</p><a class="boton" href="tienda.html">Ver la tienda</a>'}
// Cada foto tiene una versión de 480 px; el navegador baja la que le toca.
const juego=p=>`${p.replace('.webp','-s.webp')} 480w, ${p} ${/paraiso/.test(p)?1000:667}w`;
const fuente=(p,z)=>`src="${p}" srcset="${juego(p)}" sizes="${z}"`,TARJ='(max-width:860px) 92vw, 400px';
const ponFoto=(el,p)=>{el.sizes='(max-width:860px) 92vw, 600px';el.srcset=juego(p);el.src=p};
let tres=null;
const total=()=>RECETAS[metodo].pasos.at(-1)[0],mmss=()=>Math.floor(seg/60)+':'+String(seg%60).padStart(2,'0'),paso=()=>RECETAS[metodo].pasos.filter(p=>p[0]<=seg).pop()[1];
const dato=(t,d)=>`<div><dt>${t}</dt><dd>${d}</dd></div>`;
function pintaPanel(){const A=$('#panel-a');if(!A)return;const x=CAFES[cafe],r=RECETAS[metodo];
 A.innerHTML=`<div class="metodos" role="group" aria-label="Elige un café">${Object.entries(CAFES).map(([k,v])=>`<button class="tono" data-c="${k}" data-pon="${k}" aria-pressed="${k==cafe}">${v.n.replace("Finca ","")}</button>`).join("")}</div><dl class="datos">${dato('Productor',x.p)+dato('Lugar',x.lugar)+dato('Altura',x.alt)+dato('Variedad',x.v)+dato('Proceso','Lavado')+dato('Sabe a',x.s.toLowerCase())}</dl>`;
 $('#panel-b').innerHTML=`<div class="metodos" role="group" aria-label="Tu cafetera">${Object.keys(RECETAS).map(m=>`<button data-m="${m}" aria-pressed="${m==metodo}">${m}</button>`).join('')}</div><dl class="datos">${dato('Café',r.cafe)+dato('Agua',r.agua)+dato('Molienda',r.mol)+dato('Tiempo',r.t)}</dl><p class="paso" aria-live="polite">${paso()}</p><div class="reloj"><span class="tiempo">${mmss()}</span><button class="boton osc" data-play>${reloj?'Pausa':'Dale play'}</button><button class="boton linea" data-reb>Rebobinar</button></div>`;ponLado();avanza()}
function avanza(){tres?.avance(1-seg/total());tres?.play(!!reloj)}
function para(){clearInterval(reloj);reloj=null}
function ponLado(gira=true){const b=lado=='b';$('#panel-a').hidden=b;$('#panel-b').hidden=!b;$$('[data-lado]').forEach(e=>{const s=e.dataset.lado==lado;e.setAttribute('aria-selected',s);e.tabIndex=s?0:-1});if(gira)tres?.lado(lado)}
function cambiaLado(l,gira){if(l==lado)return;lado=l;if(l=='a'&&reloj){para();pintaPanel()}else ponLado(gira)}
function tic(){seg++;$('.tiempo').textContent=mmss();const p=$('.paso');if(p.textContent!=paso())p.textContent=paso();if(seg>=total()){para();$('[data-play]').textContent='Dale play'}avanza()}
function elige(c){const cambia=c!=cafe;cafe=c;const x=CAFES[c];$$('[data-tema]').forEach(e=>e.dataset.c=c);$$('.trio button').forEach(b=>{const s=b.dataset.elige==c;b.setAttribute('aria-pressed',s);$('img',b).style.viewTransitionName=s?'foto':''});const h=$('#hero-compra');if(h){h.textContent=`Agregar ${x.n.replace('Finca ','')}, S/ 45`;$('#hero-ver').href='cafe.html?c='+c}pintaPanel();if(cambia)tres?.viste(x)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target.matches('dialog'))e.target.close();return}const d=b.dataset;
 if(b.matches('.carrito-b'))$('.carro').showModal();
 else if('cierra'in d)$('.carro').close();
 else if(d.q){carro[d.q]+=+d.d;if(carro[d.q]<1)delete carro[d.q];guarda();const z=b.closest('.carro,.resumen').className.split(' ')[0];pintaCarro();($(`.${z} [data-q="${d.q}"][data-d="${d.d}"]`)||$(`.${z} button,.${z} a`))?.focus()}
 else if(d.ver)filtra(d.ver,true);
 else if(d.tono){const t=b.closest('.cafe'),k=t.dataset.k;pintaTono(t,k,d.tono)}
 else if('suma'in d){const t=b.closest('.cafe');agrega(t.dataset.k,t.dataset.op)}
 else if('merch'in d)agrega(prod,$('.mol input:checked').value);
 else if('repite'in d){agrega('timbuyacu','Para filtrado',2)}
 else if('salir'in d)paso1();
 else if(d.elige)elige(d.elige);
 else if(d.pon){elige(d.pon);$(`[data-pon=${d.pon}]`).focus({preventScroll:true})}
 else if(d.lado)cambiaLado(d.lado)
 else if(d.m){metodo=d.m;para();seg=0;pintaPanel();$(`[data-m="${d.m}"]`).focus()}
 else if('play'in d){if(reloj)para();else{if(seg>=total())seg=0;reloj=setInterval(tic,1000)}avanza();b.textContent=reloj?'Pausa':'Dale play';$('.tiempo').textContent=mmss();$('.paso').textContent=paso()}
 else if('reb'in d){para();seg=0;pintaPanel();$('[data-reb]').focus()}
 else if(b.id=='hero-compra')agrega(cafe,'Grano entero');
 else if(d.agrega)agrega(d.agrega,'Grano entero');
 else if('mix'in d){const m=$('#mix-mol').value;Object.keys(CAFES).forEach(c=>agrega(c,m))}
 else if('ficha'in d)agrega(cafe,$('.mol input:checked').value)});
document.addEventListener('keydown',e=>{if(e.target.matches('[data-lado]')&&/Arrow(Left|Right)/.test(e.key)){const o=$(`[data-lado=${lado=='a'?'b':'a'}]`);o.click();o.focus()}});
const ops=MOLIENDAS.map(m=>`<option>${m}</option>`).join('');if($('#mix-mol'))$('#mix-mol').innerHTML=ops;
if($('.trio'))$('.trio').innerHTML=Object.entries(CAFES).map(([k,x])=>`<button data-elige="${k}" data-c="${k}" aria-label="${x.n}, ${x.r}: ${x.s}"><img ${fuente(x.img,"(max-width:860px) 86vw, 660px")} alt=""><span><i>Finca </i>${x.n.replace('Finca ','')}<small>${x.s}</small></span></button>`).join('');
const tCafe=k=>{const x=CAFES[k];return`<li class="cafe" data-c="${k}" data-tipo="cafe"><a class="fo" href="cafe.html?c=${k}" tabindex="-1" aria-hidden="true"><img ${fuente(x.img,TARJ)} alt="" loading="lazy"></a><p class="marca">${x.r}</p><div><h3><a href="cafe.html?c=${k}">${x.n}</a></h3><p class="sab">${x.s}</p><p class="de">${x.p}, a ${x.alt}</p></div><p class="fila"><b>S/ 45</b><button class="boton" data-agrega="${k}" aria-label="Agregar ${x.n} en grano entero">Agregar en grano</button></p></li>`};
const tMerch=k=>{const x=MERCH[k],o=x.ops[0];return`<li class="cafe obj" data-k="${k}" data-op="${o}" data-tipo="merch"><a class="fo" href="producto.html?p=${k}" tabindex="-1" aria-hidden="true"><img ${fuente(foto(k,o),TARJ)} alt="" loading="lazy"></a>${x.tono?`<div class="tonos" role="group" aria-label="Color de ${x.n}">${x.ops.map((t,i)=>`<button data-tono="${t}" style="--t:${x.tono[t]}" aria-pressed="${!i}" aria-label="${t}"></button>`).join('')}<span>${o}</span></div>`:`<p class="tonos"><span>De la XS a la XL</span></p>`}<div><h3><a href="producto.html?p=${k}">${x.n}</a></h3><p class="sab">${x.corto}</p></div><p class="fila"><b>S/ ${x.precio}</b>${x.tono?`<button class="boton" data-suma aria-label="Agregar ${x.n}">Agregar</button>`:`<a class="boton" href="producto.html?p=${k}">Elegir talla</a>`}</p></li>`};
function pintaTono(t,k,o){t.dataset.op=o;ponFoto($('.fo img',t),foto(k,o));$('.tonos span',t).textContent=o;$$('[data-tono]',t).forEach(b=>b.setAttribute('aria-pressed',b.dataset.tono==o));$$('a[href^="producto"]',t).forEach(a=>a.href=`producto.html?p=${k}&op=${encodeURIComponent(o)}`)}
const par=new URLSearchParams(location.search),prod=MERCH[par.get('p')]?par.get('p'):'termo';
$$('[data-cafes]').forEach(z=>z.innerHTML=Object.keys(CAFES).filter(k=>z.dataset.cafes!='otros'||k!=cafe).map(tCafe).join(''));
$$('[data-merch-lista]').forEach(z=>z.innerHTML=Object.keys(MERCH).filter(k=>z.dataset.merchLista!='otros'||k!=prod).map(tMerch).join(''));
function filtra(v,url){if(!['todo','cafe','merch'].includes(v))v='todo';$$('[data-ver]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ver==v));$$('[data-grupo]').forEach(g=>g.hidden=v!='todo'&&g.dataset.grupo!=v);if(url)history.replaceState(null,'',v=='todo'?'tienda.html':'tienda.html?ver='+v)}
if($('[data-ver]'))filtra(par.get('ver')||'todo');
document.addEventListener('click',e=>{const a=e.target.closest('.cafe a');if(!a)return;$$('img').forEach(i=>i.style.viewTransitionName='');$('.fo img',a.closest('.cafe')).style.viewTransitionName='foto'});
if($('.compra[data-cafe]')){const x=CAFES[cafe];$('.foto img').style.viewTransitionName='foto';document.title='Maqueta | '+x.n+' | Origen Tostadores de Café';ponFoto($('.foto img'),x.img);$('.foto img').alt=`Bolsa de ${x.n} con forma de casete junto a la tostadora`;$('.compra h1').textContent=x.n;$('.compra .sab').textContent='Sabe a '+x.s.toLowerCase();$('.quien').textContent=`Lo cultiva ${x.p} a ${x.alt} en ${x.lugar}. Variedad ${x.v}, proceso lavado.`;$('.mol div').innerHTML=MOLIENDAS.map((m,i)=>`<label><input type="radio" name="m" value="${m}" ${i?'':'checked'}>${m}</label>`).join('')}
if($('.compra[data-obj]')){const x=MERCH[prod],o=x.ops.includes(par.get('op'))?par.get('op'):x.ops[prod=='polo'?2:0],im=$('.foto img');im.style.viewTransitionName='foto';
 const pon=v=>{ponFoto(im,foto(prod,v));im.alt=x.tono?`${x.n} color ${v.toLowerCase()}`:`Espalda del ${x.n} con una ilustración de un tostador`};document.title='Maqueta | '+x.n+' | Origen Tostadores de Café';$('.compra h1').textContent=x.n;$('.quien').textContent=x.largo;$('.precio').textContent='S/ '+x.precio;$('.mol legend').textContent=x.que;
 $('.mol div').innerHTML=x.ops.map(m=>`<label${x.tono?` class="con" style="--t:${x.tono[m]}"`:''}><input type="radio" name="m" value="${m}" ${m==o?'checked':''}>${m}</label>`).join('');$('.mol').addEventListener('change',e=>pon(e.target.value));pon(o);
 if(x.otra){const b=document.createElement('button');b.type='button';b.className='boton gira-p';b.textContent='Ver el frente';let f=0;b.onclick=()=>{f=!f;ponFoto(im,f?x.otra:x.img);im.alt=f?`Frente del ${x.n} con el logo en el pecho`:`Espalda del ${x.n} con una ilustración de un tostador`;b.textContent=f?'Ver la espalda':'Ver el frente'};$('.foto').append(b)}}
// Formularios de la maqueta: revisan los datos y no los envían ni los guardan.
const MENSAJE={valueMissing:'Falta completar este dato.',typeMismatch:'Escribe un correo como nombre@correo.com.',patternMismatch:'Revisa este dato.',rangeUnderflow:'Revisa este número.'};
function error(c){const p=c.closest('.campo');if(!p)return;let e=$('.error',p);const t=Object.keys(MENSAJE).find(k=>c.validity[k]);if(!t){e?.remove();c.removeAttribute('aria-invalid');c.removeAttribute('aria-describedby');return}if(!e){e=document.createElement('p');e.className='error';e.id='e-'+c.id;p.append(e)}e.textContent=(t=='patternMismatch'&&c.dataset.error)||MENSAJE[t];c.setAttribute('aria-invalid','true');c.setAttribute('aria-describedby',e.id)}
const valido=f=>{const cs=[...f.elements].filter(c=>c.willValidate);cs.forEach(error);const m=cs.find(c=>!c.checkValidity());m?.focus();return!m};
$$('form').forEach(f=>{f.noValidate=true;f.addEventListener('input',e=>{if(e.target.hasAttribute('aria-invalid'))error(e.target)})});
const listo=(z,t,p,extra='')=>{z.innerHTML=`<div class="listo" tabindex="-1"><h2></h2><p></p>${extra}</div>`;$('h2',z).textContent=t;$('p',z).textContent=p;$('.listo',z).focus()};
const fc=$('#f-contacto');if(fc){const cambia=()=>{const m=$('[name=motivo]:checked').value,ev=m=='evento';$('#de-evento').hidden=!ev;$('#de-evento').disabled=!ev;$('#de-pedido').hidden=m!='pedido';$('#de-pedido').disabled=m!='pedido';$('label[for=mensaje]').textContent={evento:'¿Cómo te lo imaginas?',negocio:'¿Qué necesita tu negocio?',pedido:'¿Qué pasó con tu pedido?',otro:'Tu mensaje'}[m]};
 const m=par.get('motivo');if(['evento','negocio','pedido','otro'].includes(m))$(`[value=${m}]`).checked=true;$('.motivos').addEventListener('change',cambia);cambia();
 fc.addEventListener('submit',e=>{e.preventDefault();if(!valido(fc))return;const n=fc.elements.nombre.value.trim().split(/\s+/)[0];listo(fc.parentElement,`Listo, ${n}`,'Así se vería la confirmación. Como es una maqueta, tu mensaje no se envió a nadie.','<a class="boton osc" href="tienda.html">Ver la tienda</a>')})}
const acc=$('#acceso');
function paso1(){acc.innerHTML=`<form id="f-correo"><h2>Entra o crea tu cuenta</h2><p>Escribe tu correo y te mandamos un código. No necesitas contraseña.</p><p class="prueba-f">Es una muestra: no se envía ningún código. Puedes usar un correo inventado.</p><div class="campo"><label for="correo">Correo</label><input id="correo" name="correo" type="email" autocomplete="email" required></div><button class="boton">Enviarme el código</button></form><div class="alterna"><h3>¿Solo quieres comprar?</h3><p>No hace falta tener cuenta.</p><a class="enlace" href="tienda.html">Comprar sin cuenta</a></div>`;const f=$('#f-correo');f.noValidate=true;f.onsubmit=e=>{e.preventDefault();if(valido(f))paso2(f.elements.correo.value)}}
function paso2(c){acc.innerHTML=`<form id="f-codigo"><h2>Escribe tu código</h2><p>Lo mandaríamos a <b></b>. En esta maqueta sirve cualquier número de seis cifras.</p><div class="campo"><label for="codigo">Código de seis cifras</label><input id="codigo" inputmode="numeric" autocomplete="off" pattern="[0-9]{6}" maxlength="6" data-error="Son seis números." required></div><button class="boton">Entrar</button><button type="button" class="enlace plano" data-salir>Usar otro correo</button></form>`;$('b',acc).textContent=c;const f=$('#f-codigo');f.noValidate=true;f.onsubmit=e=>{e.preventDefault();if(valido(f))paso3()};$('#codigo').focus()}
function paso3(){acc.innerHTML=`<div class="listo mi" tabindex="-1"><h2>Tu cuenta</h2><p>Datos de ejemplo, para mostrar cómo se vería.</p><section class="ult"><img src="img/timbuyacu-s.webp" alt=""><div><h3>Tu último pedido</h3><p>Dos bolsas de Finca Timbuyacu, para filtrado</p><button class="boton" data-repite>Pedir lo mismo, S/ 90</button></div></section><ul class="opc"><li><b>Pedidos</b><span>Uno, entregado</span></li><li><b>Dirección</b><span>Casa, Pueblo Libre</span></li></ul><button class="enlace plano" data-salir>Cerrar sesión</button></div>`;$('.listo',acc).focus()}
if(acc)paso1();
const fp=$('#f-pago');if(fp){fp.addEventListener('submit',e=>{e.preventDefault();if(!cant()||!valido(fp))return;listo($('.pago'),'Hasta aquí llega la maqueta','Lo siguiente sería pagar con tarjeta en Niubiz. No se cobró nada ni se guardaron tus datos.','<a class="boton osc" href="index.html">Volver al inicio</a>')})}
pintaCarro();elige(cafe);
// El 3D se carga recién cuando te acercas a él. Si falla, queda la foto.
const escena=$('.escena'),pila=$('.pila');
const cerca=(el,f)=>el&&new IntersectionObserver((a,o)=>{if(a[0].isIntersecting){o.disconnect();f().catch(e=>console.warn('Sin 3D:',e.message))}},{rootMargin:'700px'}).observe(el);
cerca(escena,async()=>{const m=await import('./casete3d.js?v=9');tres=await m.monta(escena,CAFES[cafe],l=>cambiaLado(l,false));tres.viste(CAFES[cafe]);tres.lado(lado);avanza()});
cerca(pila,async()=>{const m=await import('./casete3d.js?v=9');await document.fonts.load('900 100px Archivo');const i=new Image;i.alt='';i.src=m.fotoTrio(Object.values(CAFES));await i.decode();pila.replaceChildren(i)});
