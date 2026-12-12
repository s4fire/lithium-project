import { normalize } from './configuration.js';

const SVG = 'http://www.w3.org/2000/svg';
const chromium = () => Boolean(globalThis.navigator?.userAgentData?.brands?.some(brand => /Chromium/.test(brand.brand)));
let instances = 0;

// Refraction: one SVG displacement filter per glass size. The rim bends its backdrop, the middle magnifies it.
function createRefraction(doc, defs, prefix) {
  const cache = new Map();
  let count = 0;
  function filterFor(w, h, { radius, bezel, scale, magnify }) {
    w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h));
    const R = Math.min(radius ?? h / 2, h / 2, w / 2);
    const key = [w, h, R.toFixed(1), bezel.toFixed(1), scale.toFixed(1), magnify.toFixed(3)].join(':');
    if (cache.has(key)) return cache.get(key).value;
    const id = prefix + '-' + (++count);
    const canvas = doc.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const context = canvas.getContext('2d');
    const image = context.createImageData(w, h);
    const data = image.data;
    const sd = (x, y) => {
      const qx = Math.abs(x - w / 2) - (w / 2 - R), qy = Math.abs(y - h / 2) - (h / 2 - R);
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - R;
    };
    const k = (1 - 1 / magnify) * 1.6;
    const squash = Math.min(1, h / w * 2);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const depth = -sd(x + .5, y + .5), o = (y * w + x) * 4;
      let nx = 0, ny = 0;
      if (depth > 0 && depth < bezel) {
        const gx = sd(x + 1.5, y + .5) - sd(x - .5, y + .5), gy = sd(x + .5, y + 1.5) - sd(x + .5, y - .5), L = Math.hypot(gx, gy) || 1;
        const t = 1 - depth / bezel, m = t * t * (3 - 2 * t);
        nx = gx / L * m; ny = gy / L * m;
      }
      const cx = (x - w / 2) / Math.max(w / 2, 1), cy = (y - h / 2) / Math.max(h / 2, 1), kk = depth > 0 ? k : 0;
      data[o] = 128 + Math.max(-127, Math.min(127, (nx - cx * kk * squash) * 127));
      data[o + 1] = 128 + Math.max(-127, Math.min(127, (ny - cy * kk) * 127));
      data[o + 2] = 128; data[o + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    const filter = doc.createElementNS(SVG, 'filter');
    filter.id = id;
    for (const [name, value] of Object.entries({ x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' })) filter.setAttribute(name, value);
    const node = (name, attributes) => {
      const element = doc.createElementNS(SVG, name);
      for (const [attribute, value] of Object.entries(attributes)) element.setAttribute(attribute, value);
      filter.append(element);
    };
    node('feImage', { href: canvas.toDataURL(), x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'none', result: 'm' });
    node('feDisplacementMap', { in: 'SourceGraphic', in2: 'm', scale: scale.toFixed(1), xChannelSelector: 'R', yChannelSelector: 'G', result: 'd0' });
    node('feDisplacementMap', { in: 'SourceGraphic', in2: 'm', scale: (scale * 1.25).toFixed(1), xChannelSelector: 'R', yChannelSelector: 'G', result: 'd1' });
    node('feColorMatrix', { in: 'd0', type: 'matrix', values: '0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0', result: 'gb' });
    node('feColorMatrix', { in: 'd1', type: 'matrix', values: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', result: 'rr' });
    node('feBlend', { in: 'gb', in2: 'rr', mode: 'screen' });
    defs.append(filter);
    const value = 'url(#' + id + ') saturate(1.35) brightness(1.06)';
    cache.set(key, { value, filter });
    return value;
  }
  function clear() {
    for (const { filter } of cache.values()) filter.remove();
    cache.clear();
  }
  return { filterFor, clear };
}

export function mountGlassMenu(host, options = {}) {
  if (!host || host.nodeType !== 1) throw new TypeError('Glass Menu requires a host element.');
  const doc = host.ownerDocument;
  const view = doc.defaultView;
  const uid = 'gm' + (++instances) + Math.random().toString(36).slice(2, 6);
  const root = doc.createElement('div');
  root.className = 'glass-menu';
  // Only this static structure is parsed. Customer text is assigned with textContent.
  root.innerHTML = '<svg class="gm-defs" aria-hidden="true" focusable="false" width="0" height="0"></svg>' +
    '<div class="gm-scene">' +
      '<div class="gm-glass">' +
        '<button type="button" class="gm-trigger" aria-haspopup="menu" aria-expanded="false"><span class="gm-label"></span><b class="gm-value"></b>' +
          '<svg class="gm-chevron" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 8l5 5 5-5"/></svg></button>' +
        '<div class="gm-menu" role="menu"></div>' +
      '</div>' +
    '</div>' +
    '<span class="gm-live" role="status" aria-atomic="true"></span>';
  const scene = root.querySelector('.gm-scene');
  const glass = root.querySelector('.gm-glass');
  const button = root.querySelector('.gm-trigger');
  const labelNode = root.querySelector('.gm-label');
  const valueNode = root.querySelector('.gm-value');
  const menu = root.querySelector('.gm-menu');
  const live = root.querySelector('[role=status]');
  button.id = uid + '-button';
  menu.id = uid + '-menu';
  button.setAttribute('aria-controls', menu.id);
  menu.setAttribute('aria-labelledby', button.id);
  const refraction = createRefraction(doc, root.querySelector('.gm-defs'), uid);
  const refracts = chromium();
  const reduced = view?.matchMedia?.('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  let configuration = normalize(options);
  let onSelect = options?.onSelect;
  let items = [];
  let index = -1;
  let isOpen = false;
  let destroyed = false;
  let frame = 0;
  let last = 0;
  let prepare = 0;
  let resolveReady;
  const ready = new Promise(resolve => { resolveReady = resolve; });
  // Geometry in px, recomputed by layout(); heights are quantised so each step has its own filter.
  const geo = { unit: 1, width: 300, header: 92, option: 63, open: 350, low: 66, high: 380, step: 5, radius: 46 };
  const filters = new Map();
  const height = { x: 92, v: 0 };
  let shown = 0;

  const value = () => index >= 0 ? configuration['option' + (index + 1)] : '';
  const quantise = h => Math.max(geo.low, Math.min(geo.high, geo.low + Math.round((h - geo.low) / geo.step) * geo.step));
  const settled = () => Math.abs(height.x - (isOpen ? geo.open : geo.header)) < 1 && Math.abs(height.v) < 4;
  const getState = () => ({
    ready: !destroyed, open: isOpen, index, value: value(), count: items.length,
    height: shown, closedHeight: Math.round(geo.header), openHeight: Math.round(geo.open), settled: settled(),
    filtersPrepared: filters.size, refraction: refracts, configuration: { ...configuration },
  });

  function buildItems() {
    menu.replaceChildren();
    items = [];
    for (let n = 0; n < configuration.optionCount; n++) {
      const item = doc.createElement('button');
      item.type = 'button';
      item.className = 'gm-option';
      item.setAttribute('role', 'menuitemradio');
      item.tabIndex = -1;
      item.style.setProperty('--gm-i', n);
      item.textContent = configuration['option' + (n + 1)];
      item.addEventListener('click', () => select(n));
      menu.append(item);
      items.push(item);
    }
    index = Math.min(index, items.length - 1);
  }
  function render() {
    root.dataset.state = isOpen ? 'open' : 'closed';
    button.setAttribute('aria-expanded', String(isOpen));
    labelNode.textContent = configuration.label;
    valueNode.textContent = value();
    items.forEach((item, n) => item.setAttribute('aria-checked', String(n === index)));
  }
  function wake() {
    if (!frame && !destroyed) { last = 0; frame = view.requestAnimationFrame(tick); }
  }
  function open(focusItem = index) {
    if (destroyed || isOpen) return;
    isOpen = true;
    render();
    wake();
    if (focusItem !== null) items[Math.max(0, Math.min(items.length - 1, focusItem))]?.focus({ preventScroll: true });
  }
  function close(returnFocus = true) {
    if (destroyed || !isOpen) return;
    const inside = menu.contains(doc.activeElement);
    isOpen = false;
    render();
    wake();
    if (returnFocus && inside) button.focus({ preventScroll: true });
  }
  function select(n) {
    if (destroyed || !Number.isInteger(n) || n < 0 || n >= items.length) return;
    index = n;
    close(true);
    render();
    live.textContent = (configuration.label + ' ' + value()).trim();
    onSelect?.(value(), index);
  }
  function reset() {
    if (destroyed) return;
    close(false);
    index = -1;
    height.x = geo.header; height.v = 0;
    live.textContent = '';
    render();
    wake();
  }

  // Precompute one refraction filter per height step, a few per frame, so the pour never stalls.
  function prepareFilters() {
    view.clearTimeout(prepare);
    refraction.clear();
    filters.clear();
    const settings = { radius: geo.radius, bezel: 16 * geo.unit * configuration.thickness / 100, scale: 42 * geo.unit * configuration.refraction / 100, magnify: configuration.magnify / 100 };
    const queue = [];
    for (let h = geo.low; h <= geo.high; h += geo.step) queue.push(h);
    // The resting heights first, so the pill and the open menu are right from the start.
    queue.sort((a, b) => Math.min(Math.abs(a - geo.header), Math.abs(a - geo.open)) - Math.min(Math.abs(b - geo.header), Math.abs(b - geo.open)));
    const width = geo.width;
    const run = () => {
      prepare = 0;
      if (destroyed) return;
      const start = view.performance.now();
      while (queue.length && view.performance.now() - start < 10) {
        const h = queue.shift();
        filters.set(h, refracts ? refraction.filterFor(width, h, settings) : '');
      }
      shown = 0;
      wake();
      if (queue.length) prepare = view.setTimeout(run, 0);
      else resolveReady();
    };
    run();
  }
  function filterAt(h) {
    if (!refracts) return 'blur(1.5px) saturate(1.4)';
    if (filters.has(h)) return filters.get(h);
    // Still preparing: borrow the nearest finished step.
    let best = null;
    for (const key of filters.keys()) if (best === null || Math.abs(key - h) < Math.abs(best - h)) best = key;
    return best === null ? 'none' : filters.get(best);
  }

  function layout() {
    const count = configuration.optionCount;
    let unit = configuration.fontSize / 15;
    let width = configuration.menuWidth;
    const sceneWidth = width + 160 * unit;
    const sceneHeight = Math.max(236 * unit, 24 * unit + 56 * unit + count * 38 * unit + 4 * unit);
    const fit = Math.min(1, (host.clientWidth || 960) * .94 / sceneWidth, (host.clientHeight || 540) * .96 / sceneHeight);
    unit *= fit; width = Math.round(width * fit);
    const header = Math.round(56 * unit);
    const step = Math.max(3, Math.round(3 * unit));
    const next = {
      unit, width, header, option: 38 * unit, step, radius: 28 * unit,
      open: Math.round(header + count * 38 * unit + 4 * unit), low: Math.round(header * .72),
    };
    next.high = next.open + Math.round(18 * unit);
    const changed = ['width', 'header', 'open', 'step'].some(key => next[key] !== geo[key]) || !filters.size;
    Object.assign(geo, next);
    root.style.setProperty('--gm-u', unit.toFixed(4) + 'px');
    root.style.setProperty('--gm-width', width + 'px');
    scene.style.width = Math.round(width + 160 * unit) + 'px';
    scene.style.height = Math.round(sceneHeight * fit) + 'px';
    if (changed) prepareFilters();
    if (!isOpen) height.x = Math.min(height.x, geo.high);
    shown = 0;
    wake();
  }
  const spring = (state, target, dt, stiff, damp) => { state.v += ((target - state.x) * stiff - state.v * damp) * dt; state.x += state.v * dt; };
  function tick(now) {
    frame = 0;
    const dt = Math.min(.05, last ? (now - last) / 1000 : .016);
    last = now;
    const target = isOpen ? geo.open : geo.header;
    if (reduced?.matches) { height.x = target; height.v = 0; }
    else {
      const speed = configuration.speed / 100;
      spring(height, target, dt, 150 * speed * speed, 14 * speed * (1.5 - configuration.wobble / 200));
    }
    const h = settled() ? target : quantise(height.x);
    if (h !== shown) {
      shown = h;
      glass.style.height = h + 'px';
      glass.style.backdropFilter = glass.style.webkitBackdropFilter = filterAt(h);
      root.style.setProperty('--gm-depth', Math.max(0, h - geo.header).toFixed(0));
    }
    if (settled()) { height.x = target; height.v = 0; if (filters.has(h) || !refracts) return; }
    frame = view.requestAnimationFrame(tick);
  }

  function update(patch = {}) {
    if (destroyed) return;
    const previous = configuration;
    configuration = normalize({ ...configuration, ...patch });
    if (Object.hasOwn(patch, 'onSelect')) onSelect = patch.onSelect;
    root.style.setProperty('--gm-ink', configuration.textColor);
    root.style.setProperty('--gm-pace', (100 / configuration.speed).toFixed(3));
    const options = [1, 2, 3, 4, 5, 6].some(n => configuration['option' + n] !== previous['option' + n]);
    if (!items.length || options || configuration.optionCount !== previous.optionCount) {
      const hadFocus = menu.contains(doc.activeElement);
      buildItems();
      if (hadFocus) items[index]?.focus({ preventScroll: true });
    }
    const glassChanged = ['thickness', 'refraction', 'magnify'].some(key => configuration[key] !== previous[key]);
    render();
    if (glassChanged) filters.clear();
    layout();
  }

  button.addEventListener('click', () => { if (isOpen) close(true); else open(index); }, { signal: events.signal });
  button.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') { event.preventDefault(); open(index); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); open(items.length - 1); }
    else if (event.key === 'Escape' && isOpen) { event.preventDefault(); close(true); }
  }, { signal: events.signal });
  menu.addEventListener('keydown', event => {
    const at = items.indexOf(doc.activeElement);
    let next = null;
    if (event.key === 'ArrowDown') next = (at + 1) % items.length;
    else if (event.key === 'ArrowUp') next = (at - 1 + items.length) % items.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    else if (event.key === 'Escape') { event.preventDefault(); close(true); return; }
    else if (event.key === 'Tab') { close(false); return; }
    else if (event.key.length === 1 && /\S/.test(event.key)) {
      // Type-ahead: jump to the next option starting with that letter.
      const letter = event.key.toLowerCase();
      for (let step = 1; step <= items.length; step++) {
        const candidate = (at + step) % items.length;
        if (items[candidate].textContent.trim().toLowerCase().startsWith(letter)) { next = candidate; break; }
      }
    }
    if (next === null) return;
    event.preventDefault();
    items[next].focus({ preventScroll: true });
  }, { signal: events.signal });
  menu.addEventListener('pointermove', event => {
    const item = event.target.closest?.('.gm-option');
    if (item && isOpen && doc.activeElement !== item) item.focus({ preventScroll: true });
  }, { signal: events.signal });
  doc.addEventListener('pointerdown', event => { if (isOpen && !glass.contains(event.target)) close(false); }, { signal: events.signal });
  root.addEventListener('focusout', event => { if (isOpen && event.relatedTarget && !glass.contains(event.relatedTarget)) close(false); }, { signal: events.signal });
  const resize = typeof view?.ResizeObserver === 'function' ? new view.ResizeObserver(() => layout()) : null;

  update();
  host.append(root);
  resize?.observe(host);
  layout();
  height.x = geo.header;
  shown = 0;
  wake();
  return {
    root, button, ready, update, open: () => open(index), close: () => close(true), select, reset, getState,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      view.cancelAnimationFrame(frame);
      view.clearTimeout(prepare);
      events.abort();
      resize?.disconnect();
      refraction.clear();
      resolveReady();
      root.remove();
    },
  };
}
