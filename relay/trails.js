/* Flotaryx – Relay Motion: the light trails behind the whole page.
   One canvas, plain WebGL 2, no library. Every fibre is a ribbon placed in the
   vertex shader along one path that runs the full length of the page, so the
   same light continues from section to section. Nothing here reads or blocks
   scrolling; it only looks at the current scroll position. */
(() => {
  'use strict';
  const world = document.querySelector('.fx-world');
  if (!world) return;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = matchMedia('(pointer: coarse)');

  // fibres, points along each fibre, particles, highest pixel ratio
  const TIERS = [
    null,
    { fibres: 70, steps: 56, dust: 40, ratio: 1 },
    { fibres: 130, steps: 76, dust: 80, ratio: 1.25 },
    { fibres: 240, steps: 112, dust: 150, ratio: 1.5 },
  ];

  const canvas = document.createElement('canvas');
  canvas.className = 'rx-trails';
  canvas.setAttribute('aria-hidden', 'true');
  let gl;
  const query = new URLSearchParams(location.search).get('rx');
  const forced = /^[0-3]$/.test(query || '') ? Number(query) : null;
  const stats = window.flotaryxRelay = { tier: 0, frames: 0, ms: 0, reason: '' };
  const fallback = reason => {
    stats.tier = 0;
    stats.reason = reason;
    root.classList.remove('rx-live');
    root.classList.add('rx-still', 'rx-lite');
    canvas.remove();
  };

  if (navigator.connection?.saveData) return fallback('data saver');
  if ((navigator.deviceMemory || 8) <= 2) return fallback('low memory');
  try {
    gl = canvas.getContext('webgl2', {
      // Opaque canvases lose the strip beside the sticky header in Chromium; every pixel is solid anyway.
      alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power',
      // Without a graphics chip the processor would draw every frame: use the still background.
      failIfMajorPerformanceCaveat: !forced,
    });
  } catch {}
  if (!gl) return fallback('no WebGL 2');

  const SHARED = `#version 300 es
  precision highp float;
  uniform vec2 uView;      // aspect, pixel height
  uniform float uScroll;   // in screen heights
  uniform float uTime;
  uniform float uFlow;     // distance travelled by the light
  uniform float uSpeed;    // -1..1, direction and speed of scrolling
  uniform vec3 uPointer;   // x, y in screen heights, strength
  uniform float uCalm;     // 0 in the opening screen, 1 behind text
  // The path of the light: x across the screen, z towards the viewer.
  vec2 centre(float s, float other) {
    float w = max(uView.x, .78) * .5;
    float p = s * 1.95 + .62 + other * 2.6;
    return vec2(w * (.64 * sin(p) + .20 * sin(s * .61 + 1.1 + other)), .6 * sin(s * 1.13 + 1.2 + other * 1.7));
  }
  float spread(float s) {
    float k = .5 + .5 * sin(s * 1.37 - 1.1);
    return mix(.05, .30, k * k) * (uView.x < .8 ? .8 : 1.);
  }`;

  const TRAIL_VS = SHARED + `
  layout(location=0) in vec2 aCorner;  // 0..1 along, -1..1 across
  layout(location=1) in vec4 aSeed;
  out vec2 vUv; out vec4 vTone; out float vPulse; out float vSoft;
  vec3 place(float s) {
    float other = step(.76, aSeed.w);
    vec2 c = centre(s, other);
    float open = spread(s) * (other > .5 ? .7 : 1.);
    float turn = aSeed.x * 6.2832 + s * (1.1 + .8 * aSeed.y) + sin(uTime * .11 + aSeed.x * 9.) * .22;
    float r = sqrt(aSeed.z) * open;
    float stray = sin(s * (1.7 + aSeed.y * 2.1) + aSeed.x * 40. + uTime * .09) * open * .55;
    return vec3(c.x + cos(turn) * r * 1.45 + stray,
                s + sin(turn * .7 + aSeed.y * 6.) * r * .55 + .13 * sin(s * 1.95 + .62),
                clamp(c.y + sin(turn) * r * 2.3, -1.1, 1.1));
  }
  vec2 project(vec3 p) {
    // y grows down the page; nearer fibres pass faster than distant ones
    return vec2(p.x, uScroll + .5 - p.y) / (1. - p.z * .46);
  }
  void main() {
    float near = .5 + .5 * aSeed.y;
    float span = 3.1;
    float s = uScroll - 1.05 + aCorner.x * span;
    vec3 p = place(s);
    vec2 a = project(p), b = project(place(s + .02));
    vec2 along = normalize(b - a + 1e-5);
    vec2 side = vec2(-along.y, along.x);
    // gentle push and glow around the pointer
    vec2 d = a - uPointer.xy;
    float close = exp(-dot(d, d) * 9.) * uPointer.z;
    a += normalize(d + 1e-4) * close * .035;
    // depth of field: out of focus means wider and fainter, never brighter
    float focus = .28 + .3 * sin(uScroll * .6 + uTime * .07);
    float soft = abs(p.z - focus);
    bool haze = mod(aSeed.w * 977., 13.) < 1.;
    float pixel = 1. / uView.y;
    float core = pixel * (1.1 + 1.25 * near) / (1. - p.z * .46);
    float wide = haze ? pixel * 46. : core * 3.1 + pixel * soft * soft * 20.;
    a += side * aCorner.y * wide;
    vSoft = haze ? 0. : clamp(core * 3.1 / wide, 0., 1.);
    float ends = smoothstep(0., .12, aCorner.x) * smoothstep(1., .86, aCorner.x);
    float energy = (haze ? .045 : .30 * mix(.16, 1., vSoft)) * ends * (.5 + .9 * near);
    vTone = vec4(mix(
      mix(vec3(.16, .78, .52), vec3(.55, .96, .76), aSeed.z),
      mix(vec3(1., .60, .12), vec3(1., .80, .42), aSeed.z),
      step(.44, fract(aSeed.w * 7.31))), energy * (1. + close * 1.6));
    vUv = vec2(s, aCorner.y);
    // travelling light; the tail stretches with the scroll
    vPulse = s * (.42 + .2 * aSeed.y) - uFlow * (.55 + .9 * aSeed.z) + aSeed.x * 7.;
    gl_Position = vec4(a.x * 2. / uView.x, a.y * 2., 0., 1.);
  }`;
  const TRAIL_FS = SHARED + `
  in vec2 vUv; in vec4 vTone; in float vPulse; in float vSoft;
  out vec4 colour;
  void main() {
    float v = vUv.y * vUv.y;
    float halo = exp(-v * 4.2) - .015;
    float core = exp(-v * 34.) * vSoft;
    float k = fract(vPulse);
    float tail = pow(k, mix(15., 5., min(1., abs(uSpeed)))) * smoothstep(1., .972, k);
    float glow = .26 + tail * (1.9 + abs(uSpeed) * .8);
    vec3 light = vTone.rgb * (halo * .34 + core) + vec3(1., .95, .84) * core * tail * .8;
    float calm = uView.x < .8 ? mix(.56, .26, uCalm) : mix(1., .44, uCalm); // text lies over the light on a phone
    colour = vec4(max(light, 0.) * vTone.a * glow * calm * 1.9, 0.);
  }`;

  const DUST_VS = SHARED + `
  layout(location=0) in vec4 aSeed;
  out vec4 vTone;
  void main() {
    float z = aSeed.z * 1.9 - .9;
    float deep = 1. / (1. - z * .46);
    float y = fract(aSeed.y + uScroll * .5 * deep * .9 + uTime * (.004 + .006 * aSeed.w)) * 1.3 - .65;
    float x = (aSeed.x - .5) * uView.x * 1.15 + sin(uTime * .13 + aSeed.w * 40.) * .03;
    float s = uScroll + .5 - y;
    float lit = exp(-pow((x - centre(s, 0.).x) * 3.2, 2.));
    float soft = abs(z - .3);
    float size = (1.6 + 2.6 * aSeed.w) * deep + soft * soft * 16.;
    gl_Position = vec4(x * 2. / uView.x, y * 2., 0., 1.);
    gl_PointSize = size * uView.y / 900. * 1.6;
    float twinkle = .6 + .4 * sin(uTime * (.5 + aSeed.w) + aSeed.x * 50.);
    vTone = vec4(mix(vec3(.55, .95, .76), vec3(1., .78, .4), step(.5, aSeed.w)),
      (.10 + .5 * lit) * twinkle * min(1., 9. / (size * size)) * mix(1., .6, uCalm));
  }`;
  const DUST_FS = `#version 300 es
  precision mediump float;
  in vec4 vTone; out vec4 colour;
  void main() {
    vec2 d = gl_PointCoord * 2. - 1.;
    colour = vec4(vTone.rgb * vTone.a * smoothstep(1., 0., dot(d, d)), 0.);
  }`;

  const AIR_VS = `#version 300 es
  layout(location=0) in vec2 aCorner; out vec2 vAt;
  void main() { vAt = aCorner; gl_Position = vec4(aCorner, 0., 1.); }`;
  const AIR_FS = SHARED + `
  in vec2 vAt; out vec4 colour;
  float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec2 p = vec2(vAt.x * uView.x * .5, vAt.y * .5);
    vec3 base = mix(vec3(.030, .100, .080), vec3(.046, .150, .118), .5 + .5 * sin(uScroll * .5 + p.x * 1.1 + p.y));
    // light standing in the air around the path, with slow drifting shafts
    float s = uScroll + .5 - p.y;
    vec2 c = centre(s, 0.);
    float wide = .24 + spread(s) * .7;
    float d = (p.x - c.x) / wide;
    float shaft = .72 + .28 * sin(p.x * 5. + p.y * 3.4 + uTime * .16) * sin(p.x * 2.3 - p.y * 4.1 - uTime * .11);
    float air = exp(-d * d * 1.5) * shaft;
    vec2 e = centre(s, 1.);
    float q = (p.x - e.x) / .3;
    base += (vec3(.075, .215, .155) * air + vec3(.12, .070, .012) * exp(-d * d * 7.)) * mix(1., .62, uCalm);
    base += vec3(.02, .085, .062) * exp(-q * q) * .9;
    vec2 m = p - uPointer.xy;
    base += vec3(.035, .070, .050) * exp(-dot(m, m) * 7.) * uPointer.z;
    base *= 1. - .34 * dot(vAt, vAt) * .5;
    colour = vec4(base + (grain(gl_FragCoord.xy) - .5) / 255. * 1.6, 1.);
  }`;

  const UNIFORMS = ['uView', 'uScroll', 'uTime', 'uFlow', 'uSpeed', 'uPointer', 'uCalm'];
  function program(vertex, fragment) {
    const made = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(made, shader);
    }
    gl.linkProgram(made);
    return made;
  }
  function finish(made) {
    if (!gl.getProgramParameter(made, gl.LINK_STATUS)) {
      const notes = gl.getAttachedShaders(made).map(s => gl.getShaderInfoLog(s)).join(' ');
      throw new Error('Relay Motion shader: ' + notes + gl.getProgramInfoLog(made));
    }
    return { made, at: Object.fromEntries(UNIFORMS.map(n => [n, gl.getUniformLocation(made, n)])) };
  }

  // Same seeds on every visit: the page always looks like the approved one.
  let seed = 20270101;
  const random = () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const seeds = new Float32Array(TIERS[3].fibres * 4).map(random);

  let air, trail, dust, vaoAir, vaoTrail, vaoDust, corners;
  function buffer(data, index, size, divisor = 0) {
    const made = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, made);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, size, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(index, divisor);
  }
  // The browser compiles in the background where it can; the page never waits for it.
  async function compile() {
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const made = [[AIR_VS, AIR_FS], [TRAIL_VS, TRAIL_FS], [DUST_VS, DUST_FS]].map(pair => program(...pair));
    for (let i = 0; parallel && i < 200 && !made.every(p => gl.getProgramParameter(p, parallel.COMPLETION_STATUS_KHR)); i++) {
      await new Promise(next => setTimeout(next, 25));
    }
    [air, trail, dust] = made.map(finish);
  }
  function build() {
    vaoAir = gl.createVertexArray();
    gl.bindVertexArray(vaoAir);
    buffer(new Float32Array([-1, -1, 3, -1, -1, 3]), 0, 2);
    vaoDust = gl.createVertexArray();
    gl.bindVertexArray(vaoDust);
    buffer(seeds, 0, 4);
    gl.disable(gl.DEPTH_TEST);
    gl.blendFunc(gl.ONE, gl.ONE);
  }

  let tier = 0, vh = 1, aspect = 1;
  function choose(next) {
    tier = stats.tier = next;
    // Blurred glass is the dearest effect on the page, so it leaves first.
    root.classList.toggle('rx-lite', tier < 3);
    const { steps } = TIERS[tier];
    corners = (steps + 1) * 2;
    const strip = new Float32Array(corners * 2);
    for (let i = 0; i <= steps; i++) strip.set([i / steps, -1, i / steps, 1], i * 4);
    vaoTrail = gl.createVertexArray();
    gl.bindVertexArray(vaoTrail);
    buffer(strip, 0, 2);
    buffer(seeds, 1, 4, 1);
    resize();
  }
  function resize() {
    // The canvas covers the large viewport, so a collapsing phone toolbar never resizes it.
    const box = canvas.getBoundingClientRect();
    const width = box.width || innerWidth, height = box.height || innerHeight;
    const ratio = Math.min(devicePixelRatio || 1, TIERS[tier].ratio);
    vh = height;
    aspect = width / height;
    const w = Math.round(width * ratio), h = Math.round(height * ratio);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }

  let frame = 0, last = 0, drawn = 0, clock = 11, flow = 3, speed = 0, lastY = scrollY, busy = 0, calm = 0;
  let px = 0, py = 0, tx = 0, ty = 0, power = 0, wanted = 0;
  const allowed = () => !reduced.matches && !document.body.classList.contains('fx-reduce');
  const covered = () => document.hidden || document.querySelector('dialog[open]');

  function paint() {
    gl.viewport(0, 0, canvas.width, canvas.height);
    const pos = scrollY / vh;
    for (const part of [air, trail, dust]) {
      gl.useProgram(part.made);
      gl.uniform2f(part.at.uView, aspect, canvas.height);
      gl.uniform1f(part.at.uScroll, allowed() ? pos : 0);
      gl.uniform1f(part.at.uTime, clock);
      gl.uniform1f(part.at.uFlow, flow);
      gl.uniform1f(part.at.uSpeed, speed);
      gl.uniform3f(part.at.uPointer, px, py, power);
      gl.uniform1f(part.at.uCalm, calm);
      if (part === air) {
        gl.disable(gl.BLEND);
        gl.bindVertexArray(vaoAir);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.enable(gl.BLEND);
      } else if (part === trail) {
        gl.bindVertexArray(vaoTrail);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, corners, TIERS[tier].fibres);
      } else {
        gl.bindVertexArray(vaoDust);
        gl.drawArrays(gl.POINTS, 0, TIERS[tier].dust);
      }
    }
    stats.frames++;
  }

  // Step down when the device cannot hold the pace; never step back up, so the picture stays steady.
  let slow = 0, counted = 0;
  function judge(gap) {
    if (gap > 1500 || forced) return;
    counted++;
    stats.ms += (gap - stats.ms) * .08;
    // Some browsers hold a page at 30 frames a second. That is their pace, not our load.
    const limit = tier > 1 ? Math.max(23, pace * 1.4) : 48;
    slow = gap > 60 ? slow + 4 : gap > limit ? slow + 1 : Math.max(0, slow - .5);
    if (counted < 5 || slow < 18) return;
    slow = counted = 0;
    if (tier > 1) choose(tier - 1);
    else { stop(); fallback('too slow'); stats.ms = 0; }
  }

  function tick(now) {
    frame = 0;
    if (!canvas.isConnected) return;
    if (covered() || !allowed()) { last = 0; return; }
    const gap = last ? now - last : 16;
    last = now;
    const dt = Math.min(gap, 60) / 1000;
    const moved = (scrollY - lastY) / vh;
    lastY = scrollY;
    const target = Math.max(-1, Math.min(1, moved / Math.max(dt, .008) * .42));
    speed += (target - speed) * Math.min(1, dt * (Math.abs(target) > Math.abs(speed) ? 9 : 2.6));
    if (moved) busy = now;
    px += (tx - px) * Math.min(1, dt * 6);
    py += (ty - py) * Math.min(1, dt * 6);
    power += (wanted - power) * Math.min(1, dt * 4);
    calm = Math.max(0, Math.min(1, scrollY / vh * 1.25 - .25));
    clock += dt;
    flow += dt * (.16 + speed * 1.7);
    // At rest the light only drifts: half the frames are enough and save battery.
    const active = now - busy < 1100 || Math.abs(speed) > .02;
    if (active || gap > 60) judge(gap);
    if (active || now - drawn > 30) { drawn = now; paint(); }
    frame = requestAnimationFrame(tick);
  }
  function stop() { cancelAnimationFrame(frame); frame = 0; last = 0; }
  function wake() {
    if (!ready || !canvas.isConnected) return;
    if (!allowed()) { stop(); calm = .7; speed = 0; power = 0; paint(); return; }
    if (!frame && !covered()) { lastY = scrollY; frame = requestAnimationFrame(tick); }
  }

  if (forced === 0) return fallback('requested');
  let ready = false, pace = 16.7;
  // How often the browser draws before the light starts.
  const measure = () => new Promise(done => {
    const gaps = [];
    let before = 0;
    const next = now => {
      if (before) gaps.push(now - before);
      before = now;
      if (gaps.length < 14) requestAnimationFrame(next);
      else done(Math.min(36, gaps.sort((a, b) => a - b)[4]));
    };
    requestAnimationFrame(next);
  });
  async function start() {
    pace = await measure();
    try { await compile(); build(); } catch (error) { console.warn(error); return fallback('shader'); }
    if (!world.isConnected) return;
    ready = true;
    world.prepend(canvas);
    choose(forced || (coarse.matches || Math.min(innerWidth, innerHeight) < 700 ? 2 : (navigator.hardwareConcurrency || 8) < 4 ? 2 : 3));
    root.classList.add('rx-live');
    if (allowed()) canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: 'ease-out' });
    wake();
  }

  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', () => { if (ready) { resize(); wake(); } });
  addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    tx = (event.clientX / innerWidth - .5) * aspect;
    ty = .5 - event.clientY / innerHeight;
    wanted = 1;
    busy = performance.now();
  }, { passive: true });
  root.addEventListener('pointerleave', () => { wanted = 0; });
  document.addEventListener('visibilitychange', wake);
  document.addEventListener('close', wake, true);
  reduced.addEventListener('change', wake);
  new MutationObserver(wake).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); stop(); root.classList.replace('rx-live', 'rx-still'); });
  canvas.addEventListener('webglcontextrestored', () => {
    compile().then(() => { build(); choose(tier); root.classList.replace('rx-still', 'rx-live'); wake(); }).catch(() => fallback('context'));
  });
  // After the first picture of the page, so the light never delays the text.
  requestAnimationFrame(() => setTimeout(start));
})();
