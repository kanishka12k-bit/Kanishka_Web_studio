/* ============================================================
   services.js  -  SERVICES PAGE ONLY
   ============================================================ */

/* ── Light follows the mouse inside each service card ── */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', (e.clientX - box.left) + 'px');
    card.style.setProperty('--y', (e.clientY - box.top) + 'px');
  });
});

/* ── Process line fills while you scroll ── */
const fill = document.getElementById('processFill');

function updateLine() {
  const top = fill.parentElement.getBoundingClientRect().top;
  const progress = (window.innerHeight * 0.9 - top) / (window.innerHeight * 0.55);
  fill.style.width = Math.max(0, Math.min(1, progress)) * 100 + '%';
}

onScrollFrame(updateLine);
