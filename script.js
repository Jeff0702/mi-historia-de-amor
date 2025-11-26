// Navegación suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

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
    `${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos a tu lado`;
}

actualizarContador();
setInterval(actualizarContador, 1000);

// Estrellas parpadeantes fondo
const cieloEstrellas = document.getElementById('cielo-estrellas');
const numEstrellas = 80;

function crearEstrellaFija() {
  const el = document.createElement('div');
  el.className = 'estrella-parpadeante';
  const tam = 6 + Math.random() * 14;
  el.style.width = tam + 'px';
  el.style.height = tam + 'px';
  el.style.left = Math.random() * 100 + 'vw';
  el.style.top = Math.random() * 85 + 'vh';
  
  // Crear estrellas con diferentes formas
  const starType = Math.floor(Math.random() * 3);
  let starSvg = '';
  
  if (starType === 0) {
    // Estrella clásica
    starSvg = `
      <svg viewBox="0 0 20 20" width="${tam}" height="${tam}">
        <polygon points="10,2 11.9,7.5 17,7.1 13,11.1 14.5,16 10,13.2 5.5,16 7,11.1 3,7.1 8.1,7.5" 
          fill="#C8ECFA" stroke="#9AD5EA" stroke-width="0.7"/>
      </svg>`;
  } else if (starType === 1) {
    // Estrella puntiaguda
    starSvg = `
      <svg viewBox="0 0 20 20" width="${tam}" height="${tam}">
        <polygon points="10,1 12.5,6.5 18.5,7.2 14.2,11.5 15.5,17.5 10,14.5 4.5,17.5 5.8,11.5 1.5,7.2 7.5,6.5" 
          fill="#C8ECFA" stroke="#9AD5EA" stroke-width="0.5"/>
      </svg>`;
  } else {
    // Estrella suave
    starSvg = `
      <svg viewBox="0 0 20 20" width="${tam}" height="${tam}">
        <path d="M10,2 C12,7 17,7 17,7 C17,7 12,9 12,14 C12,14 10,9 8,14 C8,14 3,9 3,7 C3,7 8,7 10,2 Z" 
          fill="#C8ECFA" stroke="#9AD5EA" stroke-width="0.7"/>
      </svg>`;
  }
  
  el.innerHTML = starSvg;
  el.style.animationDelay = (Math.random() * 4) + 's';
  el.style.animationDuration = (3 + Math.random() * 4) + 's';
  cieloEstrellas.appendChild(el);
}

for (let i = 0; i < numEstrellas; i++) crearEstrellaFija();

// Animación de elementos al hacer scroll
function mostrarTimelineContentAnimado() {
  const items = document.querySelectorAll('.timeline-content');
  items.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}

function checkFade() {
  const fadeEls = document.querySelectorAll('.fade-scroll');
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', () => {
  mostrarTimelineContentAnimado();
  checkFade();
  
  // Cambiar estilo de navbar al hacer scroll
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(23, 23, 23, 0.95)';
    navbar.style.padding = '0.5rem 0';
  } else {
    navbar.style.background = 'rgba(23, 23, 23, 0.9)';
    navbar.style.padding = '0.8rem 0';
  }
});

window.addEventListener('load', () => {
  mostrarTimelineContentAnimado();
  checkFade();
  
  // Animación de nodos timeline
  document.querySelectorAll('.timeline-event').forEach((ev) => {
    ev.classList.add('latido');
  });
});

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

// Cerrar modal con tecla Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.getElementById('modal-img-bg').style.display = 'none';
  }
});

// Partículas decorativas alrededor del corazón
function corazonParticulas() {
  const div = document.getElementById('corazon-particulas');
  div.innerHTML = '';
  const pos = [
    [39, 120], [101, 100], [110, 55], [70, 11], [30, 40], [12, 82], [92, 24],
    [120, 87], [50, 105], [90, 19], [114, 73], [22, 36], [85, 130], [130, 45],
    [15, 60], [95, 90], [45, 15], [125, 110]
  ];
  const colores = ["#FA89C7", "#C8ECFA", "#B7E2F7", "#9AD5EA", "#D8C491", "#FFF3FC"];
  
  for (let i = 0; i < pos.length; i++) {
    const el = document.createElement('div');
    el.className = 'corazon-particle';
    el.style.left = pos[i][0] + 'px';
    el.style.top = pos[i][1] + 'px';
    
    const col = colores[Math.floor(Math.random() * colores.length)];
    const size = 18 + Math.random() * 8;
    
    el.innerHTML = `<svg viewBox="0 0 22 20" width="${size}" height="${size}">
      <path d="M11 18 Q20 12 16 7 Q14 4 11 7 Q8 4 6 7 Q2 12 11 18 Z"
       fill="${col}" stroke="#fff" stroke-width="1.1" opacity="0.87"/>
    </svg>`;
    
    el.style.animationDelay = (Math.random() * 3.5) + 's';
    el.style.animationDuration = (2 + Math.random() * 2) + 's';
    div.appendChild(el);
  }
}

corazonParticulas();

// Pregunta interactiva con confeti y botón "No"
const btnNo = document.getElementById('btn-no');
const btnSi = document.getElementById('btn-si');

btnNo.addEventListener('mouseenter', moverBotonNo);
btnNo.addEventListener('touchstart', moverBotonNo);

function moverBotonNo() {
  const maxX = window.innerWidth - btnNo.offsetWidth - 30;
  const maxY = window.innerHeight - btnNo.offsetHeight - 30;
  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;
  
  btnNo.style.position = 'fixed';
  btnNo.style.left = randomX + 'px';
  btnNo.style.top = randomY + 'px';
  btnNo.style.zIndex = 1000;
  btnNo.style.transition = 'all 0.5s ease';
}

btnSi.addEventListener('click', function(e) {
  generarConfeti();
  fundidoPagina(() => {
    window.location.href = "teamo.html";
  });
});

// Confeti celeste al responder "Sí"
function generarConfeti() {
  const colors = ["#C8ECFA", "#9AD5EA", "#A4E4EB", "#B8DAF0", "#FA89C7", "#FFF3FC"];
  const confetiDiv = document.getElementById('confeti');
  const confetiCount = 50;
  
  for (let i = 0; i < confetiCount; i++) {
    const el = document.createElement('div');
    el.className = "confeti-particle";
    
    // Variar formas de confeti
    const shapeType = Math.floor(Math.random() * 3);
    if (shapeType === 0) {
      // Círculo
      el.style.borderRadius = '50%';
    } else if (shapeType === 1) {
      // Rectángulo
      el.style.borderRadius = '2px';
      el.style.width = '8px';
      el.style.height = '16px';
    } else {
      // Triángulo
      el.style.borderRadius = '0';
      el.style.width = '0';
      el.style.height = '0';
      el.style.borderLeft = '6px solid transparent';
      el.style.borderRight = '6px solid transparent';
      el.style.borderBottom = `12px solid ${colors[Math.floor(Math.random() * colors.length)]}`;
      el.style.background = 'transparent';
    }
    
    if (shapeType !== 2) {
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
    }
    
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDelay = (Math.random() * 0.8) + "s";
    el.style.animationDuration = (2 + Math.random() * 1.5) + "s";
    
    confetiDiv.appendChild(el);
    setTimeout(() => {
      if (confetiDiv.contains(el)) confetiDiv.removeChild(el);
    }, 3500);
  }
}

// Transición desenfoque/fundido
function fundidoPagina(cb) {
  const fader = document.getElementById('fader');
  fader.classList.add('visible');
  setTimeout(cb, 800);
}

// Efecto de escritura para el título (opcional)
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = '';
  
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  
  type();
}

// Inicializar efecto de escritura en el título después de cargar la página
window.addEventListener('load', function() {
  const title = document.querySelector('h1');
  const originalText = title.textContent;
  typeWriter(title, originalText, 120);
});