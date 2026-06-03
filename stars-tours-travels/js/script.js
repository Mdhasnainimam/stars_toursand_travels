// YEAR
document.getElementById('year').textContent = new Date().getFullYear();

// NAV SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// MOBILE MENU
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileOverlay = document.getElementById('mobileOverlay');
const mobileClose = document.getElementById('mobileClose');
function openMenu(){mobileMenu.classList.add('open');mobileOverlay.classList.add('show');document.body.style.overflow='hidden';}
function closeMenu(){mobileMenu.classList.remove('open');mobileOverlay.classList.remove('show');document.body.style.overflow='';}
navToggle.addEventListener('click', openMenu);
mobileClose.addEventListener('click', closeMenu);
mobileOverlay.addEventListener('click', closeMenu);
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

// PARTICLE CANVAS
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];
function resize(){W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight;}
resize(); window.addEventListener('resize', resize);
function Particle(){
  this.x = Math.random()*W; this.y = Math.random()*H;
  this.vx = (Math.random()-0.5)*0.3; this.vy = (Math.random()-0.5)*0.3;
  this.size = Math.random()*1.5 + 0.5; this.opacity = Math.random()*0.4 + 0.1;
  this.color = Math.random() > 0.5 ? '255,107,74' : '19,138,122';
}
for(let i = 0; i < 70; i++) particles.push(new Particle());
function drawParticles(){
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if(p.x < 0) p.x = W; if(p.x > W) p.x = 0;
    if(p.y < 0) p.y = H; if(p.y > H) p.y = 0;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
    ctx.fillStyle = `rgba(${p.color},${p.opacity})`; ctx.fill();
  });
  particles.forEach((p, i) => {
    for(let j = i+1; j < particles.length; j++){
      const d = Math.hypot(p.x - particles[j].x, p.y - particles[j].y);
      if(d < 100){
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(255,107,74,${0.06*(1 - d/100)})`; ctx.lineWidth = 0.5; ctx.stroke();
      }
    }
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

// SCROLL REVEAL
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
}, {threshold: 0.1});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// COUNTER ANIMATION
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting){
      const els = e.target.querySelectorAll('[data-target]');
      els.forEach(el => {
        const target = +el.dataset.target;
        let cur = 0; const step = target/60;
        const t = setInterval(() => {
          cur = Math.min(cur + step, target);
          el.textContent = Math.floor(cur) + (target >= 1000 ? '+' : '+');
          if(cur >= target) clearInterval(t);
        }, 20);
      });
      countObserver.unobserve(e.target);
    }
  });
}, {threshold: 0.3});
document.querySelectorAll('.stats-inner').forEach(el => countObserver.observe(el));

// ACTIVE NAV ON SCROLL
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-center a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if(window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

// PACKAGE PRE-FILL
document.querySelectorAll('[data-pkg]').forEach(btn => {
  btn.addEventListener('click', () => {
    const pkg = btn.getAttribute('data-pkg');
    document.getElementById('bf-destination').value = pkg;
    document.getElementById('bf-service').value = pkg.toLowerCase().includes('hampi') ? 'Hampi Special' : 'Tour Package';
  });
});

// TOAST
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toastMsg');
function showToast(msg){
  toastMsg.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

// DATE MIN = TODAY
document.getElementById('bf-date').min = new Date().toISOString().split('T')[0];

// BOOKING FORM -> WHATSAPP
document.getElementById('bookingForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('bf-name').value.trim();
  const phone = document.getElementById('bf-phone').value.trim();
  const date = document.getElementById('bf-date').value;
  const service = document.getElementById('bf-service').value;
  const destination = document.getElementById('bf-destination').value.trim();
  const notes = document.getElementById('bf-notes').value.trim();

  if(!name || !phone || !date || !service || !destination){
    showToast('Please fill all required fields');
    return;
  }
  const dateStr = new Date(date).toLocaleDateString('en-IN', {day:'2-digit',month:'short',year:'numeric'});
  const msg =
`Hello Stars Tours & Travels,
I'd like to make a booking:

👤 Name: ${name}
📞 Mobile: ${phone}
📅 Travel Date: ${dateStr}
🚗 Service: ${service}
📍 Destination / Route: ${destination}
${notes ? '📝 Notes: ' + notes : ''}

Please share availability and best price. Thank you!`;

  const url = 'https://wa.me/919591744528?text=' + encodeURIComponent(msg);
  showToast('Opening WhatsApp…');
  setTimeout(() => window.open(url, '_blank', 'noopener'), 400);
});