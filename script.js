// Temporizador en vivo
function actualizarContador() {
  const inicio = new Date(2023, 10, 26);
  const ahora = new Date();
  let diferencia = ahora - inicio;
  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  diferencia -= dias * (1000 * 60 * 60 * 24);
  const horas = Math.floor(diferencia / (1000 * 60 * 60));
  diferencia -= horas * (1000 * 60 * 60);
  const minutos = Math.floor(diferencia / (1000 * 60));
  diferencia -= minutos * (1000 * 60);
  const segundos = Math.floor(diferencia / 1000);
  document.querySelector('#contador-tiempo').textContent =
    `${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos`;
}
actualizarContador();
setInterval(actualizarContador, 1000);

// Estrellas parpadeantes fondo
const cieloEstrellas = document.getElementById('cielo-estrellas');
const numEstrellas = 60;
function crearEstrellaFija(){
  const el = document.createElement('div');
  el.className = 'estrella-parpadeante';
  const tam = 8 + Math.random()*12;
  el.style.width = tam + 'px';
  el.style.height = tam + 'px';
  el.style.left = Math.random()*100 + 'vw';
  el.style.top = Math.random()*85 + 'vh';
  el.innerHTML = `
    <svg viewBox="0 0 20 20" width="${tam}" height="${tam}">
      <polygon points="10,2 11.9,7.5 17,7.1 13,11.1 14.5,16 10,13.2 5.5,16 7,11.1 3,7.1 8.1,7.5"
        fill="#C8ECFA" stroke="#9AD5EA" stroke-width="0.7"/>
    </svg>`;
  el.style.animationDelay = (Math.random()*3.5) + 's';
  cieloEstrellas.appendChild(el);
}
for(let i=0;i<numEstrellas;i++) crearEstrellaFija();

// Fade-in y linea de tiempo
function mostrarTimelineContentAnimado() {
  const items = document.querySelectorAll('.timeline-content');
  items.forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', mostrarTimelineContentAnimado);
window.addEventListener('load', mostrarTimelineContentAnimado);

// Modal imagen linea de tiempo
document.querySelectorAll('.timeline-img img').forEach(function(img) {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', function() {
    document.getElementById('modal-img-bg').style.display = 'flex';
    document.getElementById('modal-img-grande').src = this.src;
    const evento = this.closest('.timeline-content');
    let caption = '';
    if (evento) {
      const strong = evento.querySelector('strong');
      const date = evento.querySelector('.timeline-date');
      const p = evento.querySelector('p');
      caption = (strong ? `<b>${strong.textContent}</b>` : '');
      caption += (date ? ' - ' + date.textContent : '');
      caption += (p ? `<br>${p.textContent}` : '');
    }
    document.getElementById('modal-img-caption').innerHTML = caption;
  });
});
document.getElementById('modal-img-close').onclick = function() {
  document.getElementById('modal-img-bg').style.display = 'none';
};
document.getElementById('modal-img-bg').onclick = function(e) {
  if (e.target === this) this.style.display = 'none';
};

// Partículas decorativas alrededor del corazón
function corazonParticulas() {
  const div = document.getElementById('corazon-particulas');
  div.innerHTML = '';
  const pos = [
    [39,120],[101,100],[110,55],[70,11],[30,40],[12,82],[92,24],
    [120,87],[50,105],[90,19],[114,73],[22,36]
  ];
  const colores = ["#FA89C7","#C8ECFA","#B7E2F7","#9AD5EA","#D8C491","#FFF3FC"];
  for (let i=0; i<pos.length; i++) {
    const el = document.createElement('div');
    el.className = 'corazon-particle';
    el.style.left = pos[i][0]+'px';
    el.style.top  = pos[i][1]+'px';
    const col = colores[Math.floor(Math.random()*colores.length)];
    el.innerHTML = `<svg viewBox="0 0 22 20" width="22" height="20">
      <path d="M11 18 Q20 12 16 7 Q14 4 11 7 Q8 4 6 7 Q2 12 11 18 Z"
       fill="${col}" stroke="#fff" stroke-width="1.1" opacity="0.87"/>
    </svg>`;
    el.style.animationDelay = (Math.random()*2.9)+'s';
    div.appendChild(el);
  }
}
corazonParticulas();

// Pregunta interactiva con confeti y botón "No"
const btnNo = document.getElementById('btn-no');
const btnSi = document.getElementById('btn-si');
btnNo.addEventListener('mouseenter', moverBotonNo);
function moverBotonNo() {
  const maxX = window.innerWidth - btnNo.offsetWidth - 30;
  const maxY = window.innerHeight - btnNo.offsetHeight - 30;
  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;
  btnNo.style.position = 'fixed';
  btnNo.style.left = randomX + 'px';
  btnNo.style.top = randomY + 'px';
  btnNo.style.zIndex = 1000;
}
btnSi.addEventListener('click', function(e) {
  generarConfeti();
  fundidoPagina(() => {
    window.location.href = "teamo.html";
  });
});

// Fade-in general
const fadeEls = document.querySelectorAll('.fade-scroll');
function checkFade() {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', checkFade);
window.addEventListener('load', checkFade);

// Confeti celeste al responder "Sí"
function generarConfeti() {
  const colors = ["#C8ECFA","#9AD5EA","#A4E4EB","#B8DAF0"];
  const confetiDiv = document.getElementById('confeti');
  for(let i=0;i<38;i++){
    const el = document.createElement('div');
    el.className = "confeti-particle";
    el.style.left = Math.random()*100 + 'vw';
    el.style.background = colors[Math.floor(Math.random()*colors.length)];
    el.style.animationDelay = (Math.random()*0.6)+"s";
    confetiDiv.appendChild(el);
    setTimeout(()=>{confetiDiv.removeChild(el)},2800);
  }
}

// Transición desenfoque/fundido
function fundidoPagina(cb){
  const fader = document.getElementById('fader');
  fader.classList.add('visible');
  setTimeout(cb,750);
}

// Nodos timeline con animación
window.addEventListener('load', ()=>{
  document.querySelectorAll('.timeline-event').forEach((ev)=>{
    ev.classList.add('latido');
  });
});
