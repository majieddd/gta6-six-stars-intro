document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-copy]'); if (!b) return;
  const text = b.dataset.copy, was = b.textContent;
  const done = () => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = was; }, 1400); };
  const fallback = () => { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); };
  navigator.clipboard ? navigator.clipboard.writeText(text).then(done, fallback) : fallback();
});
// Only one clip plays at a time.
document.addEventListener('play', ev => document.querySelectorAll('video').forEach(v => { if (v !== ev.target) v.pause(); }), true);
