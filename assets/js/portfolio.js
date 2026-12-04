/* ============================================================
   portfolio.js  -  PORTFOLIO PAGE ONLY
   ============================================================ */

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
