// ===== GEOMETRIC BACKGROUND =====
const canvas = document.getElementById('geoBg');
const ctx = canvas.getContext('2d');
let shapes = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', () => { resize(); initShapes(); });

const COLORS = ['rgba(124,58,237,', 'rgba(6,182,212,', 'rgba(124,58,237,', 'rgba(99,102,241,'];

function randBetween(a, b) { return a + Math.random() * (b - a); }

function initShapes() {
  shapes = [];
  const count = Math.floor(window.innerWidth / 80);
  for (let i = 0; i < count; i++) {
    const type = Math.random() > 0.5 ? 'triangle' : (Math.random() > 0.5 ? 'hexagon' : 'diamond');
    shapes.push({
      x: randBetween(0, canvas.width),
      y: randBetween(0, canvas.height),
      size: randBetween(28, 70),
      speedX: randBetween(-0.18, 0.18),
      speedY: randBetween(-0.15, 0.15),
      rotation: randBetween(0, Math.PI * 2),
      rotSpeed: randBetween(-0.004, 0.004),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: randBetween(0.10, 0.28),
      type
    });
  }
}
initShapes();

function drawTriangle(ctx, x, y, size, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.lineTo(size * 0.866, size * 0.5);
  ctx.lineTo(-size * 0.866, size * 0.5);
  ctx.closePath();
  ctx.restore();
}

function drawHexagon(ctx, x, y, size, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    i === 0 ? ctx.moveTo(Math.cos(a)*size, Math.sin(a)*size)
            : ctx.lineTo(Math.cos(a)*size, Math.sin(a)*size);
  }
  ctx.closePath();
  ctx.restore();
}

function drawDiamond(ctx, x, y, size, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, -size); ctx.lineTo(size*0.6, 0);
  ctx.lineTo(0, size); ctx.lineTo(-size*0.6, 0);
  ctx.closePath();
  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  shapes.forEach(s => {
    s.x += s.speedX; s.y += s.speedY; s.rotation += s.rotSpeed;
    if (s.x < -80) s.x = canvas.width + 80;
    if (s.x > canvas.width + 80) s.x = -80;
    if (s.y < -80) s.y = canvas.height + 80;
    if (s.y > canvas.height + 80) s.y = -80;

    ctx.strokeStyle = s.color + s.alpha + ')';
    ctx.lineWidth = 1.5;
    ctx.fillStyle = s.color + (s.alpha * 0.45) + ')';

    if (s.type === 'triangle') drawTriangle(ctx, s.x, s.y, s.size, s.rotation);
    else if (s.type === 'hexagon') drawHexagon(ctx, s.x, s.y, s.size, s.rotation);
    else drawDiamond(ctx, s.x, s.y, s.size, s.rotation);

    ctx.stroke();
    ctx.fill();
  });
  requestAnimationFrame(animate);
}
animate();

// ===== TYPEWRITER =====
const words = ['Um Ul Baneen', 'an AI Engineer', 'an Agent Builder', 'a Researcher'];
let wi = 0, ci = 0, del = false;
const tw = document.getElementById('typewriter');
function type() {
  const w = words[wi];
  tw.textContent = del ? w.slice(0,--ci) : w.slice(0,++ci);
  if (!del && ci===w.length) { del=true; setTimeout(type,1800); return; }
  if (del && ci===0) { del=false; wi=(wi+1)%words.length; }
  setTimeout(type, del?55:95);
}
setTimeout(type, 600);

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});
const ham = document.getElementById('hamburger');
const navL = document.getElementById('navLinks');
ham.addEventListener('click', () => navL.classList.toggle('open'));
navL.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navL.classList.remove('open')));

function updateActiveNav() {
  let cur = '';
  document.querySelectorAll('section[id]').forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) cur = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#'+cur);
  });
}

// ===== SKILLS TABS =====
const tabs = document.querySelectorAll('.stab');
const line = document.getElementById('stabLine');
function setLine(btn) { line.style.width = btn.offsetWidth+'px'; line.style.left = btn.offsetLeft+'px'; }
window.addEventListener('load', () => { if(tabs[0]) setLine(tabs[0]); });
tabs.forEach(btn => {
  btn.addEventListener('click', () => {
    tabs.forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.spanel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-'+btn.dataset.tab).classList.add('active');
    setLine(btn);
  });
});

// ===== ACHIEVEMENTS REVEAL =====
const achObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) setTimeout(() => e.target.classList.add('show'), i * 100);
  });
}, { threshold: 0.1 });
document.querySelectorAll('.ach-card').forEach(el => achObs.observe(el));

// ===== GENERAL FADE-IN =====
const revObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.style.transitionDelay = (i*0.07)+'s';
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });
[...document.querySelectorAll('.pcard, .spec-card, .sh-card')].forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(22px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  revObs.observe(el);
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  const orig = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
  btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
  btn.disabled = true;
  this.reset();
  setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.disabled = false; }, 3500);
});