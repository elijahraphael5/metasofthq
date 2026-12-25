/* Landing picture: a line-drawn machine. A cube of 27 modules keeps rearranging itself inside three turning rings.
   Reduced motion: one still frame. */
/* Starts the drawing on a canvas. Returns a function that stops it. */
export function mountHero(el) {
const g = el.getContext('2d'), stop = new AbortController(), { signal } = stop;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let PAPER, INK, BLUE;
const colours = () => { const css = getComputedStyle(document.documentElement); PAPER = css.getPropertyValue('--mist'); INK = css.getPropertyValue('--pen'); BLUE = css.getPropertyValue('--pen-blue'); };
colours();
addEventListener('themechange', () => { colours(); frame(now()); }, { signal });
const HOT = ['#ff7a52', '#ff5b2e', '#d8431a'];
const { sin, cos, PI, min, max, exp, round, abs } = Math, TAU = PI * 2;
const ease = x => x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2;
const clamp = (x, a = 0, b = 1) => min(max(x, a), b);
const spin = (p, axis, a) => { const [i, j] = [[1, 2], [2, 0], [0, 1]][axis], c = cos(a), s = sin(a), q = [...p]; q[i] = p[i] * c - p[j] * s; q[j] = p[i] * s + p[j] * c; return q; };
const mix = (o, u, a, v, b) => [o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b, o[2] + u[2] * a + v[2] * b];

/* Modules: a place in the cube, three direction vectors, and a drawing on each side */
const cubes = [];
for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) if (x || y || z)
  cubes.push({ at: [x, y, z], axes: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], n: cubes.length });
const TURN = 1.05, REST = .55;
let move = { axis: 1, side: 1, dir: 1 }, began = 2.2, count = 0;
const settle = () => {
  for (const c of cubes) if (c.at[move.axis] === move.side) {
    c.at = spin(c.at, move.axis, move.dir * PI / 2).map(round);
    c.axes = c.axes.map(a => spin(a, move.axis, move.dir * PI / 2).map(round));
  }
  const last = move.axis;
  count++;
  move = { axis: (last + 1 + (count * 7 % 5 > 2 ? 1 : 0)) % 3, side: [1, -1, 0, 1, -1][count % 5], dir: count % 3 ? 1 : -1 };
};

/* Rings: radius, width, tilt, speed, and which blocks are filled in */
const SEG = 120;
const RINGS = [
  { r: 3.02, w: .3, tilt: [1.32, .25], speed: .34, tail: 26, blocks: k => k % 30 < 4 },
  { r: 3.62, w: .2, tilt: [.5, 1.05], speed: -.25, tail: 34, blocks: k => k % 40 < 2 },
  { r: 4.14, w: .36, tilt: [1.62, -.42], speed: .16, tail: 40, blocks: k => k % 24 < 3 },
];

const aim = { x: 0, y: 0 }, look = { x: 0, y: 0 };
let near = 0, nearTo = 0, boost = 0, phase = 0, before = 0, lean = 0;
const mouse = { x: -1e4, y: -1e4 }, waves = [];
if (!still) {
  const hero = el.closest('section'), place = e => { const b = el.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; };
  hero.addEventListener('pointermove', e => { place(e); aim.x = e.clientX / innerWidth - .5; aim.y = e.clientY / innerHeight - .5; nearTo = e.target === el ? 1 : 0; }, { signal });
  for (const n of ['pointerleave', 'pointercancel']) hero.addEventListener(n, () => { nearTo = 0; mouse.x = mouse.y = -1e4; }, { signal });
  // a click or tap spins the rings up and sends a wave through the modules
  el.addEventListener('click', e => { place(e); boost = 1; waves.push({ x: mouse.x, y: mouse.y, t: now() }); if (waves.length > 4) waves.shift(); }, { signal });
  addEventListener('scroll', () => lean = scrollY / innerHeight, { passive: true, signal });
}

function frame(t) {
  const W = el.clientWidth, H = el.clientHeight, dpr = min(devicePixelRatio || 1, 2);
  if (!W || !H) return;
  if (el.width !== round(W * dpr) || el.height !== round(H * dpr)) { el.width = round(W * dpr); el.height = round(H * dpr); }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = 'round';
  look.x += (aim.x - look.x) * .06; look.y += (aim.y - look.y) * .06; near += (nearTo - near) * .07;
  const step = clamp(t - before, 0, .1); before = t; boost *= .975; phase += step * (1 + near * .8 + boost * 9);

  const u = min(W, H * .98) / 10.1, cx = W / 2, cy = H / 2 - u * .1, yaw = .62 + t * .11 + look.x * 1.3 + lean * 1.1, pitch = .5 + look.y * .7;
  const line = clamp(u * .015, .75, 1.3), cyw = cos(yaw), syw = sin(yaw), cp = cos(pitch), sp = sin(pitch);
  // to screen: x, y and depth (larger is nearer), with a little perspective
  const P = ([x, y, z]) => {
    const a = x * cyw + z * syw, b = -x * syw + z * cyw, yy = y * cp - b * sp, d = y * sp + b * cp, k = 26 / (26 - d);
    return [cx + a * k * u, cy - yy * k * u, d];
  };
  const path = pts => { g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); };
  const parts = [], arrive = still ? 1 : t;

  /* Floor: a measured circle the machine hovers over */
  const FY = -4.05, grow = ease(clamp(arrive / 1.6));
  g.strokeStyle = INK;
  for (const [r, a, w] of [[1.5, .35, .7], [2.9, .35, .7], [3.05, .35, .7]]) {
    g.globalAlpha = a; g.lineWidth = w; g.beginPath();
    for (let i = 0; i <= 90 * grow; i++) { const k = i / 90 * TAU; g.lineTo(...P([cos(k) * r, FY, sin(k) * r]).slice(0, 2)); }
    g.stroke();
  }
  g.beginPath();
  for (let i = 0; i < 72 * grow; i++) { const k = i / 72 * TAU + t * .05, a = i % 6 ? 3.05 : 2.75; g.moveTo(...P([cos(k) * a, FY, sin(k) * a]).slice(0, 2)); g.lineTo(...P([cos(k) * 3.22, FY, sin(k) * 3.22]).slice(0, 2)); }
  g.stroke();
  // a wave spreading over the floor
  const wave = (t * .32) % 1; g.globalAlpha = (1 - wave) * .7 * grow; g.strokeStyle = BLUE; g.lineWidth = line; g.beginPath();
  for (let i = 0; i <= 90; i++) { const k = i / 90 * TAU, r = .2 + wave * 2.7; g.lineTo(...P([cos(k) * r, FY, sin(k) * r]).slice(0, 2)); }
  g.stroke(); g.globalAlpha = 1;

  /* Modules */
  let turned = 0;
  if (!still) {
    while (t > began + TURN + REST) { settle(); began += TURN + REST; }
    turned = ease(clamp((t - began) / TURN)) * PI / 2 * move.dir;
  } else turned = .5;
  const breath = 1.03 + .035 * sin(t * 1.1) + near * .1 + boost * .25;
  for (const c of cubes) {
    const inTurn = c.at[move.axis] === move.side, late = clamp((arrive - .15 - (c.n % 9) * .07) / 1.5), out = still ? 0 : (1 - (1 - (1 - late) ** 4)) * 3.2;
    const turn = v => inTurn ? spin(v, move.axis, turned) : v;
    const rest = turn(c.at.map(v => v * (breath + out))), [sx, sy] = P(rest), far = Math.hypot(sx - mouse.x, sy - mouse.y) / u;
    // modules near the pointer move out of the cube; a wave pushes each one as it passes
    let push = near * .42 * exp(-(far ** 2) / 1.6);
    for (const w of waves) { const age = t - w.t; if (age < 1.6) push += .5 * exp(-((Math.hypot(sx - w.x, sy - w.y) / u - age * 5) ** 2) / .8) * (1 - age / 1.6); }
    c.push = (c.push || 0) + (push - (c.push || 0)) * .2;
    const mid = rest.map(v => v * (1 + c.push)), lit = clamp(c.push * 2.6), ax = c.axes.map(turn), h = .46;
    for (let f = 0; f < 6; f++) {
      const s = f % 2 ? -1 : 1, i = f >> 1, n = ax[i].map(v => v * s), a = ax[(i + 1) % 3], b = ax[(i + 2) % 3];
      const o = mix(mid, n, h, n, 0), corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => P(mix(o, a, p * h, b, q * h)));
      const area = (corners[1][0] - corners[0][0]) * (corners[2][1] - corners[0][1]) - (corners[1][1] - corners[0][1]) * (corners[2][0] - corners[0][0]);
      const nz = n[1] * sp + (-n[0] * syw + n[2] * cyw) * cp;
      if (nz < .02 || !area) continue;
      parts.push([corners.reduce((m, p) => m + p[2], 0) / 4, () => {
        const hot = c.n === 25, kind = (c.n * 5 + f * 3) % 8;
        path(corners); g.closePath();
        g.fillStyle = hot ? HOT[n[1] > .6 ? 0 : nz > .5 ? 1 : 2] : PAPER; g.fill();
        g.globalAlpha = clamp(late * 2); g.strokeStyle = INK; g.lineWidth = line; g.stroke();
        if (lit > .04) { g.globalAlpha = lit; g.strokeStyle = BLUE; g.lineWidth = line * 1.5; g.stroke(); g.strokeStyle = INK; g.globalAlpha = 1; }
        if (hot) { g.globalAlpha = 1; return; }
        const at = (p, q) => P(mix(o, a, p * h, b, q * h));
        g.lineWidth = line * .6; g.beginPath();
        const poly = (pts, shut) => { pts.forEach((p, k) => { const s = at(...p); g[k ? 'lineTo' : 'moveTo'](s[0], s[1]); }); if (shut) g.closePath(); };
        const ringAt = r => poly(Array.from({ length: 25 }, (_, k) => [cos(k / 24 * TAU) * r, sin(k / 24 * TAU) * r]));
        if (kind === 0) { ringAt(.55); ringAt(.3); }
        else if (kind === 1) for (const q of [-.5, -.17, .17, .5]) poly([[-.62, q], [.62, q]]);
        else if (kind === 2) poly([[-.62, -.62], [.62, -.62], [.62, .62], [-.62, .62]], true);
        else if (kind === 3) { poly([[-1, .3], [-.3, .3], [.3, -.3], [1, -.3]]); }
        else if (kind === 4) for (const p of [-.4, .4]) for (const q of [-.4, .4]) poly([[p - .14, q - .14], [p + .14, q - .14], [p + .14, q + .14], [p - .14, q + .14]], true);
        g.stroke();
        // now and then a module signals
        if (kind === 2) { const on = sin(t * 2.1 + c.n * 1.9 + f); if (on > .35) { g.beginPath(); poly([[-.34, -.34], [.34, -.34], [.34, .34], [-.34, .34]], true); g.fillStyle = BLUE; g.globalAlpha = clamp((on - .35) * 3); g.fill(); } }
        g.globalAlpha = 1;
      }]);
    }
  }

  /* Rings, cut into short pieces so they pass in front of and behind the cube */
  RINGS.forEach((R, ri) => {
    const ta = R.tilt[0] + look.y * (.9 - ri * .25), tb = R.tilt[1] + look.x * (1.1 - ri * .3), wob = .12 * sin(t * .4 + ri * 2), shown = still ? SEG : SEG * ease(clamp((arrive - .3 - ri * .25) / 1.7));
    const place = (r, k) => spin(spin([cos(k) * r, 0, sin(k) * r], 0, ta + wob), 2, tb + wob * .7);
    const spun = still ? t : phase, head = ((spun * (.16 + ri * .035) * (R.speed > 0 ? 1 : -1)) % 1 + 1) % 1 * SEG;
    for (let k = 0; k < shown; k++) {
      const a0 = k / SEG * TAU + spun * R.speed, a1 = (k + 1) / SEG * TAU + spun * R.speed;
      const q = [place(R.r, a0), place(R.r + R.w, a0), place(R.r + R.w, a1), place(R.r, a1)].map(P);
      parts.push([(q[0][2] + q[2][2]) / 2, () => {
        g.fillStyle = R.blocks(k) ? BLUE : PAPER; path(q); g.closePath(); g.fill();
        if (R.blocks(k)) { g.strokeStyle = BLUE; g.lineWidth = .6; g.stroke(); }
        g.strokeStyle = INK; g.lineWidth = line * .85;
        g.beginPath(); g.moveTo(q[0][0], q[0][1]); g.lineTo(q[3][0], q[3][1]); g.moveTo(q[1][0], q[1][1]); g.lineTo(q[2][0], q[2][1]); g.stroke();
        const long = k % 10 === 0 ? 1 : k % 5 === 0 ? .55 : .28;
        g.lineWidth = line * .55; g.beginPath(); g.moveTo(q[1][0], q[1][1]); g.lineTo(q[1][0] + (q[0][0] - q[1][0]) * long, q[1][1] + (q[0][1] - q[1][1]) * long); g.stroke();
        // light running round the ring
        const behind = R.speed > 0 ? (head - k + SEG) % SEG : (k - head + SEG) % SEG;
        if (behind < R.tail) { g.globalAlpha = (1 - behind / R.tail) ** 1.4; g.strokeStyle = HOT[1]; g.lineWidth = line * 2.2; g.beginPath(); g.moveTo(q[1][0], q[1][1]); g.lineTo(q[2][0], q[2][1]); g.stroke(); g.globalAlpha = 1; }
      }]);
    }
  });
  parts.sort((a, b) => a[0] - b[0]).forEach(p => p[1]());
}

const start = performance.now(), now = () => still ? 6 : (performance.now() - start) / 1000;
let on = true, tick = 0;
const seen = new IntersectionObserver(([e]) => on = e.isIntersecting), sized = new ResizeObserver(() => frame(now()));
seen.observe(el); sized.observe(el);
if (!still) tick = requestAnimationFrame(function loop() { if (on) frame(now()); tick = requestAnimationFrame(loop); });
return () => { stop.abort(); seen.disconnect(); sized.disconnect(); cancelAnimationFrame(tick); };
}
