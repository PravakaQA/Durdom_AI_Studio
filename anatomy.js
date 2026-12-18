// Standalone so the other pages do not load the sequence code.
(() => {
  const section = document.getElementById('anatomy');
  if (!section) return;
  const assets = window.DURDOM_ASSETS || {};
  const poster = section.querySelector('img');
  const small = matchMedia('(max-width: 767px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function frameURL(config, index) {
    const number = (config.start ?? 1) + index;
    return config.base.trim() + String(number).padStart(config.pad ?? 4, '0') + config.ext;
  }

  function configure() {
    const config = assets.anatomy?.[small.matches ? 'mobile' : 'desktop'];
    const hasFrames = config?.base?.trim() && Number.isInteger(config.count) &&
      config.count > 0 && config.ext;
    const still = assets.anatomyPoster?.trim() || (hasFrames && frameURL(config, 0));


    section.hidden = !still;
    if (!still) return;

    poster.hidden = false;
    poster.onerror = () => {
      poster.hidden = true;
      if (!section.classList.contains('is-sequence')) {
        section.hidden = true;
        window.ScrollTrigger?.refresh();
      }
    };
    poster.src = still;
  }

  small.addEventListener('change', configure);
  reduced.addEventListener('change', configure);
  configure();
})();
