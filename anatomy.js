// Standalone so the other pages do not load the sequence code.
(() => {
  const section = document.getElementById('anatomy');
  if (!section) return;
  const assets = window.DURDOM_ASSETS || {};
  const poster = section.querySelector('img');
  const canvas = section.querySelector('canvas');
  const layers = [...section.querySelectorAll('li')];
  const small = matchMedia('(max-width: 767px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let cleanup;

  function frameURL(config, index) {
    const number = (config.start ?? 1) + index;
    return config.base.trim() + String(number).padStart(config.pad ?? 4, '0') + config.ext;
  }

  function play(config) {
    const ctx = canvas.getContext('2d');
    const frames = [];
    const pending = new Set();
    const batch = Math.min(10, config.count);
    const lines = layers.map(layer => layer.querySelector('path'));
    const dots = layers.map(layer => layer.querySelector('circle'));
    const state = { progress: 0 };
    let next = 0;
    let drawn;
    let active = true;
    let tick;

    function draw() {
      const target = Math.round(state.progress * (config.count - 1));
      let image = frames[target];
      for (let d = 1; !image && d < config.count; d++) {
        image = frames[target - d] || frames[target + d];
      }
      if (!image || drawn === image) return;
      const scale = Math.min(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
      poster.hidden = true;
      drawn = image;
    }

    function requestDraw() {
      if (!tick) tick = requestAnimationFrame(() => {
        tick = null;
        draw();
      });
    }

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const width = Math.round(canvas.clientWidth * dpr);
      const height = Math.round(canvas.clientHeight * dpr);
      if (width === canvas.width && height === canvas.height && lines[0].hasAttribute('d')) return;
      canvas.width = width;
      canvas.height = height;
      // Work in CSS pixels so leader strokes and endpoints stay round at all widths.
      const svg = lines[0].parentElement;
      const x = svg.clientWidth - 4;
      const y = svg.clientHeight - 4;
      lines.forEach((line, i) => {
        line.setAttribute('d', 'M0 1 H' + (x - y) + ' L' + x + ' ' + y);
        dots[i].setAttribute('cx', x);
        dots[i].setAttribute('cy', y);
      });
      drawn = null;
      requestDraw();
    }

    function update() {
      layers.forEach((layer, i) => {
        const cue = (i + 1) / 5;
        const delta = state.progress - cue;
        const amount = Math.max(0, Math.min(1, (delta + .05) / .05, (.15 - delta) / .04));
        layer.style.opacity = amount;
        lines[i].style.strokeDashoffset = 1 - amount;
        dots[i].style.opacity = Math.max(0, amount * 5 - 4);
      });
      draw();
    }

    // Start ten requests on approach. Limit subsequent low-priority work to three at once.
    function loadFrame(index) {
      const image = new Image();
      pending.add(image);
      image.decoding = 'async';
      image.fetchPriority = index < batch ? 'auto' : 'low';
      image.onload = image.onerror = () => {
        if (!active) return;
        pending.delete(image);
        image.onload = image.onerror = null;
        if (image.naturalWidth) {
          frames[index] = image;
          requestDraw();
        }
        while (pending.size < 3 && next < config.count) loadFrame(next++);
        if (!pending.size && !frames.length) {
          dispose();
          cleanup = null;
          section.hidden = poster.hidden;
          ScrollTrigger.refresh();
        }
      };
      image.src = frameURL(config, index);
    }

    section.classList.add('is-sequence');
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.to(state, {
      progress: 1, ease: 'none', onUpdate: update,
      scrollTrigger: {
        id: 'anatomy', trigger: section, start: 'top top', pin: true,
        end: () => '+=' + Math.round(section.offsetHeight * 3),
        scrub: .5, refreshPriority: 1
      }
    });

    const size = new ResizeObserver(resize);
    size.observe(canvas);
    window.addEventListener('resize', resize);
    resize();
    const near = new IntersectionObserver(entries => {
      if (!active || !entries.some(entry => entry.isIntersecting)) return;
      near.disconnect();
      while (next < batch) loadFrame(next++);
    }, { rootMargin: '0px 0px -5% 0px' });
    near.observe(section);

    function dispose() {
      active = false;
      near.disconnect();
      size.disconnect();
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(tick);
      pending.forEach(image => {
        image.onload = image.onerror = null;
        image.removeAttribute('src');
      });
      const wasPinned = tween.scrollTrigger.isActive;
      tween.scrollTrigger.kill();
      tween.kill();
      section.classList.remove('is-sequence');
      layers.forEach((layer, i) => {
        layer.style.opacity = '';
        lines[i].style.strokeDashoffset = '';
        dots[i].style.opacity = '';
      });
      canvas.width = canvas.height = 0;
      if (wasPinned) section.scrollIntoView({ behavior: 'instant' });
    }
    return dispose;
  }

  function configure() {
    const hadSequence = !!cleanup;
    cleanup?.();
    cleanup = null;
    const config = assets.anatomy?.[small.matches ? 'mobile' : 'desktop'];
    const hasFrames = config?.base?.trim() && Number.isInteger(config.count) &&
      config.count > 0 && config.ext;
    const still = assets.anatomyPoster?.trim() || (hasFrames && frameURL(config, 0));
    const animate = hasFrames && config.count > 1 && !reduced.matches &&
      window.gsap && window.ScrollTrigger && canvas.getContext('2d');

    section.hidden = !still;
    if (!still) {
      if (hadSequence) window.ScrollTrigger?.refresh();
      return;
    }

    poster.hidden = false;
    let canTryFrame = !animate && hasFrames && !!assets.anatomyPoster?.trim();
    poster.onerror = () => {
      if (canTryFrame) {
        canTryFrame = false;
        poster.src = frameURL(config, 0);
        return;
      }
      poster.hidden = true;
      if (!section.classList.contains('is-sequence')) {
        section.hidden = true;
        window.ScrollTrigger?.refresh();
      }
    };
    if (animate && !assets.anatomyPoster?.trim()) {
      poster.hidden = true;
      poster.removeAttribute('src');
    } else {
      poster.src = still;
    }
    if (animate) cleanup = play(config);
    if (animate || hadSequence) window.ScrollTrigger?.refresh();
  }

  document.addEventListener('motionready', () => {
    if (assets.anatomy?.[small.matches ? 'mobile' : 'desktop']?.base) configure();
  }, { once: true });
  small.addEventListener('change', configure);
  reduced.addEventListener('change', configure);
  configure();
})();
