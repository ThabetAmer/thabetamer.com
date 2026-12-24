export {};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

// theme: opens as a circle from the button
$$<HTMLButtonElement>('[data-theme]').forEach((b) =>
  b.addEventListener('click', () => {
    const flip = () => {
      const d = root.classList.toggle('dark');
      localStorage.setItem('theme', d ? 'dark' : 'light');
      dispatchEvent(new Event('themechange'));
    };
    if (calm || !(document as any).startViewTransition) return flip();
    const r = b.getBoundingClientRect(),
      x = r.x + r.width / 2,
      y = r.y + r.height / 2,
      R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('theming');
    const v = (document as any).startViewTransition(flip);
    v.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {});
    v.finished.finally(() => root.classList.remove('theming'));
  }),
);

// mobile menu
$$<HTMLDetailsElement>('details.menu').forEach((d) => {
  $$('a', d).forEach((a) =>
    a.addEventListener('click', () => {
      d.open = false;
    }),
  );
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') d.open = false;
  });
});

// project filter
const chips = $$<HTMLButtonElement>('[data-filter]');
chips.forEach((c) =>
  c.addEventListener('click', () => {
    const run = () => {
      chips.forEach((o) => o.setAttribute('aria-pressed', String(o === c)));
      $$('[data-tags]').forEach((p) => {
        p.hidden = c.dataset.filter !== 'all' && !p.dataset.tags!.split(' ').includes(c.dataset.filter!);
      });
    };
    if (calm || !(document as any).startViewTransition) return run();
    $$('[data-tags]').forEach((p, i) => p.style.setProperty('view-transition-name', `p${i}`));
    (document as any)
      .startViewTransition(run)
      .finished.finally(() => $$('[data-tags]').forEach((p) => p.style.removeProperty('view-transition-name')));
  }),
);

// countries
const info = document.querySelector<HTMLElement>('[data-info]');
const places = $$<HTMLButtonElement>('[data-place]');
const show = (id: string) => {
  const b = places.find((p) => p.dataset.place === id);
  if (!b || !info) return;
  places.forEach((p) => p.setAttribute('aria-pressed', String(p === b)));
  $$<SVGPathElement>('[data-arc]').forEach((a) => a.classList.toggle('pick', a.dataset.arc === id));
  info.replaceChildren(...story(b));
};
const story = (b: HTMLElement) => [
  Object.assign(document.createElement('h3'), { textContent: b.textContent!.trim() }),
  ...JSON.parse(b.dataset.work!).map((w: { client: string; title: string }) => {
    const p = document.createElement('p');
    p.append(Object.assign(document.createElement('b'), { textContent: w.client }), document.createTextNode(w.title));
    return p;
  }),
];
// keep room for the longest country, so the buttons never move under the pointer
const room = () => {
  if (!info) return;
  const now = [...info.childNodes];
  info.style.minHeight = '';
  let h = 0;
  places.forEach((p) => {
    info.replaceChildren(...story(p));
    h = Math.max(h, Math.ceil(info.getBoundingClientRect().height));
  });
  info.replaceChildren(...now);
  info.style.minHeight = h + 'px';
};
places.forEach((p) => {
  p.addEventListener('click', () => show(p.dataset.place!));
  p.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') show(p.dataset.place!);
  });
});
if (places.length) {
  show('palestine');
  document.fonts.ready.then(room);
  document.fonts.addEventListener('loadingdone', room);
  let w = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth !== w) {
      w = innerWidth;
      room();
    }
  });
}

// email, assembled here to keep it from scrapers
$$<HTMLAnchorElement>('[data-mail]').forEach((a) => {
  const m = ['hello', 'thabetamer.com'].join('@');
  a.href = 'mailto:' + m;
  a.textContent = m;
});

// the portrait draws itself, following its own lines
$$<HTMLCanvasElement>('canvas[data-portrait]').forEach((c) => {
  const img = new Image();
  img.src = '/images/portrait-draw.webp';
  img.decode().then(() => {
    const Z = (c.width = c.height = 1024),
      g = c.getContext('2d')!;
    const o = document.createElement('canvas');
    o.width = o.height = Z;
    const og = o.getContext('2d', { willReadFrequently: true })!;
    og.drawImage(img, 0, 0, Z, Z);
    const src = og.getImageData(0, 0, Z, Z).data,
      out = g.createImageData(Z, Z),
      at: number[][] = Array.from({ length: 256 }, () => []);
    for (let i = 0; i < src.length; i += 4) if (src[i + 1]) at[src[i]].push(i);
    const ink = () => {
      const p = document.createElement('canvas').getContext('2d')!;
      p.fillStyle = getComputedStyle(c).color;
      p.fillRect(0, 0, 1, 1);
      return p.getImageData(0, 0, 1, 1).data;
    };
    let col = ink(),
      done = 0;
    const upto = (n: number) => {
      for (; done < n; done++)
        for (const i of at[done]) {
          out.data[i] = col[0];
          out.data[i + 1] = col[1];
          out.data[i + 2] = col[2];
          out.data[i + 3] = src[i + 1];
        }
      g.putImageData(out, 0, 0);
    };
    addEventListener('themechange', () => {
      col = ink();
      const n = done;
      done = 0;
      upto(n);
    });
    if (calm) return upto(256);
    const t0 = performance.now() + +(c.dataset.portrait || 200),
      D = 2600;
    const step = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / D));
      upto(Math.round(256 * (1 - (1 - k) ** 1.8)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
});
