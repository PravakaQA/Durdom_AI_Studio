// The unsplit text is the fallback for blocked scripts and reduced motion.
(function initWordmark() {
  const title = document.querySelector('.wordmark');
  if (!title || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let order = 0;
  for (const line of title.children) {
    const letters = Array.from(line.textContent, ch => {
      if (ch === ' ') return document.createTextNode(ch);
      const letter = document.createElement('span');
      letter.className = 'reveal-letter';
      letter.textContent = ch;
      letter.style.setProperty('--order', order++);
      return letter;
    });
    line.replaceChildren(...letters);
  }
})();
