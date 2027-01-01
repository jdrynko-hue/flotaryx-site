/* Progressive enhancement for the marketing homepage. sky.js is the sole
   owner of the moving background, the dashboard's drift and the motion switch. */
(() => {
  'use strict';
  const root = document.body;
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const main = one('main'), header = one('.site-header'), intro = one('.fx-intro');
  if (!root.classList.contains('fx-home') || !main || !header || !intro ||
      !window.matchMedia || !window.IntersectionObserver || !window.ResizeObserver ||
      !Element.prototype.animate || !window.CSS || !CSS.supports('translate', '0 1px') ||
      !CSS.supports('clip-path', 'inset(0 round 20px)')) return;

  const timing = {
    badge: 52, travel: .44, maxTravel: 370, exit: .23, withdraw: .022,
    stagger: 76, duration: 620, shift: 26, easing: 'cubic-bezier(.18,.74,.2,1)'
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const simple = navigator.connection?.saveData || navigator.deviceMemory <= 2 ||
    navigator.hardwareConcurrency <= 2;
  const bound = x => Math.max(0, Math.min(1, x));
  const ease = (x, start, end) => {
    const t = bound((x - start) / (end - start));
    return t * t * (3 - 2 * t);
  };
  // Some engines report fractional anchor corrections even when a scroll
  // returns to the same device pixel. Keep both origins on that pixel grid.
  const pixel = n => Math.round(n * devicePixelRatio) / devicePixelRatio;
  const px = n => n.toFixed(2) + 'px';
  const playing = new Set();
  const panels = [];
  let active = false, frame = 0, counterFrame = 0, restoreCount = null;
  let vh, head, lastY, introEnd, lastDepth, dirty = true;

  // A decorative sibling only. The original headings, controls and images
  // are always laid out at their full, localized size.
  const sprites = [
    ['#personal-preview > .wrap', 'document'],
    ['#fleet-readiness > .wrap', 'van'],
    ['#fleet-garage-example > .wrap', 'work'],
    ['.end-cta', 'brand']
  ];
  for (const [selector, name] of sprites) {
    const node = one(selector);
    if (!node || (name !== 'brand' && !one('#fx-' + name))) continue;
    const badge = document.createElement('span');
    badge.className = 'fx-shutter';
    badge.setAttribute('aria-hidden', 'true');
    if (name === 'brand') {
      const logo = document.createElement('span');
      logo.className = 'fx-emblem';
      badge.append(logo);
    } else {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'fx-icon');
      const use = document.createElementNS(svg.namespaceURI, 'use');
      use.setAttribute('href', '#fx-' + name);
      svg.append(use);
      badge.append(svg);
    }
    node.append(badge);
    panels.push({ node, last: null, end: selector === '.end-cta' });
  }

  // Read geometry on layout changes only. Browser scroll restoration, font
  // replacement and mobile browser chrome all use the current viewport.
  function measure(y) {
    dirty = false;
    vh = innerHeight;
    head = header.getBoundingClientRect().bottom;
    const available = vh - head;
    const bottom = document.documentElement.scrollHeight;
    const travel = Math.min(timing.maxTravel, available * timing.travel);
    introEnd = intro.getBoundingClientRect().bottom + y - head;
    for (const panel of panels) {
      const box = panel.node.getBoundingClientRect();
      panel.top = pixel(box.top + y);
      panel.width = box.width;
      panel.height = box.height;
      // The final button must be completely open before reaching the footer.
      panel.travel = Math.min(travel, bottom - panel.top - 36);
      // Do not close a tall mobile panel while there is still text to read.
      panel.exit = panel.end || box.height > available * .9 ? 0 :
        Math.min(available * timing.exit, box.height * .56, 184);
    }
  }

  function reset(panel) {
    if (panel.last === null) return;
    panel.node.classList.remove('fx-opening');
    panel.last = null;
  }

  // Geometry is a pure function of scroll position. There is deliberately no
  // velocity, interpolation over time, pinning, extra height or scroll handler
  // that can prevent the browser from scrolling.
  function morph(panel, y) {
    const { node, top, width, height, travel, exit } = panel;
    const enter = y + vh - top, leave = top + height - y - head;
    const closing = exit > 96 && leave < exit;
    const span = closing ? exit : travel;
    const distance = closing ? leave : enter;
    if (distance >= span || enter <= 0 || leave <= 0 || span < 96 ||
        width < 100 || height < timing.badge || node.contains(document.activeElement)) {
      reset(panel);
      return;
    }
    const size = timing.badge;
    const t = bound((distance - size * .72) / (span - size * .72));
    const key = closing ? -1 - t : t;
    if (panel.last === key) return;
    panel.last = key;

    // Square first, then the sides unfold. The symbol stays centred in the
    // visible tile until it gives way to the heading and then the body.
    const square = Math.min(height, size + 30 * ease(t, 0, .28));
    const wide = ease(t, .15, .59);
    const x = (width - square) * (1 - wide) / 2;
    const band = Math.min(height, square + (Math.max(square, span * .53) - square) * wide);
    const cut = (height - band) * (1 - ease(t, .52, .87));
    const title = ease(t, .59, .82), detail = ease(t, .65, .96);
    // Release the mask before the final shadow so the full frame never snaps.
    const bleed = 34 * ease(t, .81, 1);
    const style = node.style;
    style.setProperty('--fx-cut', [closing ? cut : 0, x, closing ? 0 : cut, x].map(v => px(v - bleed)).join(' '));
    style.setProperty('--fx-round', px((16 + 10 * ease(t, 0, .3) - 5 * wide) * (1 - ease(t, .72, .98))));
    style.setProperty('--fx-cover', (1 - ease(t, .54, .82)).toFixed(3));
    style.setProperty('--fx-symbol', (1 - ease(t, .46, .63)).toFixed(3));
    style.setProperty('--fx-title', title.toFixed(3));
    style.setProperty('--fx-detail', detail.toFixed(3));
    style.setProperty('--fx-lift', px(10 * (1 - title)));
    style.setProperty('--fx-rise', px(14 * (1 - detail)));
    node.classList.add('fx-opening');
  }

  function draw() {
    frame = 0;
    if (!active || document.hidden) return;
    const y = window.scrollY;
    if (dirty) measure(y);
    if (Math.abs(y - lastY) > vh * .28) playing.forEach(anim => anim.cancel());
    lastY = y;
    if (simple) return;
    const depth = y > 0 && y < introEnd ? ease(y / introEnd, 0, .96) : 0;
    if (depth !== lastDepth) {
      intro.classList.toggle('fx-receding', depth > 0);
      if (depth) intro.style.setProperty('--fx-distance', (1 - timing.withdraw * depth).toFixed(5));
      lastDepth = depth;
    }
    for (const panel of panels) morph(panel, pixel(y));
  }

  function schedule() {
    if (active && !frame) frame = requestAnimationFrame(draw);
  }
  function invalidate() {
    dirty = true;
    schedule();
  }

  function animate(node, frames, duration = timing.duration, delay = 0) {
    if (!active || !node || node.matches(':focus-within')) return;
    const anim = node.animate(frames, { duration, delay, easing: timing.easing, fill: 'backwards' });
    playing.add(anim);
    anim.onfinish = anim.oncancel = () => playing.delete(anim);
  }

  function reveal(node, shift, delay, start = 0, scale = .975) {
    animate(node, [
      { opacity: start, translate: '0 ' + shift + 'px', scale },
      { opacity: 1, translate: '0 0', scale: 1 }
    ], simple ? 350 : timing.duration, delay);
  }

  // Preserve the actual, localized accessible value through the whole animation.
  function counter() {
    const node = one('.fx-visual .count');
    if (!node || !/^\d+%$/.test(node.textContent)) return;
    const value = parseInt(node.textContent, 10);
    const copy = document.createElement('span');
    copy.setAttribute('aria-hidden', 'true');
    const original = node.style.color;
    const start = performance.now();
    node.append(copy);
    node.classList.add('fx-counter');
    node.style.color = 'transparent';
    restoreCount = () => {
      copy.remove();
      node.classList.remove('fx-counter');
      node.style.color = original;
      restoreCount = null;
    };
    function tick(now) {
      const t = bound((now - start) / 920);
      const label = Math.round(value * (1 - Math.pow(1 - t, 3))) + '%';
      if (copy.textContent !== label) copy.textContent = label;
      if (t < 1 && active && scrollY < vh) counterFrame = requestAnimationFrame(tick);
      else restoreCount();
    }
    tick(start);
  }

  function hero() {
    if (scrollY > 32 || location.hash) return;
    const line = !simple && one('.fx-visual .plot path[stroke-width]');
    const length = line ? line.getTotalLength() : 0;
    reveal(one('.fx-head h1'), 10, 0, .88, 1);
    reveal(one('.fx-head .hero-lead'), 12, 40, .76, 1);
    all('.fx-actions .button').forEach((a, i) => reveal(a, 14, 75 + i * 65, .68, 1));
    if (simple) return;
    reveal(one('.fx-visual .notice'), 15, 100, .5);
    reveal(one('.fx-visual .chart'), 21, 120, .5);
    if (line) {
      animate(line, [
        { strokeDasharray: String(length), strokeDashoffset: String(length) },
        { strokeDasharray: String(length), strokeDashoffset: '0' }
      ], 1060, 90);
      animate(one('.fx-visual .plot path[fill^="url"]'), [{ opacity: 0 }, { opacity: 1 }], 780, 170);
      all('.fx-visual .plot circle').forEach(dot =>
        animate(dot, [{ opacity: 0 }, { opacity: dot.getAttribute('opacity') || 1 }], 320, 780));
    }
    counter();
  }

  // Only short, one-shot entrances use a clock. A restored or deep-linked
  // section already in reading position is never faded out and back in.
  const visibleOnce = new IntersectionObserver(entries => {
    const starts = new Map();
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const node = entry.target;
      visibleOnce.unobserve(node);
      if (!active || entry.boundingClientRect.top < vh * .62 || node.matches(':focus-within')) continue;
      const parent = node.parentElement;
      const position = starts.get(parent) || 0;
      starts.set(parent, position + 1);
      const delay = simple ? 0 : Math.min(position, 3) * timing.stagger;
      if (node.matches('.timeline')) {
        if (simple) continue;
        node.classList.add('fx-progressing');
        node.addEventListener('animationend', () => node.classList.remove('fx-progressing'), { once: true });
        continue;
      }
      reveal(node, simple ? 10 : timing.shift, delay, simple ? .72 : 0, simple ? 1 : .975);
      if (simple) continue;
      node.querySelectorAll('.demo-bars i').forEach((bar, i) =>
        animate(bar, [{ transform: 'scaleX(0)', transformOrigin: 'left' },
          { transform: 'scaleX(1)', transformOrigin: 'left' }], 590, delay + 165 + i * timing.stagger));
      if (node.matches('.plan.best')) {
        animate(node, [{ outline: '1px solid #ffb63200', outlineOffset: '0px' },
          { outline: '1px solid #ffb6327a', outlineOffset: '2px' },
          { outline: '1px solid #ffb63200', outlineOffset: '6px' }], 760, delay + 180);
      }
    }
  }, { rootMargin: '0px 0px 6px' });

  let initial = true;
  function sync() {
    const enabled = !reduced.matches && !root.classList.contains('fx-reduce');
    if (enabled !== active) {
      active = enabled;
      if (active) {
        dirty = true;
        lastY = window.scrollY;
        draw();
        if (initial) hero();
        all('.module,.showcase .browser,.showcase .phone,.section-head,.role,.feature,' +
            '.report-explorer,.film-box,.calc-inputs,.calc-output,.plan-group-head,.plan,.timeline,.timeline li')
          .forEach(node => visibleOnce.observe(node));
      } else {
        visibleOnce.disconnect();
        playing.forEach(anim => anim.cancel());
        cancelAnimationFrame(counterFrame);
        if (restoreCount) restoreCount();
        panels.forEach(reset);
        intro.classList.remove('fx-receding');
        lastDepth = 0;
        one('.timeline')?.classList.remove('fx-progressing');
      }
    }
    initial = false;
  }

  // Original handlers own all prices and media sources. React only to their
  // final values and only within the visible part of the page.
  document.addEventListener('flotaryx:currency', () => {
    if (!active || simple) return;
    const prices = all('.plan-amount, .plan-year, .calc-result').filter(price => {
      const rect = price.getBoundingClientRect();
      return rect.bottom > head && rect.top < vh;
    });
    for (const price of prices) reveal(price, 5, 0, .6, 1);
  });
  document.addEventListener('click', event => {
    if (active && !simple && event.target.closest('[data-report]')) {
      reveal(one('#report-image'), 6, 0, .65, 1);
    }
  });
  document.addEventListener('focusin', event => {
    playing.forEach(anim => {
      if (anim.effect?.target?.contains(event.target)) anim.cancel();
    });
    schedule();
  });
  document.addEventListener('focusout', schedule);
  document.addEventListener('visibilitychange', invalidate);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', invalidate);
  window.addEventListener('pageshow', invalidate);
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['class'] });
  reduced.addEventListener('change', sync);
  const observer = new ResizeObserver(invalidate);
  [header, intro, main, ...panels.map(panel => panel.node)].forEach(node => observer.observe(node));
  document.fonts.ready.then(invalidate);
  // Let the original scripts finish localising and sizing the first screen.
  // Read the finished geometry before adding entrance effects in the next frame.
  const start = () => requestAnimationFrame(sync);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
