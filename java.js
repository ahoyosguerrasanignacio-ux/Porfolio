/* ========================================
   PORTFOLIO SMR — script.js
======================================== */

// ─── CURSOR PERSONALIZADO ─────────────────
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursorTrail');

if (window.matchMedia('(pointer: fine)').matches) {
  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateTrail() {
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;
    trail.style.left = trailX + 'px';
    trail.style.top  = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Hover effect on interactive elements
  const interactives = document.querySelectorAll('a, button, .skill-category, .project-card, .module-card');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
} else {
  document.body.classList.add('mobile');
}


// ─── NAVBAR SCROLL ────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});


// ─── MENÚ HAMBURGUESA ────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Cerrar menú al pulsar un enlace
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});


// ─── TERMINAL TYPEWRITER ─────────────────
const typeText   = document.getElementById('typeText');
const termOutput = document.getElementById('termOutput');

const commands = [
  {
    cmd: 'whoami',
    output: `<span class="t-green">▸</span> Estudiante SMR - Técnico en Informática<br>
<span class="t-green">▸</span> Especialidad: Sistemas & Redes<br>
<span class="t-green">▸</span> Curso: 2024-2026`
  },
  {
    cmd: 'ls competencias/',
    output: `<span class="t-purple">html5/</span>  <span class="t-purple">css3/</span>  <span class="t-purple">javascript/</span>  <span class="t-purple">redes/</span><br>
<span class="t-purple">sistemas_os/</span>  <span class="t-purple">git/</span>  <span class="t-purple">hardware/</span>`
  },
  {
    cmd: 'cat habilidades.json',
    output: `{<br>
&nbsp;&nbsp;<span class="t-green">"html5"</span>: <span class="t-orange">92</span>,<br>
&nbsp;&nbsp;<span class="t-green">"css3"</span>: <span class="t-orange">88</span>,<br>
&nbsp;&nbsp;<span class="t-green">"javascript"</span>: <span class="t-orange">75</span>,<br>
&nbsp;&nbsp;<span class="t-green">"redes"</span>: <span class="t-orange">85</span><br>
}`
  },
  {
    cmd: 'git status',
    output: `On branch <span class="t-green">main</span><br>
Your branch is up to date.<br>
<span class="t-green">✔</span> Portfolio finalizado y deployado`
  }
];

let cmdIndex  = 0;
let charIndex = 0;
let isDeleting = false;
let outputVisible = false;

function typeLoop() {
  const current = commands[cmdIndex];
  const fullCmd = current.cmd;

  if (!isDeleting && charIndex <= fullCmd.length) {
    typeText.textContent = fullCmd.slice(0, charIndex);
    charIndex++;

    if (charIndex > fullCmd.length) {
      // Show output
      if (!outputVisible) {
        outputVisible = true;
        termOutput.innerHTML = current.output;
        termOutput.style.opacity = '0';
        termOutput.style.transition = 'opacity 0.4s';
        setTimeout(() => { termOutput.style.opacity = '1'; }, 50);
      }
      setTimeout(() => { isDeleting = true; typeLoop(); }, 2800);
      return;
    }
    setTimeout(typeLoop, 70 + Math.random() * 40);

  } else if (isDeleting) {
    typeText.textContent = fullCmd.slice(0, charIndex);
    charIndex--;

    if (charIndex < 0) {
      isDeleting   = false;
      outputVisible = false;
      charIndex    = 0;
      termOutput.innerHTML = '';
      cmdIndex = (cmdIndex + 1) % commands.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 35);
  }
}

// Iniciar terminal cuando esté visible
const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    setTimeout(typeLoop, 1200);
    heroObserver.disconnect();
  }
}, { threshold: 0.3 });

const heroSection = document.getElementById('hero');
if (heroSection) heroObserver.observe(heroSection);


// ─── COUNTERS ANIMADOS ────────────────────
function animateCounter(el, target, duration = 1500) {
  const start   = performance.now();
  const isLarge = target >= 100;

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const current = Math.floor(ease * target);
    el.textContent = isLarge ? current.toLocaleString('es-ES') : current;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target >= 100 ? target.toLocaleString('es-ES') : target;
  }
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const card   = entry.target;
      const target = parseInt(card.dataset.count);
      const numEl  = card.querySelector('.stat-num');
      if (numEl) animateCounter(numEl, target);
      statsObserver.unobserve(card);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(c => statsObserver.observe(c));


// ─── BARRAS DE HABILIDADES ────────────────
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        const w = bar.dataset.width;
        bar.style.width = w + '%';
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skill-category').forEach(c => barObserver.observe(c));


// ─── TABS MÓDULOS ─────────────────────────
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    tabs.forEach(t => t.classList.remove('active'));
    tabContents.forEach(tc => {
      tc.classList.remove('active');
      tc.style.animation = '';
    });

    tab.classList.add('active');
    const activeContent = document.getElementById(`tab-${target}`);
    if (activeContent) {
      activeContent.classList.add('active');
      activeContent.style.animation = 'fadeIn 0.35s ease';
    }
  });
});


// ─── REVEAL ON SCROLL ─────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// Agregar data-reveal a tarjetas dinámicamente
document.querySelectorAll('.module-card, .project-card, .skill-category').forEach((el, i) => {
  el.setAttribute('data-reveal', '');
  el.style.transitionDelay = (i % 4) * 0.07 + 's';
  revealObserver.observe(el);
});

document.querySelectorAll('[data-reveal]').forEach(el => {
  revealObserver.observe(el);
});


// ─── FORMULARIO ───────────────────────────
function handleFormSubmit() {
  const nombre   = document.getElementById('nombre');
  const email    = document.getElementById('email');
  const mensaje  = document.getElementById('mensaje');
  const feedback = document.getElementById('formFeedback');
  const btn      = document.getElementById('sendBtn');

  // Validación básica
  if (!nombre.value.trim() || !email.value.trim() || !mensaje.value.trim()) {
    showFeedback('⚠ Por favor, rellena todos los campos.', '#ff6b35');
    shakeFocus([nombre, email, mensaje]);
    return;
  }

  if (!isValidEmail(email.value.trim())) {
    showFeedback('⚠ Introduce un email válido.', '#ff6b35');
    email.focus();
    return;
  }

  // Simulación de envío
  btn.disabled   = true;
  btn.textContent = 'Enviando...';

  setTimeout(() => {
    showFeedback('✔ ¡Mensaje enviado correctamente! Me pondré en contacto pronto.', '#00ff88');
    nombre.value  = '';
    email.value   = '';
    mensaje.value = '';
    btn.disabled  = false;
    btn.textContent = 'Enviar mensaje';
  }, 1200);
}

function showFeedback(msg, color) {
  const feedback = document.getElementById('formFeedback');
  feedback.textContent = msg;
  feedback.style.color = color;
  setTimeout(() => { feedback.textContent = ''; }, 5000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeFocus(fields) {
  fields.forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = '#ff6b35';
      field.addEventListener('input', () => { field.style.borderColor = ''; }, { once: true });
    }
  });
}


// ─── AÑO EN FOOTER ────────────────────────
const yearEl = document.getElementById('footerYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();


// ─── INYECTAR KEYFRAME fadeIn ─────────────
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(styleSheet);


// ─── ACTIVE NAV LINK ON SCROLL ────────────
const sections   = document.querySelectorAll('section[id], header[id]');
const navAnchors = document.querySelectorAll('.nav-link');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active-link', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => activeObserver.observe(s));