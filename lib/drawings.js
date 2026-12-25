/* The line drawings. Each one is a list of boxes on a small platform, drawn on a canvas. */
/* Isometric stack. Boxes sit on a 12 × 12 platform; x runs down-right, y runs down-left. */
const N = 12;
let still = false; // true when the visitor has asked for less motion
const box = (x, y, w, d, h, c, more) => ({ x, y, z: 0, w, d, h, c, ...more });
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const HOT = ['#ff7a52', '#ff5b2e', '#d8431a']; // the one solid part of each drawing: top, left, right

// Order boxes back to front so nearer ones paint last
const before = (a, b) => a.x + a.w <= b.x + .001 || a.y + a.d <= b.y + .001 || a.z + a.h <= b.z + .001;
const order = list => {
  const left = [...list], out = [];
  while (left.length) {
    let i = left.findIndex(b => !left.some(a => a !== b && before(a, b) && !before(b, a)));
    out.push(left.splice(Math.max(i, 0), 1)[0]);
  }
  return out;
};
// A thinner line: the text colour mixed towards the background
const soft = (ink, paper, k) => { const a = ink.match(/[\d.]+/g), b = paper.match(/[\d.]+/g); return `rgb(${[0, 1, 2].map(i => Math.round(b[i] * 1 + (a[i] - b[i]) * k)).join(' ')})`; };
const LAYERS = {
  saas: order([
    box(.6, .6, 10.8, 1, .3, 'grey'), ...[0, 1, 2].map(i => box(.95 + i * .6, .9, .36, .36, .1, i ? 'white' : 'hot', { z: .3 })),
    box(.6, 2.1, 2.6, 9.3, .3, 'blue'), ...[0, 1, 2, 3, 4].map(i => box(1.05, 2.7 + i * 1.05, 1.7, .4, .1, i ? 'mid' : 'white', { z: .3 })),
    ...[0, 1, 2].map(i => box(3.7 + i * 2.65, 2.1, 2.4, 2.1, .45, i === 1 ? 'sky' : 'white')),
    box(3.7, 4.7, 7.7, 6.7, .25, 'grey'),
    ...[1.1, 1.7, 1.4, 2.3, 2, 3.1].map((h, i) => box(4.3 + i * 1.15, 8.6, .78, 1.7, h, i === 5 ? 'blue' : 'mid', { z: .25, bar: i })),
  ]),
  paas: order(Array.from({ length: 16 }, (_, k) => {
    const i = k % 4, j = k >> 2;
    if (k === 3 || k === 12) return null;
    return box(.7 + i * 2.75, .7 + j * 2.75, 2.25, 2.25, [1.5, .8, 2.2, 1.1][(i * 3 + j * 2) % 4], k === 10 ? 'hot' : ['sky', 'mid', 'white', 'mid', 'sky'][(i + j * 2) % 5], { rib: 6, drop: k === 10 });
  }).filter(Boolean)),
  iaas: order([0, 1, 2].map(j => box(.8, .9 + j * 3.75, 10.4, 1.9, 2.1, 'rack', { lit: j + 1 }))),
};

/* One scene per product page */
Object.assign(LAYERS, {
  security: order([
    box(1, 1, 10, .6, 2, 'white', { rib: 8 }), box(1, 1.6, .6, 9.4, 2, 'white', { rib: 0 }),
    box(4, 4, 4, 4, 1.1, 'white', { rib: 7 }), box(4.8, 4.8, 2.4, 2.4, 1.6, 'hot', { z: 1.1 }),
    box(10.4, 1.6, .6, 9.4, 1, 'white', { rib: 8 }), box(1.6, 10.4, 3.2, .6, 1, 'white', { rib: 4 }), box(7.2, 10.4, 3.2, .6, 1, 'white', { rib: 4 }),
  ]),
  brand: order([
    ...[0, 1, 2, 3].map(i => box(.8 + i * 2.7, .8, 2.3, 2.3, .5 + i * .5, i === 3 ? 'hot' : 'white')),
    box(.8, 3.9, 6.6, 7.3, .3, 'white'), box(1.5, 4.6, 5.2, 3, .5, 'white', { z: .3 }), ...[0, 1, 2].map(i => box(1.5, 8.3 + i * .8, [5.2, 4.4, 3][i], .36, .1, 'white', { z: .3 })),
    ...[0, 1, 2].map(i => box(8.2, 3.9 + i * 2.5, 3, 2.1, [.8, 1.5, 1.1][i], 'white', { rib: i === 1 ? 6 : 0 })),
  ]),
  lazamailer: order([
    box(.6, .6, 2.6, 10.8, .3, 'blue'), box(.95, 1, 1.9, 1, .22, 'hot', { z: .3 }),
    ...[0, 1, 2, 3, 4].map(i => box(1.05, 2.9 + i * 1.05, i ? 1.3 : 1.7, .36, .1, i ? 'mid' : 'white', { z: .3 })),
    ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => {
      const y = .6 + i * 1.57, k = i ? {} : { drop: 1 }, on = i === 0 || i === 2;
      return [box(3.7, y, 7.7, 1.3, .3, on ? 'white' : 'grey', k), box(4, y + .32, .66, .66, .14, on ? 'blue' : 'mid', { z: .3, ...k }), box(5.1, y + .48, [4.6, 3.4, 5.2, 4, 3, 4.8, 3.7][i], .32, .08, on ? 'mid' : 'white', { z: .3, ...k })];
    }),
  ]),
  lazabooks: order([
    box(.8, .7, 6, 10.6, .3, 'white'), box(1.4, 1.3, 1.5, 1.5, .25, 'blue', { z: .3 }), box(4.2, 1.5, 2, .4, .08, 'mid', { z: .3 }), box(4.8, 2.3, 1.4, .4, .08, 'grey', { z: .3 }),
    ...[0, 1, 2, 3].flatMap(i => [box(1.4, 4 + i * 1.1, [2.4, 1.9, 2.7, 2.1][i], .4, .08, 'grey', { z: .3 }), box(5.2, 4 + i * 1.1, 1, .4, .08, 'sky', { z: .3 })]),
    box(3.8, 9, 2.4, 1.3, .3, 'hot', { z: .3 }),
    ...[1.2, 2.1, 3.3].map((h, i) => box(7.6 + i * 1.3, .9, 1, 1.9, h, i === 2 ? 'blue' : 'mid', { bar: i })),
    ...[0, 1, 2, 3, 4, 5].map(i => box(7.6 + (i % 2) * 1.95, 4.2 + (i >> 1) * 2.45, 1.7, 1.9, [1.3, .8, 1, 1.6, .8, 1.1][i], ['sky', 'white', 'mid', 'sky', 'white', 'blue'][i], { rib: 4 })),
  ]),
  ispdock: order([
    box(4.8, 4.8, 2.4, 2.4, .9, 'blue'), box(5.2, 5.2, 1.6, 1.6, 1.6, 'mid', { z: .9, rib: 4 }), box(5.5, 5.5, 1, 1, 1.7, 'sky', { z: 2.5, rib: 3 }), box(5.75, 5.75, .5, .5, 1.3, 'white', { z: 4.2 }), box(5.7, 5.7, .6, .6, .4, 'hot', { z: 5.5 }),
    box(2.62, 5.92, 2.18, .16, .04, 'blue'), box(7.2, 5.92, 2.23, .16, .04, 'blue'),
    ...[2.46, 9.27].map(x => box(x, .8, .16, 10.4, .04, 'blue')),
    ...[.7, 3, 7.5, 9.8].flatMap((x, i) => [.8, 2.9, 7.6, 9.7].map((y, j) => box(x, y, 1.4, 1.5, .8 + hash(i * 5 + j) * .9, ['grey', 'sky', 'white', 'mid'][(i + j * 3) % 4]))),
  ]),
  network: order([
    box(4.3, .6, .7, 10.8, 1.7, 'hot', { rib: 9 }), // firewall
    box(.8, 4.7, 2.3, 2.6, 1.6, 'rack', { lit: 11 }), box(3.1, 5.9, 1.2, .2, .05, 'white'), box(5, 5.9, 1.3, .2, .05, 'white'),
    box(6.3, 5.2, 1.5, 1.6, .7, 'white', { rib: 5 }), // core switch
    box(6.95, 3.6, .2, 1.6, .05, 'white'), box(6.95, 6.8, .2, 1.6, .05, 'white'), box(7.8, 5.9, 1.3, .2, .05, 'white'),
    box(5.9, .9, 2.3, 2.7, 3.2, 'sky', { rib: 6 }), box(9, .9, 2.3, 2.7, 1.2, 'white'), box(8.2, 2.1, .8, .2, .05, 'white'),
    box(9.1, 4.7, 2.2, 2.5, 2.1, 'mid', { rib: 5 }),
    box(5.9, 8.4, 2.3, 2.7, 1.1, 'mid'), box(9, 8.4, 2.3, 2.7, 1.7, 'sky', { rib: 6 }), box(8.2, 9.6, .8, .2, .05, 'white'),
  ]),
  strata: order([
    ...['rack', 'blue', 'mid', 'sky', 'white'].map((c, i) => box(.9 + i * .95, .9 + i * .95, 10.2 - i * 1.9, 10.2 - i * 1.9, .85, c, { z: i * .85, stack: i })),
    box(5.2, 5.2, 1.6, 1.6, 1.2, 'hot', { z: 4.25, drop: 1, stack: 5 }),
  ]),
  monitoring: order(Array.from({ length: 81 }, (_, k) => {
    const i = k % 9, j = (k / 9) | 0, hot = i === 6 && j === 4;
    return box(.7 + i * 1.2, .7 + j * 1.2, .96, .96, hot ? 3.4 : 1.4, hot ? 'hot' : hash(k) > .86 ? 'white' : hash(k) > .45 ? 'sky' : 'mid', { wave: 1 });
  })),
  browlk: order([
    box(.8, .8, 10.4, 1.9, 2.9, 'rack', { lit: 4 }), box(.8, 4.6, 10.4, 1.9, 2.1, 'rack', { lit: 5 }),
    ...[1, 1.7, .8, 1.4].map((h, i) => box(.8 + i * 2.7, 8.6, 2.3, 2.3, h, ['blue', 'mid', 'sky', 'blue'][i], { rib: 6 })),
  ]),
  servers: order([0, 1, 2].flatMap(i => [
    box(1.4, 2.6, 9.8, 8, 1.3, 'rack', { z: i * 1.6, lit: 7 + i, stack: i }), ...(i === 2 ? [0, 1, 2, 3].map(k => box(2.1 + k * 2.2, 3.6, 1.7, 4.4, .16, k === 3 ? 'hot' : 'blue', { z: i * 1.6 + 1.3, rib: 5, stack: i })) : []),
  ])),
});
// LazaSend: envelopes ride three belts and pass through a gate at x 4.8–6.6
const MOVING = {
  // Audit: a scanner passes over the equipment, and what it is over rises
  audit: t => {
    const at = 5.6 + 5.1 * Math.sin(t * .55), out = [box(at - .16, .3, .32, 11.4, 3.3, 'hot')];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const x = .8 + i * 2.75, up = Math.exp(-((x + 1 - at) ** 2) / 2);
      const parts = [[x, 2.1]];
      // the scanner cuts through a box, so draw the two halves either side of it
      if (at + .16 > x && at - .16 < x + 2.1) { parts.length = 0; if (at - .16 - x > .02) parts.push([x, at - .16 - x]); if (x + 2.1 - at - .16 > .02) parts.push([at + .16, x + 2.1 - at - .16]); }
      for (const [px, w] of parts) out.push(box(px, .8 + j * 2.75, w, 2.1, [.7, 1.2, .9, 1.6][(i * 3 + j) % 4] + up * .5, 'white', { rib: (i + j) % 3 && w > 2 ? 4 : 0 }));
    }
    return out;
  },
  lazasend: t => [box(4.8, .5, 1.8, 11, 2.3, 'blue')].concat(...[0, 1, 2].map(j => {
    const y = 1 + j * 3.7, out = [box(.5, y, 4.3, 2.6, .35, 'grey'), box(6.6, y, 4.9, 2.6, .35, 'grey')];
    for (let i = 0; i < 4; i++) {
      const a = .6 + ((t * (.75 + j * .12) + i * 2.75 + j * .9) % 11) * .84, b = a + 1.7;
      for (const [p, q] of [[a, Math.min(b, 4.8)], [Math.max(a, 6.6), b]]) if (q - p > .02) out.push(box(p, y + .55, q - p, 1.5, .32, j === 1 && i === 2 ? 'hot' : j === 1 ? 'white' : 'sky', { z: .35 }));
    }
    return out;
  })),
};

function layer(g, name, cx, cy, u, t, pen, touch) {
  const P = (x, y, z) => [cx + (x - y) * .866 * u, cy + (x + y - N) * .5 * u - z * u];
  const poly = (f, ...p) => { g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...q)); g.closePath(); g.fillStyle = f; g.fill(); g.strokeStyle = pen.ink; g.lineWidth = Math.max(u * .028, .8); g.lineJoin = 'round'; g.stroke(); };
  const cube = (x, y, z, w, d, h, c) => {
    c = c === 'hot' ? HOT : [pen.paper, pen.paper, pen.paper];
    const X = x + w, Y = y + d, Z = z + h;
    poly(c[1], P(x, Y, z), P(X, Y, z), P(X, Y, Z), P(x, Y, Z));
    poly(c[2], P(X, y, z), P(X, Y, z), P(X, Y, Z), P(X, y, Z));
    poly(c[0], P(x, y, Z), P(X, y, Z), P(X, Y, Z), P(x, Y, Z));
  };
  cube(0, 0, -.55, N, N, .55);
  const list = MOVING[name] ? order(MOVING[name](t)) : LAYERS[name], base = list.filter(b => b.z === 0);
  // How far a box rises: near the pointer, and where a ripple from a click is passing. Things on top of a box rise with it.
  const rise = b => {
    const mx = b.x + b.w / 2, my = b.y + b.d / 2;
    const o = b.z && base.find(a => mx >= a.x && mx <= a.x + a.w && my >= a.y && my <= a.y + a.d) || b;
    const from = (x, y) => Math.hypot(Math.max(o.x - x, 0, x - o.x - o.w), Math.max(o.y - y, 0, y - o.y - o.d));
    if (o.h < .06) return 0; // cables stay on the ground
    // always moving: a slow swell crosses the platform
    let up = still ? 0 : .62 * (.5 + .5 * Math.sin(t * 1.5 - (o.x + o.w / 2) * .42 - (o.y + o.d / 2) * .26)) ** 1.5;
    up += touch.near * 1.5 * Math.exp(-(from(touch.x, touch.y) ** 2) / 3.2);
    for (const w of touch.waves) { const age = t - w.t; up += 1.8 * Math.exp(-((from(w.x, w.y) - age * 5.5) ** 2) / 3) * Math.max(0, 1 - age / 2.6); }
    return up * (1 + .55 * (b.stack || 0));
  };
  const now = list.map(b => {
    let { z, h } = b;
    if (b.wave || b.bar !== undefined) h += rise(b) * 1.3; else z += rise(b);
    // on first view the parts fall into place, back to front
    const seen = still ? 1 : Math.min(Math.max((t - .1 - (b.x + b.y) * .035) / .8, 0), 1);
    z += 2 * (1 - seen) ** 3;
    if (b.bar !== undefined) h *= .8 + .32 * Math.sin(t * 1.7 + b.bar * 1.1);
    if (b.drop) { const k = still ? 1 : Math.min((t % 6) / 1.3, 1); z += 2.2 * (1 - k) ** 3; }
    if (b.wave) h += 1.1 * Math.sin(b.x * .7 + t * .9) * Math.cos(b.y * .55 - t * .6);
    return { ...b, z, h, seen };
  });
  for (const b of now) {
    g.globalAlpha = .3 + .7 * b.seen;
    cube(b.x, b.y, b.z, b.w, b.d, b.h, b.c);
    const Y = b.y + b.d, X = b.x + b.w;
    if (b.h < .06 && !still) { // a signal runs along each cable
      const along = b.w > b.d, k = (t * .55 + hash(b.x * 3 + b.y)) % 1, e = Math.min(k + .28, 1), Z = b.z + b.h;
      g.beginPath();
      g.moveTo(...(along ? P(b.x + b.w * k, b.y + b.d / 2, Z) : P(b.x + b.w / 2, b.y + b.d * k, Z))); g.lineTo(...(along ? P(b.x + b.w * e, b.y + b.d / 2, Z) : P(b.x + b.w / 2, b.y + b.d * e, Z)));
      g.strokeStyle = HOT[1]; g.lineWidth = Math.max(u * .13, 2); g.stroke();
    }
    if (b.rib) {
      g.beginPath();
      for (let i = 1; i < b.rib; i++) {
        const k = i / b.rib;
        g.moveTo(...P(b.x + b.w * k, Y, b.z + .12)); g.lineTo(...P(b.x + b.w * k, Y, b.z + b.h - .12));
        g.moveTo(...P(X, b.y + b.d * k, b.z + .12)); g.lineTo(...P(X, b.y + b.d * k, b.z + b.h - .12));
      }
      g.strokeStyle = pen.ink; g.lineWidth = Math.max(u * .015, .5); g.stroke();
    }
    if (b.lit) for (let c = 0; c < Math.floor((b.w - .2) / .5); c++) for (let r = 0; r < Math.floor((b.h - .2) / .36); r++) {
      const s = b.lit * 1000 + c * 7 + r * 131, on = hash(s + Math.floor(t * .7 + hash(s) * 9));
      if (on < .42) continue;
      const x = b.x + .2 + c * .505, z = b.z + .22 + r * .36;
      g.beginPath(); g.moveTo(...P(x, Y, z + .1)); g.lineTo(...P(x + .34, Y, z + .1));
      g.strokeStyle = on > .965 ? '#ff5b2e' : pen.ink; g.lineWidth = Math.max(u * (on > .75 ? .085 : .03), .6); g.stroke();
    }
  }
  g.globalAlpha = 1;
}

const scale = (W, H) => Math.min(W / 21.4, H / 16);

/* Starts a drawing on a canvas. Returns a function that stops it. */
export function mountDrawing(el, name) {
  still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const g = el.getContext('2d'), stop = new AbortController(), { signal } = stop;
  let pen, t0 = performance.now(), begun = false;
  const colours = () => { const css = getComputedStyle(el.closest('section')); pen = { paper: css.backgroundColor, ink: soft(css.color, css.backgroundColor, .62) }; };
  colours();
  addEventListener('themechange', () => { colours(); paint(); }, { signal });
  const touch = { x: 6, y: 6, near: 0, to: 0, waves: [] };
  function paint() {
    const W = el.clientWidth, H = el.clientHeight, r = Math.min(devicePixelRatio || 1, 2);
    if (!W || !H) return;
    if (el.width !== Math.round(W * r) || el.height !== Math.round(H * r)) { el.width = Math.round(W * r); el.height = Math.round(H * r); }
    g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
    const t = still ? 3 : (performance.now() - t0) / 1000, u = scale(W, H);
    touch.near += (touch.to - touch.near) * .12; touch.waves = touch.waves.filter(w => t - w.t < 2.6);
    layer(g, name, W / 2, H / 2 + u * 1.2, u, t, pen, touch);
  }
  if (!still) {
    // screen position to a place on the platform
    const place = e => { const b = el.getBoundingClientRect(), u = scale(b.width, b.height), p = (e.clientX - b.left - b.width / 2) / (.866 * u), q = (e.clientY - b.top - b.height / 2 - u * 1.2) / (.5 * u) + N; return { x: (p + q) / 2, y: (q - p) / 2 }; };
    el.addEventListener('pointermove', e => { Object.assign(touch, place(e)); touch.to = 1; }, { signal });
    for (const n of ['pointerleave', 'pointercancel']) el.addEventListener(n, () => touch.to = 0, { signal });
    el.addEventListener('click', e => { touch.waves = [...touch.waves.slice(-3), { ...place(e), t: (performance.now() - t0) / 1000 }]; }, { signal });
  }
  let on = false, last = 0, frame = 0;
  const seen = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !begun) { begun = true; t0 = performance.now(); } }, { rootMargin: '-60px' }), sized = new ResizeObserver(paint);
  seen.observe(el); sized.observe(el);
  if (!still) frame = requestAnimationFrame(function tick(now) { if (on && now - last > 30) { last = now; paint(); } frame = requestAnimationFrame(tick); });
  return () => { stop.abort(); seen.disconnect(); sized.disconnect(); cancelAnimationFrame(frame); };
}
