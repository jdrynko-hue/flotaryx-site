/* Flotaryx – Relay Motion: panels, scroll reveals, product presentation and prices.
   Uses only the browser (Web Animations, IntersectionObserver, CSS 3D). The page
   stays complete without this file: everything below is added on top of it. */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 800px)');
  const one = (q, from = document) => from.querySelector(q);
  const all = (q, from = document) => [...from.querySelectorAll(q)];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const moving = () => !reduced.matches && !document.body.classList.contains('fx-reduce');
  const esc = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // The price script announces the English currency while the page is starting.
  let market = '';
  const marketListeners = [];
  document.addEventListener('flotaryx:currency', event => {
    market = event.detail;
    marketListeners.forEach(run => run());
  });

  document.addEventListener('DOMContentLoaded', () => {
    const lang = root.lang || 'en';
    const words = {};
    for (const [key, values] of Object.entries(window.FLOTARYX_RELAY_WORDS)) words[key] = values[lang] || values.en;
    const say = (key, values = {}) => Object.entries(values).reduce((text, [k, v]) => text.replace('{' + k + '}', v), words[key]);

    /* ---------- sample money, the same rates as the interactive Fleet preview ---------- */
    const factors = { PLN: 1, GBP: .2, USD: .2, EUR: .235 };
    const sample = () => {
      const code = lang === 'en' && market === 'usd' ? 'USD' : words.currency;
      const locale = code === 'USD' ? 'en-US' : words.locale;
      const whole = new Intl.NumberFormat(locale, { style: 'currency', currency: code, maximumFractionDigits: 0 });
      const exact = new Intl.NumberFormat(locale, { style: 'currency', currency: code, minimumFractionDigits: 2, maximumFractionDigits: 3 });
      return {
        locale,
        money: v => whole.format(Math.round(v * factors[code])),
        rate: v => exact.format(v * factors[code]) + '/km',
      };
    };

    /* ---------- counters ---------- */
    const counting = new WeakMap();
    function count(node, value, format, ms = 900) {
      cancelAnimationFrame(counting.get(node));
      if (!moving()) { node.textContent = format(value); return; }
      const start = performance.now();
      const step = now => {
        const t = clamp((now - start) / ms);
        node.textContent = format(t < 1 ? value * (1 - Math.pow(1 - t, 4)) : value);
        if (t < 1 && node.isConnected) counting.set(node, requestAnimationFrame(step));
      };
      step(start);
    }

    /* ---------- opening: a ring of light becomes the logo ---------- */
    const mark = one('.site-header .brand img');
    function opening() {
      if (!mark || !moving() || scrollY > 40 || location.hash) return;
      const ring = document.createElement('div');
      ring.className = 'rx-ring';
      ring.setAttribute('aria-hidden', 'true');
      ring.innerHTML = '<svg viewBox="0 0 64 64"><defs><linearGradient id="rx-arc" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8ae4b6"/><stop offset=".55" stop-color="#ffe3a1"/><stop offset="1" stop-color="#ffb632"/></linearGradient></defs>' +
        '<rect width="64" height="64" rx="16" fill="#0E1F1A"/><circle cx="32" cy="32" r="27" fill="none" stroke="url(#rx-arc)" stroke-width="2.2" stroke-linecap="round" pathLength="100"/>' +
        '<g fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18H27L38 46H50" stroke="#F6F3EA" pathLength="100"/><path d="M50 18H37L26 46H14" stroke="#F2A81D" pathLength="100"/></g></svg>';
      document.body.append(ring);
      const to = mark.getBoundingClientRect();
      const size = Math.min(innerWidth, innerHeight) * .34;
      const x = innerWidth * .5 - size / 2, y = innerHeight * .46 - size / 2;
      const TOTAL = 1350;
      const run = (node, frames, options = {}) => node.animate(frames, { duration: TOTAL, fill: 'both', easing: 'linear', ...options });
      const place = (left, top, scale) => `translate(${left}px,${top}px) scale(${scale})`;
      ring.style.width = ring.style.height = size + 'px';
      const fly = run(ring, [
        { transform: place(x, y, 1), easing: 'linear' },
        { transform: place(x, y, 1), offset: .5, easing: 'cubic-bezier(.6,0,.2,1)' },
        { transform: place(to.left, to.top, to.width / size) },
      ]);
      const [back, circle, p1, p2] = all('rect, circle, path', ring);
      run(circle, [
        { strokeDasharray: '2 98', strokeDashoffset: 25, opacity: 0, transform: 'rotate(-120deg)' },
        { opacity: 1, offset: .12 },
        { strokeDasharray: '100 0', strokeDashoffset: -20, opacity: 1, transform: 'rotate(60deg)', offset: .44, easing: 'ease-in' },
        { strokeDasharray: '100 0', strokeDashoffset: -20, opacity: 0, transform: 'rotate(110deg) scale(.72)', offset: .68 },
        { strokeDasharray: '100 0', strokeDashoffset: -20, opacity: 0, transform: 'rotate(110deg) scale(.72)' },
      ]);
      for (const path of [p1, p2]) run(path, [
        { strokeDasharray: '0 100', opacity: 0 }, { strokeDasharray: '0 100', opacity: 0, offset: .3 },
        { strokeDasharray: '4 100', opacity: 1, offset: .33, easing: EASE }, { strokeDasharray: '100 0', opacity: 1, offset: .72 },
        { strokeDasharray: '100 0', opacity: 1 },
      ]);
      run(back, [{ opacity: 0 }, { opacity: 0, offset: .55 }, { opacity: 1, offset: .9 }, { opacity: 1 }]);
      const hide = run(mark, [{ opacity: 0 }, { opacity: 0 }]);
      const finish = () => { hide.cancel(); ring.remove(); };
      fly.onfinish = fly.oncancel = finish;
      // Whatever happens to the animation, the real logo is back within the limit.
      setTimeout(finish, 1500);
    }

    /* ---------- hero: one repair, six steps ---------- */
    const visual = one('.fx-visual');
    const cut = text => text.split(' · ')[0];
    const lines = [['lamp', 240], ['labour', 160]];
    const tone = ['red', 'red', 'amber', 'amber', 'green', 'green'];
    const steps = ['report', 'sees', 'gets', 'quote', 'approves', 'back'];
    const state = [words.fault, words.fault, words.waiting, cut(words.prioApproval), words.approved, words.ready];
    const tick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
    const pill = (text, kind) => '<span class="rx-pill ' + kind + '">' + esc(text) + '</span>';
    const checkRow = (name, bad) => '<li><b>' + esc(name) + '</b><span class="rx-choice' + (bad ? '' : ' on') + '">' + (bad ? '' : tick) + esc(words.ok) +
      '</span><span class="rx-choice' + (bad ? ' on bad' : '') + '">' + (bad ? tick : '') + esc(words.fault) + '</span></li>';
    const estimate = button => '<dl class="rx-lines">' + lines.map(([name, value]) => '<div><dt>' + esc(words[name]) + '</dt><dd data-sum="' + value + '"></dd></div>').join('') +
      '<div class="sum"><dt>' + esc(words.total) + '</dt><dd data-sum="400"></dd></div></dl>' + button;
    const scenes = [
      [words.check, '<ul class="rx-checks">' + checkRow(words.tyres) + checkRow(words.brakes) + checkRow(words.lights, true) + '</ul>'],
      [words.overview, '<div class="rx-kpis"><div><span>' + esc(words.kpiReady) + '</span><strong data-num="17"></strong><small>' + esc(say('ofVehicles', { n: 24 })) + '</small></div><div class="alert"><span>' + esc(words.fault) + '</span><strong data-num="1"></strong><small>FX 2438</small></div></div>' +
        '<div class="rx-row hot"><div><b>FX 2438</b><small>' + esc(words.lamp) + '</small></div>' + pill(words.fault, 'red') + '</div>'],
      ['Flotaryx Garage', '<div class="rx-row hot"><div><b>FX 2438</b><small>' + esc(words.lamp) + '</small></div>' + pill(words.waiting, 'amber') + '</div><span class="rx-button press">' + esc(words.accept) + '</span>'],
      ['Flotaryx Garage', estimate(pill(cut(words.prioApproval), 'amber'))],
      ['Flotaryx Fleet', estimate('<span class="rx-button press">' + esc(words.approve) + '</span>')],
      [words.overview, '<div class="rx-done">' + tick + '<b>' + esc(words.ready) + '</b><small>FX 2438 · Ford Transit</small></div><div class="rx-track"><i></i></div><p class="rx-ratio">' + esc(words.kpiReady) + '<b data-num="18"></b></p>'],
    ];
    let deck, chosen = -1, timer = 0, held = false, seen = false;
    const note = (node, kind, value) => count(node, value, kind === 'sum' ? sample().money : v => {
      const text = new Intl.NumberFormat(words.locale).format(Math.round(v));
      return text;
    }, 800);
    function fill(scene) {
      for (const node of all('[data-sum]', scene)) note(node, 'sum', Number(node.dataset.sum));
      for (const node of all('[data-num]', scene)) note(node, 'num', Number(node.dataset.num));
    }
    function show(index) {
      if (index === chosen) return;
      chosen = index;
      all('.rx-steps li', deck).forEach((item, i) => {
        item.classList.toggle('past', i < index);
        item.classList.toggle('now', i === index);
        one('button', item).toggleAttribute('aria-current', false);
        if (i === index) one('button', item).setAttribute('aria-current', 'step');
      });
      deck.style.setProperty('--at', index / (steps.length - 1));
      all('.rx-scene', deck).forEach((scene, i) => {
        scene.classList.toggle('now', i === index);
        scene.classList.toggle('past', i < index);
        if (i === index) fill(scene);
      });
      one('.rx-app-title', deck).textContent = scenes[index][0];
      const badge = one('.rx-app-state', deck);
      badge.className = 'rx-pill rx-app-state ' + tone[index];
      badge.textContent = state[index];
      if (moving()) badge.animate([{ transform: 'scale(.86)', opacity: .3 }, { transform: 'scale(1)', opacity: 1 }], { duration: 420, easing: EASE });
    }
    function play() {
      clearTimeout(timer);
      if (!deck) return;
      const go = seen && !held && moving() && !document.hidden;
      deck.classList.toggle('playing', go);
      if (go) timer = setTimeout(() => { show((chosen + 1) % steps.length); play(); }, chosen === steps.length - 1 ? 3600 : 2700);
    }
    if (visual) {
      deck = document.createElement('div');
      deck.className = 'rx-deck';
      deck.setAttribute('role', 'group');
      const title = one('#fleet-garage-example-title');
      deck.setAttribute('aria-label', (title ? title.textContent + '. ' : '') + words.sample);
      deck.innerHTML = '<div class="rx-plane"><div class="rx-rail"><ol class="rx-steps">' +
        steps.map(key => '<li><button type="button"><i aria-hidden="true">' + tick + '</i><span>' + esc(words[key]) + '</span></button></li>').join('') +
        '</ol></div><div class="rx-app" aria-hidden="true"><div class="rx-app-bar"><svg viewBox="0 0 24 24"><path d="M20 12H5m6-6-6 6 6 6"/></svg><b class="rx-app-title"></b></div><div class="rx-app-head"><div><strong>FX 2438</strong><small>Ford Transit</small></div><span></span></div><div class="rx-scenes">' +
        scenes.map(([, body]) => '<div class="rx-scene">' + body + '</div>').join('') + '</div></div></div>';
      one('.rx-app-head > span', deck).className = 'rx-pill rx-app-state';
      visual.append(deck);
      all('.rx-steps button', deck).forEach((button, i) => button.addEventListener('click', () => { held = true; show(i); play(); }));
      deck.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { deck.dataset.was = held ? 1 : ''; held = true; play(); } });
      deck.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') { held = !!deck.dataset.was; play(); } });
      show(0);
      new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; play(); }, { threshold: .15 }).observe(deck);
      document.addEventListener('visibilitychange', play);
      marketListeners.push(() => fill(one('.rx-scene.now', deck)));
      addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse' || scrollY > innerHeight || !moving()) return;
        deck.style.setProperty('--tx', (event.clientX / innerWidth - .5).toFixed(3));
        deck.style.setProperty('--ty', (event.clientY / innerHeight - .5).toFixed(3));
      }, { passive: true });
    }

    /* ---------- product presentation: pinned for a moment, content follows the scroll ---------- */
    const explorer = one('.report-explorer');
    const sum = list => list.reduce((a, b) => a + b, 0);
    function fleetData() {
      // The same sample fleet as /proto/studio.js, so both places show equal numbers.
      const vehicles = Array.from({ length: 24 }, (_, i) => ({
        id: 'FX ' + (2424 + i), model: ['Ford Transit', 'Renault Master', 'Mercedes Sprinter', 'Toyota Proace'][i % 4],
        months: Array.from({ length: 6 }, (_, m) => ({
          cost: [100 + (i * 163 + m * 185) % 900 + (m === 4 && i % 3 === 0 ? 700 : 0), 1280 + i % 4 * 130, 80 + (i * 91 + m * 42) % 490],
          days: (i + m * 3) % 7 === 0 ? 3 : (i * 3 + m) % 9 === 0 ? 1 : 0,
          km: i % 8 === 0 && m > 1 ? null : 1550 + (i * 409 + m * 233) % 2500,
        })),
        due: [i === 15 ? null : i < 3 ? -i - 2 : i * 3 + 2, i === 20 ? null : i < 6 ? i + 3 : i * 4 + 20],
      }));
      const months = Array.from({ length: 6 }, (_, m) => [0, 1, 2].map(c => sum(vehicles.map(v => v.months[m].cost[c]))));
      const rates = vehicles.filter(v => v.months.every(m => m.km !== null)).map(v => {
        const cost = sum(v.months.map(m => sum(m.cost))), km = sum(v.months.map(m => m.km));
        return { id: v.id, model: v.model, cost, km, rate: cost / km };
      }).sort((a, b) => b.rate - a.rate);
      const due = vehicles.flatMap(v => v.due);
      return {
        months, rates, total: sum(months.flat()), days: sum(vehicles.flatMap(v => v.months.map(m => m.days))),
        due: [due.filter(d => d !== null && d < 0).length, due.filter(d => d !== null && d >= 0 && d <= 14).length,
          due.filter(d => d !== null && d > 14).length, due.filter(d => d === null).length],
      };
    }
    function buildStage() {
      if (!explorer) return;
      const data = fleetData();
      const fleetButtons = all('[data-report]', explorer);
      const open = one('#report-open'), figure = one('.report-preview', explorer), image = one('#report-image');
      const s = key => words[key];
      const whole = v => new Intl.NumberFormat(words.locale).format(Math.round(v));
      const kpi = (label, value, kind, sub, tint = '') => '<div class="' + tint + '"><span>' + esc(label) + '</span><strong data-to="' + value + '" data-as="' + kind + '"></strong><small>' + esc(sub) + '</small></div>';
      const bar = (label, text, part, colour) => '<div class="rx-bar"><span>' + esc(label) + '<b' + text + '</b></span><i><em style="--w:' + (part * 100).toFixed(1) + '%;--c:' + colour + '"></em></i></div>';
      const num = (value, kind = 'num') => ' data-to="' + value + '" data-as="' + kind + '">';
      const row = (name, sub, badge, kind) => '<div class="rx-row"><div><b>' + esc(name) + '</b><small>' + esc(sub) + '</small></div>' + pill(badge, kind) + '</div>';
      const head = (title, text) => '<header><span class="rx-sample">' + esc(s('sample')) + '</span><h4>' + esc(title) + '</h4><p>' + esc(text) + '</p></header>';
      const peak = Math.max(...data.months.map(sum));
      const shades = ['#146149', '#79c6a7', '#557da6'];
      const monthName = m => new Intl.DateTimeFormat(sample().locale, { month: 'short', timeZone: 'UTC' }).format(Date.UTC(2026, 6 + m, 15));
      const html = {
        overview: () => head(s('overview'), s('overviewDesc')) + '<div class="rx-kpis three">' +
          kpi(s('kpiReady'), 18, 'num', say('ofVehicles', { n: 24 }), 'good') + kpi(s('inService'), 5, 'num', s('kpiServiceSub')) + kpi(s('overdue'), 3, 'num', s('kpiOverdueSub'), 'alert') + '</div>' +
          '<div class="rx-two"><section><h5>' + esc(s('today')) + '</h5>' + row('FX 2442', s('prioApproval'), s('inService'), 'green') + row('FX 2443', s('prioSuspension'), s('inService'), 'green') + row('FX 2447', s('prioBrake'), s('stopped'), 'red') + row('FX 2426 · ' + s('kindInspection'), new Intl.DateTimeFormat(sample().locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(Date.UTC(2026, 11, 9)), s('overdue'), 'red') + '</section>' +
          '<section><h5>' + esc(s('readiness')) + '</h5>' + bar(s('ready'), num(18), 18 / 24, '#0e4133') + bar(s('inService'), num(5), 5 / 24, '#3c9073') + bar(s('stopped'), num(1), 1 / 24, '#aa423b') + '</section></div>',
        costs: () => head(s('costs'), s('costsDesc')) + '<div class="rx-kpis three">' +
          kpi(s('actual'), data.total, 'money', s('actualSub'), 'good') + kpi(s('downDays'), data.days, 'num', s('downDaysSub')) + kpi(s('estCost'), data.days * 320, 'money', say('rateSub', { rate: sample().money(320) }), 'warn') + '</div>' +
          '<section><h5>' + esc(s('byMonth')) + '</h5><div class="rx-columns">' + data.months.map((m, i) => '<div style="--i:' + i + '"><b data-to="' + sum(m) + '" data-as="money"></b><span style="height:' + (sum(m) / peak * 100).toFixed(1) + '%">' +
            m.map((v, c) => '<i style="flex:' + v + ';background:' + shades[c] + '"></i>').join('') + '</span><small>' + esc(monthName(i)) + '</small></div>').join('') + '</div><p class="rx-key">' +
          ['catService', 'catLeasing', 'catOther'].map((k, c) => '<span><i style="background:' + shades[c] + '"></i>' + esc(s(k)) + '</span>').join('') + '</p></section>',
        efficiency: () => head(s('efficiency'), s('efficiencyDesc')) + '<div class="rx-kpis three">' +
          kpi(s('efficiency'), sum(data.rates.map(r => r.cost)) / sum(data.rates.map(r => r.km)), 'rate', s('cpkSub'), 'good') + kpi(s('comparable'), data.rates.length, 'num', say('comparableSub', { n: 24 })) + kpi(s('gaps'), 24 - data.rates.length, 'num', s('gapsSub'), 'warn') + '</div>' +
          '<section><h5>' + esc(s('ranking')) + '</h5>' + data.rates.slice(0, 5).map(r => bar(r.id + ' · ' + r.model, num(r.rate, 'rate'), r.rate / data.rates[0].rate, '#146149')).join('') + '</section>',
        deadlines: () => head(s('deadlines'), s('deadlinesDesc')) + '<div class="rx-kpis three">' +
          kpi(s('overdue'), data.due[0], 'num', s('overdueSub'), 'alert') + kpi(s('soon'), data.due[1], 'num', s('soonSub'), 'warn') + kpi(s('noDate'), data.due[3], 'num', s('noDateSub')) + '</div>' +
          '<section><h5>' + esc(s('distribution')) + '</h5>' + [['overdue', '#aa423b'], ['soon', '#b76a09'], ['later', '#146149'], ['noDate', '#557da6']].map(([k, c], i) => bar(s(k), num(data.due[i]), data.due[i] / Math.max(...data.due), c)).join('') + '</section>',
        garage: () => head('Garage', one('.module-garage p').textContent) + '<section class="rx-orders">' +
          row('FX 2438 · Ford Transit', s('lamp'), s('waiting'), 'amber') + row('FX 2443 · Toyota Proace', s('prioSuspension'), s('inProgress'), 'green') + row('FX 2442 · Mercedes Sprinter', s('brakes'), s('awaitingApproval'), 'amber') + row('FX 2431 · Toyota Proace', s('tyres'), s('readyCollection'), 'green') + '</section>' +
          '<ol class="rx-flow">' + ['received', 'diagnosing', 'awaitingApproval', 'inProgress', 'readyCollection'].map(k => '<li>' + esc(s(k)) + '</li>').join('') + '</ol>',
        personal: () => '<div class="rx-shots">' + all('.product-demo-personal img').map(img => '<img src="' + esc(img.getAttribute('src')) + '" width="1240" height="588" decoding="async" alt="">').join('') + '</div>',
      };
      const more = [['garage', '.module-garage'], ['personal', '.module-personal']].map(([name, from]) => {
        const card = one(from), button = document.createElement('button');
        button.type = 'button';
        button.dataset.module = name;
        button.setAttribute('aria-pressed', 'false');
        button.innerHTML = '<strong>' + esc(one('h2', card).textContent) + '</strong><span>' + esc(one('p', card).textContent) + '</span>';
        one('.report-choices', explorer).append(button);
        return button;
      });
      const buttons = [...fleetButtons, ...more];
      const label = open.textContent;
      const live = document.createElement('div');
      live.className = 'rx-live-panel';
      live.setAttribute('aria-hidden', 'true');
      const frame = document.createElement('div');
      frame.className = 'rx-frame';
      image.before(frame);
      frame.append(live, image, ...all('.fx-image-expand', figure));
      const pin = document.createElement('div');
      pin.className = 'rx-pin';
      explorer.before(pin);
      pin.append(explorer);

      const format = { num: whole, money: v => sample().money(v), rate: v => sample().rate(v) };
      let current = -1, quiet = false, aim = -1, aimTimer = 0;
      function view(index, force = false) {
        if (index === current && !force) return;
        const from = current;
        current = index;
        const name = buttons[index].dataset.report || buttons[index].dataset.module;
        const old = live.lastElementChild, card = document.createElement('div');
        card.className = 'rx-view rx-view-' + name;
        card.innerHTML = html[name]();
        live.append(card);
        for (const node of all('[data-to]', card)) count(node, Number(node.dataset.to), format[node.dataset.as], force ? 1 : 950);
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
        const module = name === 'garage' || name === 'personal';
        frame.classList.toggle('rx-module', module);
        image.tabIndex = module ? -1 : 0;
        if (module) {
          const link = one('.module-' + name + ' .button');
          open.href = link.href;
          open.textContent = link.textContent;
        } else {
          open.textContent = label;
          quiet = true;
          buttons[index].click();
          quiet = false;
        }
        explorer.style.setProperty('--rx-step', (index + 1) / buttons.length);
        if (!old) return;
        if (!moving() || force) { old.remove(); return; }
        const down = index > from ? 1 : -1, blur = phone.matches ? '' : 'blur(8px)';
        const leave = old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(${-26 * down}px) scale(.97)`, filter: blur || 'none' }], { duration: 380, easing: EASE, fill: 'forwards' });
        leave.onfinish = () => old.remove();
        while (live.children.length > 2) live.firstElementChild.remove();
        card.animate([{ opacity: 0, transform: `perspective(1200px) translateY(${44 * down}px) rotateX(${-6 * down}deg) scale(.97)`, filter: blur || 'none' }, { opacity: 1, transform: 'perspective(1200px)', filter: 'none' }], { duration: 760, easing: EASE });
      }
      let free = true, top = 0, room = 1;
      function measure() {
        free = true;
        pin.classList.remove('pinned');
        pin.style.height = '';
        const head = one('.site-header').offsetHeight;
        const height = explorer.offsetHeight, gap = innerHeight - head - height;
        if (moving() && gap >= 8) {
          free = false;
          room = innerHeight * (phone.matches ? .42 : .5) * buttons.length;
          pin.style.height = height + room + 'px';
          pin.classList.add('pinned');
          explorer.style.top = head + Math.max(4, gap / 2) + 'px';
        } else explorer.style.top = '';
        top = pin.getBoundingClientRect().top + scrollY - (free ? 0 : parseFloat(explorer.style.top));
        follow();
      }
      function follow() {
        if (free) return;
        const at = (scrollY - top) / room;
        explorer.style.setProperty('--rx-progress', clamp(at).toFixed(4));
        if (at < -.6 || at > 1.6) return;
        const index = Math.min(buttons.length - 1, Math.floor(clamp(at, 0, .9999) * buttons.length));
        if (aim >= 0) { if (index === aim) aim = -1; else return; }
        view(index);
      }
      buttons.forEach((button, i) => button.addEventListener('click', () => {
        if (quiet) return;
        view(i);
        if (free) return;
        aim = i;
        clearTimeout(aimTimer);
        aimTimer = setTimeout(() => { aim = -1; }, 1100);
        scrollTo({ top: top + room * (i + .5) / buttons.length, behavior: moving() ? 'smooth' : 'auto' });
      }));
      view(0);
      marketListeners.push(() => view(current, true));
      addEventListener('scroll', follow, { passive: true });
      let width = innerWidth, height = innerHeight;
      addEventListener('resize', () => {
        // A phone toolbar sliding away is not a new layout.
        if (innerWidth === width && Math.abs(innerHeight - height) < 120) return;
        width = innerWidth; height = innerHeight; measure();
      });
      const shift = () => { top = pin.getBoundingClientRect().top + scrollY - (free ? 0 : parseFloat(explorer.style.top)); };
      new ResizeObserver(shift).observe(one('main'));
      document.fonts.ready.then(measure);
      measure();
      return measure;
    }

    /* ---------- prices: month or year, and the plan for a number of vehicles ---------- */
    function buildPrices() {
      const offer = one('#offer');
      if (!offer) return;
      const data = JSON.parse(one('#fleet-price-data').textContent);
      const plans = all('.plan', offer);
      for (const plan of plans) one('.plan-amount', plan).dataset.or = one('.plan-year span', plan).textContent;
      const toggle = document.createElement('div');
      toggle.className = 'rx-period';
      toggle.setAttribute('role', 'group');
      toggle.setAttribute('aria-label', words.period);
      toggle.innerHTML = '<i aria-hidden="true"></i><button type="button" aria-pressed="true">' + esc(words.monthly) + '</button><button type="button" aria-pressed="false">' + esc(words.yearly) + '</button>';
      one('#price-tax').before(toggle);
      const rolling = new WeakMap();
      function roll(node) {
        rolling.get(node)?.();
        const text = node.textContent, start = performance.now();
        let frame = 0;
        const end = () => { cancelAnimationFrame(frame); node.textContent = text; rolling.delete(node); };
        rolling.set(node, end);
        const spots = [...text].map((c, i) => /\d/.test(c) ? 200 + i * 70 : 0);
        const step = now => {
          const gone = now - start;
          if (gone > 200 + text.length * 70) return end();
          node.textContent = [...text].map((c, i) => gone < spots[i] ? String((Number(c) + Math.ceil((spots[i] - gone) / 42)) % 10) : c).join('');
          frame = requestAnimationFrame(step);
        };
        step(start);
      }
      let yearly = false;
      const switches = all('button', toggle);
      function setPeriod(next) {
        if (next === yearly) return;
        const nodes = plans.flatMap(plan => [one('.plan-amount', plan), one('.plan-year', plan)]);
        const visible = nodes.filter(n => { const r = n.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
        const before = visible.map(n => n.getBoundingClientRect().top);
        yearly = next;
        offer.classList.toggle('rx-year', yearly);
        switches.forEach((b, i) => b.setAttribute('aria-pressed', String((i === 1) === yearly)));
        toggle.classList.toggle('on', yearly);
        recommend();
        if (!moving()) return;
        visible.forEach((n, i) => {
          const dy = before[i] - n.getBoundingClientRect().top;
          n.animate([{ transform: `translateY(${dy}px)`, opacity: .35 }, { transform: 'none', opacity: 1 }], { duration: 620, easing: EASE });
        });
        for (const plan of plans) {
          const big = one(yearly ? '.plan-year [data-price]' : '.plan-amount [data-price]', plan);
          if (visible.includes(big.parentElement)) roll(big);
        }
      }
      switches.forEach((b, i) => b.addEventListener('click', () => setPeriod(i === 1)));

      const fleet = one('.plan-group', offer);
      const box = document.createElement('div');
      box.className = 'rx-fleet';
      box.innerHTML = '<label for="rx-count"></label><output for="rx-count"><b></b><span></span></output><input type="range" id="rx-count" min="1" max="100" step="1"><div class="rx-limits" aria-hidden="true"><span style="--p:5">Starter</span><span style="--p:25">Pro</span><span style="--p:100">Business</span></div>';
      one('.plan-grid', fleet).before(box);
      const range = one('input', box), label = one('label', box), name = one('output b', box), price = one('output span', box);
      const own = one('#calc-vehicles');
      range.value = clamp(Math.round(Number(own?.value) || 10), 1, 100);
      const keys = Object.keys(data.plans), cards = Object.fromEntries(keys.map(k => [k, one('[data-price="' + k + ':month"]', fleet).closest('.plan')]));
      const currency = () => market || data.currency_by_language[lang] || 'gbp';
      let picked = '';
      function recommend() {
        const n = Number(range.value), code = currency();
        // The same rule as the savings calculator: the cheapest plan that fits.
        let best = null;
        for (const key of keys) {
          const plan = data.plans[key];
          if (n > plan.max_vehicles) continue;
          const cost = plan.month[code] + (plan.extra_vehicle ? plan.extra_vehicle[code] * Math.max(0, n - plan.included_vehicles) : 0);
          if (!best || cost < best.cost) best = { key, cost };
        }
        const locale = lang === 'en' ? (code === 'usd' ? 'en-US' : 'en-GB') : lang;
        const money = new Intl.NumberFormat(locale, { style: 'currency', currency: code.toUpperCase(), minimumFractionDigits: 0, maximumFractionDigits: 2 });
        const text = say('forFleet', { n });
        label.textContent = text;
        range.setAttribute('aria-valuetext', n + '');
        name.textContent = one('h4', cards[best.key]).textContent;
        // A yearly plan costs ten monthly payments, extra vehicles included.
        price.textContent = money.format(best.cost * (yearly ? 10 : 1) / 100) + ' ' + (yearly ? words.perYear : words.month);
        range.style.setProperty('--fill', (n - 1) / 99);
        if (picked !== best.key) {
          for (const key of keys) cards[key].classList.toggle('rx-picked', key === best.key);
          if (picked && moving()) name.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: EASE });
          picked = best.key;
        }
      }
      let echo = false;
      range.addEventListener('input', () => {
        recommend();
        if (!own) return;
        echo = true;
        own.value = range.value;
        own.dispatchEvent(new Event('input', { bubbles: true }));
        echo = false;
      });
      own?.addEventListener('input', () => {
        const n = Math.round(Number(own.value));
        if (echo || !(n >= 1 && n <= 100)) return;
        range.value = n;
        recommend();
      });
      marketListeners.push(recommend);
      recommend();
    }

    /* ---------- scroll reveals: a shared rhythm, a different move for every section ---------- */
    const base = (x, y, rx = 0, ry = 0, scale = .96) => `perspective(1100px) translate3d(${x}px,${y}px,0) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`;
    const MOVES = [
      // selector, start, blur, duration, stagger
      ['.section-head > *, .product-demo-heading > *', () => base(0, 50, 0, 0, .98), 12, 900, 80],
      ['.module-grid > .module', i => base(0, 50, 5, (1 - i) * 5), 10, 1000, 90],
      ['.fx-product-links > a', i => base(i ? 34 : -34, 12, 0, 0, .98), 6, 800, 70],
      ['.showcase .browser', () => base(-60, 50, 5, 9), 12, 1100, 0],
      ['.showcase .phone', () => base(60, 70, 5, -14, .92), 12, 1100, 100],
      ['.stats > *', () => base(0, 22, 0, 0, .98), 4, 700, 70],
      ['.product-demo-personal figure, .product-demo-split > *', i => base(i % 2 ? 54 : -54, 34, 3, i % 2 ? -8 : 8), 12, 1050, 100],
      ['.product-demo-cta, .garage-process-cta', () => base(0, 24, 0, 0, .98), 6, 700, 0],
      ['.role-grid > .role', i => base(0, 50 + i % 2 * 26, 5), 12, 1000, 90],
      ['.timeline > li', i => base(-26, 30, 0, 12, .97), 8, 850, 100],
      ['#features .feature', i => base((i % 3 - 1) * 26, 50, 6, (1 - i % 3) * 6, .94), 12, 1000, 80],
      ['#garage-features .feature', i => base(0, 58, -7, 0, .96), 12, 950, 90],
      ['.product-demo-steps > li', i => base(40, 20, 0, -12, .97), 10, 900, 100],
      ['.film-box', () => base(0, 60, 9, 0, .92), 12, 1100, 0],
      ['.calc-inputs', () => base(-46, 30, 0, 8), 12, 1000, 0],
      ['.calc-output', () => base(46, 30, 0, -8), 12, 1000, 100],
      ['.plan-group-head, .plan-group-lead, .rx-fleet', () => base(0, 30, 0, 0, .98), 8, 800, 60],
      ['.plan-grid > .plan', i => base(0, 64, 8, 0, .95), 12, 1050, 90],
      ['.rules', () => base(0, 40, 4), 10, 900, 0],
      ['.faq-grid > .faq', () => base(-36, 16, 0, 0, .98), 8, 800, 80],
      ['.end-cta .cta-inner > *', () => base(0, 50, 10, 0, .9), 12, 1100, 100],
    ];
    const waiting = new Map();
    const lite = () => phone.matches || root.classList.contains('rx-lite');
    const prepare = new IntersectionObserver(entries => {
      for (const { target, isIntersecting, boundingClientRect: box } of entries) {
        if (!isIntersecting) continue;
        prepare.unobserve(target);
        // Nothing already on screen is hidden and shown again.
        if (!moving() || box.top < innerHeight * .96 || target.matches(':focus-within')) continue;
        const { from, blur, ms } = target.rxMove;
        const frames = [{ opacity: 0, transform: from }, { opacity: 1, transform: base(0, 0, 0, 0, 1) }];
        if (!lite()) { frames[0].filter = `blur(${blur}px)`; frames[1].filter = 'blur(0px)'; }
        const anim = target.animate(frames, { duration: lite() ? ms * .85 : ms, easing: EASE, fill: 'backwards' });
        anim.pause();
        waiting.set(target, anim);
        anim.onfinish = anim.oncancel = () => waiting.delete(target);
        enter.observe(target);
      }
    }, { rootMargin: '0px 0px 260px' });
    const start = (target, delay = 0) => {
      const anim = waiting.get(target);
      enter.unobserve(target);
      if (!anim || anim.playState !== 'paused') return;
      if (delay) anim.effect.updateTiming({ delay });
      anim.play();
      target.dispatchEvent(new CustomEvent('rx:enter'));
    };
    const enter = new IntersectionObserver(entries => {
      const order = new Map();
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        const n = order.get(target.parentElement) || 0;
        order.set(target.parentElement, n + 1);
        start(target, Math.min(n, 5) * target.rxMove.stagger);
      }
    }, { rootMargin: '0px 0px -7%' });
    for (const [selector, from, blur, ms, stagger] of MOVES) {
      const places = new Map();
      for (const node of all(selector)) {
        const i = places.get(node.parentElement) || 0;
        places.set(node.parentElement, i + 1);
        node.rxMove = { from: from(i), blur, ms, stagger };
      }
    }
    const moves = all('*').filter(node => node.rxMove);
    const release = () => { for (const [node, anim] of [...waiting]) { enter.unobserve(node); anim.cancel(); } };
    // The last lines of the page may never reach the trigger line.
    addEventListener('scroll', () => {
      if (waiting.size && innerHeight + scrollY > root.scrollHeight - 60) for (const node of [...waiting.keys()]) start(node);
    }, { passive: true });
    document.addEventListener('focusin', event => { for (const [node, anim] of [...waiting]) if (node.contains(event.target)) anim.cancel(); });
    addEventListener('beforeprint', release);
    one('.timeline')?.firstElementChild.addEventListener('rx:enter', () => {
      const line = one('.timeline');
      line.classList.add('rx-draw');
      setTimeout(() => line.classList.remove('rx-draw'), 1400);
    });

    /* ---------- soft reflection that follows the pointer over glass ---------- */
    addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !moving()) return;
      const card = event.target.closest?.('.module, .role, .feature, .plan, .film-box, .calc-inputs, .calc-output, .faq, .rx-fleet');
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--gx', event.clientX - box.left + 'px');
      card.style.setProperty('--gy', event.clientY - box.top + 'px');
    }, { passive: true });

    /* ---------- start ---------- */
    const remeasure = buildStage();
    buildPrices();
    for (const node of all('.rx-fleet')) { node.rxMove = { from: base(0, 30, 0, 0, .98), blur: 8, ms: 800, stagger: 60 }; moves.push(node); }
    let was = moving();
    const sync = () => {
      const now = moving();
      root.classList.toggle('rx-on', now);
      if (now === was) return;
      was = now;
      if (now) moves.forEach(node => prepare.observe(node)); else release();
      play();
      remeasure?.();
    };
    root.classList.toggle('rx-on', was);
    new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    reduced.addEventListener('change', sync);
    if (was) {
      opening();
      if (deck && scrollY < 40) one('.rx-plane', deck).animate([{ opacity: 0, transform: 'translateY(50px) rotateX(18deg) rotateY(-30deg) scale(.9)' }, { opacity: 1 }], { duration: 1100, delay: 180, easing: EASE, fill: 'backwards' });
      requestAnimationFrame(() => moves.forEach(node => prepare.observe(node)));
    }
  });
})();
