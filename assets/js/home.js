/* ============================================================
   home.js  -  HOME PAGE ONLY
     1. Hero slider (automatic)
     2. Typing code window
     3. Floating particles
     4. Process line
     5. Project popup
   ============================================================ */

/* ── 1. Hero slider ──
   The new photo gets "active" (comes forward), the old one gets "last-active" (fades back).
   To add more photos just add more <img class="slide"> lines in index.html. */
(function () {
  const slides = document.querySelectorAll('.hero-bg .slide');
  const texts = document.querySelectorAll('.hero-copy-slide');
  const SLIDE_TIME = 5000;   // milliseconds
  let current = 0;

  function nextSlide() {
    slides.forEach(slide => slide.classList.remove('last-active'));
    slides[current].classList.remove('active');
    slides[current].classList.add('last-active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
    texts.forEach((text, i) => text.classList.toggle('active', i === current % texts.length));
  }

  // start the slideshow only after the loading screen is gone
  const waitReady = setInterval(() => {
    if (document.body.classList.contains('page-ready')) {
      clearInterval(waitReady);
      setInterval(nextSlide, SLIDE_TIME);
    }
  }, 100);
})();

/* ── 2. Typing code window ── */
(function () {
  const target = document.getElementById('typedCode');
  const snippets = [
    "const studio = {\n  name: 'Kanishka Web Studio',\n  place: 'Bandarawela 📍',\n  services: ['Design', 'Build'],\n  mobile: true\n};\n\nstudio.build('your idea'); 🚀",
    "<section class=\"hero\">\n  <h1>Your Business</h1>\n  <p>Now online ✨</p>\n  <a class=\"btn\">\n    Contact Us\n  </a>\n</section>",
    ".website {\n  design: beautiful;\n  speed: fast;\n  layout: responsive;\n  animation: smooth;\n}"
  ];
  let snippet = 0;
  let letters = 0;

  function type() {
    const text = Array.from(snippets[snippet]);
    letters++;
    target.textContent = text.slice(0, letters).join('');
    if (letters < text.length) {
      setTimeout(type, 35);
    } else {
      setTimeout(() => { letters = 0; snippet = (snippet + 1) % snippets.length; type(); }, 2600);
    }
  }
  type();
})();

/* ── 3. Floating particles behind the hero ── */
(function () {
  const canvas = document.getElementById('particles');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let dots = [];
  let visible = true;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const count = canvas.width < 768 ? 20 : 44;
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2 + 0.6
    }));
  }

  function draw() {
    if (visible && !document.hidden && document.body.classList.contains('page-ready')) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d, i) => {
        d.x = (d.x + d.vx + canvas.width) % canvas.width;
        d.y = (d.y + d.vy + canvas.height) % canvas.height;
        ctx.fillStyle = 'rgba(56,189,248,.7)';
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < dots.length; j++) {
          const dx = d.x - dots[j].x, dy = d.y - dots[j].y;
          const sq = dx * dx + dy * dy;                       // no square root unless needed
          if (sq < 14400) {
            ctx.strokeStyle = `rgba(56,189,248,${0.18 * (1 - Math.sqrt(sq) / 120)})`;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.stroke();
          }
        }
      });
    }
    requestAnimationFrame(draw);
  }

  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(canvas);
  window.addEventListener('resize', resize);
  resize();
  draw();
})();

/* ── 4. Process line fills while you scroll ── */
(function () {
  const fill = document.getElementById('processFill');
  function update() {
    const top = fill.parentElement.getBoundingClientRect().top;
    const p = (window.innerHeight * 0.9 - top) / (window.innerHeight * 0.55);
    fill.style.width = Math.max(0, Math.min(1, p)) * 100 + '%';
  }
  onScrollFrame(update);
})();

/* ── Project popup (Bootstrap modal) ── */
const modalElement = document.getElementById('projectModal');

function openProject(card) {
  if (!window.bootstrap) return;
  const data = card.dataset;
  const image = card.querySelector('img');
  document.getElementById('pmImg').src = image.src;
  document.getElementById('pmImg').alt = image.alt;
  document.getElementById('pmTitle').textContent = data.title;
  document.getElementById('pmKind').textContent = data.kind;
  document.getElementById('pmDesc').textContent = data.desc;
  document.getElementById('pmTech').textContent = data.tech;
  document.getElementById('pmTech').parentElement.classList.toggle('d-none', !data.tech);

  const link = document.getElementById('pmLink');
  link.classList.toggle('d-none', !data.url);   // hide button if no live link
  if (data.url) link.href = data.url;

  bootstrap.Modal.getOrCreateInstance(modalElement).show();
}

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => openProject(card));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(card); }
  });
});

/* ── 6. Phones: hide the floating WhatsApp button while the hero is on screen,
      so it does not cover the social icons (the hero already has WhatsApp) ── */
(function () {
  onScrollFrame(() => {
    document.body.classList.toggle('at-hero', window.scrollY < 250);
  });
})();

/* ── 7. About section: typing line ── */
(function () {
  const target = document.getElementById('typedRole');
  if (!target) return;
  const roles = ['I build tour & travel sites', 'I build photography websites', 'I build business websites', 'I build custom websites'];
  let role = 0, count = 0, deleting = false;

  function tick() {
    count += deleting ? -1 : 1;
    target.textContent = roles[role].slice(0, count);
    let wait = deleting ? 35 : 75;
    if (!deleting && count === roles[role].length) { deleting = true; wait = 1700; }
    else if (deleting && count === 0) { deleting = false; role = (role + 1) % roles.length; wait = 350; }
    setTimeout(tick, wait);
  }
  tick();
})();
