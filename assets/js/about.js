/* ============================================================
   about.js  -  ABOUT PAGE ONLY
   ============================================================ */

/* ── Process line fills while you scroll ── */
const fill = document.getElementById('processFill');

function updateLine() {
  const top = fill.parentElement.getBoundingClientRect().top;
  const progress = (window.innerHeight * 0.9 - top) / (window.innerHeight * 0.55);
  fill.style.width = Math.max(0, Math.min(1, progress)) * 100 + '%';
}

onScrollFrame(updateLine);
