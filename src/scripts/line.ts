export {};
// One line, routed through every [data-via] marker on the page and drawn as you scroll.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const main = document.querySelector<HTMLElement>('.route')!,
  svg = main.querySelector<SVGSVGElement>('svg.line')!,
  tip = svg.querySelector<SVGCircleElement>('circle')!;
const NS = 'http://www.w3.org/2000/svg';
type Pt = [number, number];
type Piece = { el: SVGPathElement; from: number; len: number };
let pieces: Piece[] = [],
  table: Pt[] = [],
  total = 0,
  now = 0,
  nodes: { el: HTMLElement; y: number }[] = [];

function build() {
  const o = main.getBoundingClientRect(),
    at = (el: Element): [number, number, DOMRect] => {
      const r = el.getBoundingClientRect();
      return [r.left + r.width / 2 - o.left, r.top + r.height / 2 - o.top, r];
    };
  const pts: Pt[] = [];
  let ring: DOMRect | null = null;
  main.querySelectorAll<HTMLElement>('[data-via]').forEach((v) => {
    if (!v.getClientRects().length) return;
    const [x, y, r] = at(v),
      p = pts.at(-1),
      how = v.dataset.via;
    if (how === 'ring') {
      ring = r;
      if (p) pts.push([p[0], y]);
      pts.push([p && p[0] < x ? r.left - o.left : r.right - o.left, y]);
      return;
    }
    if (p && Math.abs(p[0] - x) > 1 && Math.abs(p[1] - y) > 1) pts.push(how === 'h' ? [x, p[1]] : [p[0], y]);
    pts.push([x, y]);
  });
  const line = pts.filter((p, i) => !i || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 1),
    R = innerWidth < 821 ? 16 : 40,
    ds: string[] = [];
  let a = line[0];
  for (let i = 1; i < line.length; i++) {
    const p = line[i],
      q = line[i + 1];
    if (!q) {
      ds.push(`M${a}L${p}`);
      break;
    }
    const u = Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]),
      w = Math.hypot(q[0] - p[0], q[1] - p[1]),
      r = Math.min(R, u / 2, w / 2);
    const s: Pt = [p[0] + ((line[i - 1][0] - p[0]) / u) * r, p[1] + ((line[i - 1][1] - p[1]) / u) * r],
      e: Pt = [p[0] + ((q[0] - p[0]) / w) * r, p[1] + ((q[1] - p[1]) / w) * r];
    ds.push(`M${a}L${s}Q${p} ${e}`);
    a = e;
  }
  if (ring) {
    const g = ring as DOMRect,
      L = g.left - o.left,
      T = g.top - o.top,
      X = L + g.width,
      B = T + g.height,
      h = g.height / 2,
      m = T + h,
      right = line.at(-1)![0] > L + 1;
    ds.push(
      right
        ? `M${X} ${m}A${h} ${h} 0 0 0 ${X - h} ${T}H${L + h}A${h} ${h} 0 0 0 ${L + h} ${B}H${X - h}A${h} ${h} 0 0 0 ${X} ${m}`
        : `M${L} ${m}A${h} ${h} 0 0 1 ${L + h} ${T}H${X - h}A${h} ${h} 0 0 1 ${X - h} ${B}H${L + h}A${h} ${h} 0 0 1 ${L} ${m}`,
    );
  }
  while (pieces.length > ds.length) pieces.pop()!.el.remove();
  total = 0;
  table = [];
  let top = 0;
  ds.forEach((d, i) => {
    let p = pieces[i];
    if (!p) {
      const el = document.createElementNS(NS, 'path');
      svg.insertBefore(el, tip);
      p = pieces[i] = { el, from: 0, len: 0 };
    }
    p.el.setAttribute('d', d);
    p.len = p.el.getTotalLength();
    p.from = total;
    p.el.style.strokeDasharray = `${p.len + 2} ${p.len + 20}`;
    for (let k = 0; k <= 10; k++) {
      top = Math.max(top, p.el.getPointAtLength((p.len * k) / 10).y);
      table.push([total + (p.len * k) / 10, top]);
    }
    total += p.len;
  });
  nodes = [...main.querySelectorAll<HTMLElement>('.node')].filter((n) => n.getClientRects().length).map((el) => ({ el, y: at(el)[1] }));
  paint();
}
function paint() {
  for (const p of pieces) {
    const shown = Math.min(p.len + 2, Math.max(0, now - p.from));
    p.el.style.strokeDashoffset = String(p.len + 2 - shown);
    p.el.style.visibility = shown > 0 ? 'visible' : 'hidden';
  }
  const c = pieces.find((p) => now <= p.from + p.len) ?? pieces.at(-1);
  if (!c) return;
  const q = c.el.getPointAtLength(Math.min(c.len, now - c.from));
  tip.setAttribute('cx', String(q.x));
  tip.setAttribute('cy', String(q.y));
  for (const n of nodes) n.el.classList.toggle('on', q.y >= n.y - 3);
  main.classList.toggle('arrived', now >= total - 2);
  const pin = main.querySelector('.home');
  if (pin) {
    const y = pin.getBoundingClientRect().top - main.getBoundingClientRect().top;
    if (q.y >= y) main.classList.add('home-in');
  }
}
const want = () => {
  if (calm) return total;
  const vh = innerHeight,
    y = scrollY - main.offsetTop + vh * (0.96 - 0.34 * Math.min(1, scrollY / (vh * 0.7)));
  if (scrollY + vh >= document.documentElement.scrollHeight - 60) return total;
  let lo = 0;
  for (const [l, ty] of table) {
    if (ty > y) {
      const p = lo;
      return p;
    }
    lo = l;
  }
  return total;
};
let last = 0,
  busy = false;
const run = (t: number) => {
  const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
  last = t;
  const w = want(),
    d = w - now;
  now = calm || Math.abs(d) < 0.6 ? w : now + d * (1 - Math.exp(-dt * 3.4));
  paint();
  if (now !== w) requestAnimationFrame(run);
  else busy = false;
};
const wake = () => {
  if (!busy) {
    busy = true;
    last = performance.now();
    requestAnimationFrame(run);
  }
};
new ResizeObserver(() => {
  build();
  wake();
}).observe(main);
document.fonts.ready.then(() => {
  build();
  wake();
});
addEventListener('scroll', wake, { passive: true });

// the work strip: buttons, and drag with a mouse
const strip = document.querySelector<HTMLElement>('.strip');
const rtl = document.dir === 'rtl' ? -1 : 1;
if (strip) {
  document
    .querySelectorAll<HTMLButtonElement>('[data-step]')
    .forEach((b) =>
      b.addEventListener('click', () =>
        strip.scrollBy({
          left: +b.dataset.step! * rtl * (strip.querySelector('article:not([hidden])') as HTMLElement).offsetWidth * 1.05,
          behavior: calm ? 'auto' : 'smooth',
        }),
      ),
    );
  document.querySelectorAll('[data-filter]').forEach((b) => b.addEventListener('click', () => strip.scrollTo({ left: 0 })));
}
