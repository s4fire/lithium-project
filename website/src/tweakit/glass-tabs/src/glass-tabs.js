import { normalize } from './configuration.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
let glassCount = 0;

// Only Chromium draws an SVG filter through backdrop-filter; other browsers get a light blur instead.
const bendsBackdrop = () => Boolean(globalThis.navigator?.userAgentData?.brands?.some(brand => /Chromium/.test(brand.brand)));

// Builds refraction filters for rounded glass shapes. Each filter is drawn for one exact size: a
// displacement map pushes the backdrop outward near the rim, like a thick glass edge, and pulls it
// gently toward the middle so the centre magnifies. The filters live in this component's own SVG.
function createGlass(root, prefix) {
  const doc = root.ownerDocument;
  const defs = doc.createElementNS(SVG_NS, 'svg');
  defs.setAttribute('aria-hidden', 'true');
  defs.setAttribute('focusable', 'false');
  defs.setAttribute('width', '0');
  defs.setAttribute('height', '0');
  defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  root.append(defs);
  const refracts = bendsBackdrop();
  const made = new Map();
  const node = (name, attributes) => {
    const element = doc.createElementNS(SVG_NS, name);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
    return element;
  };
  function filterFor(width, height, { radius, bezel = 14, scale = 38, mag = 1.1 } = {}) {
    const w = Math.max(2, Math.round(width));
    const h = Math.max(2, Math.round(height));
    const r = Math.min(radius ?? h / 2, h / 2, w / 2);
    const key = [w, h, r, bezel, scale, mag].map(value => Number(value).toFixed(2)).join(':');
    if (made.has(key)) return made.get(key);
    const canvas = doc.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const context = canvas.getContext('2d');
    if (!context) return 'blur(1.5px) saturate(1.4)';
    const image = context.createImageData(w, h);
    const data = image.data;
    // Signed distance to the rounded box: negative inside, zero on the rim.
    const distance = (x, y) => {
      const qx = Math.abs(x - w / 2) - (w / 2 - r);
      const qy = Math.abs(y - h / 2) - (h / 2 - r);
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
    };
    const pull = (1 - 1 / mag) * 1.6;
    for (let y = 0; y < h; y += 1) {
      for (let x = 0; x < w; x += 1) {
        const depth = -distance(x + .5, y + .5);
        const offset = (y * w + x) * 4;
        let nx = 0;
        let ny = 0;
        if (depth > 0 && depth < bezel) {
          const gx = distance(x + 1.5, y + .5) - distance(x - .5, y + .5);
          const gy = distance(x + .5, y + 1.5) - distance(x + .5, y - .5);
          const length = Math.hypot(gx, gy) || 1;
          const t = 1 - depth / bezel;
          const rim = t * t * (3 - 2 * t);
          nx = gx / length * rim;
          ny = gy / length * rim;
        }
        const cx = (x - w / 2) / Math.max(w / 2, 1);
        const cy = (y - h / 2) / Math.max(h / 2, 1);
        const inner = depth > 0 ? pull : 0;
        data[offset] = 128 + Math.max(-127, Math.min(127, (nx - cx * inner * Math.min(1, h / w * 2)) * 127));
        data[offset + 1] = 128 + Math.max(-127, Math.min(127, (ny - cy * inner) * 127));
        data[offset + 2] = 128;
        data[offset + 3] = 255;
      }
    }
    context.putImageData(image, 0, 0);
    glassCount += 1;
    const id = `${prefix}-glass-${glassCount}-${Math.random().toString(36).slice(2, 8)}`;
    const filter = node('filter', { id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' });
    filter.append(
      node('feImage', { href: canvas.toDataURL(), x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'none', result: 'map' }),
      // Red is bent a little further than green and blue, which leaves a faint coloured fringe on the rim.
      node('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', scale, xChannelSelector: 'R', yChannelSelector: 'G', result: 'near' }),
      node('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', scale: scale * 1.25, xChannelSelector: 'R', yChannelSelector: 'G', result: 'far' }),
      node('feColorMatrix', { in: 'near', type: 'matrix', values: '0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0', result: 'greenBlue' }),
      node('feColorMatrix', { in: 'far', type: 'matrix', values: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', result: 'red' }),
      node('feBlend', { in: 'greenBlue', in2: 'red', mode: 'screen' }),
    );
    defs.append(filter);
    const value = `url(#${id}) saturate(1.35) brightness(1.06)`;
    made.set(key, value);
    return value;
  }
  return {
    refracts,
    apply(element, width, height, settings) {
      const value = refracts ? filterFor(width, height, settings) : 'blur(1.5px) saturate(1.4)';
      element.style.backdropFilter = value;
      element.style.webkitBackdropFilter = value;
    },
    clear() {
      made.clear();
      defs.replaceChildren();
    },
    destroy() {
      made.clear();
      defs.remove();
    },
  };
}

// Keeps the whole scene inside its host: the scene is laid out at full size and scaled down to fit.
function fitScene(root, frame, scene) {
  let scale = 1;
  const measure = () => {
    const width = scene.offsetWidth;
    const height = scene.offsetHeight;
    if (!width || !height) return scale;
    scale = 1;
    if (root.clientWidth > 0) scale = Math.min(scale, root.clientWidth / width);
    if (root.clientHeight > 0) scale = Math.min(scale, root.clientHeight / height);
    scale = Math.max(.2, scale);
    frame.style.width = (width * scale).toFixed(2) + 'px';
    frame.style.height = (height * scale).toFixed(2) + 'px';
    scene.style.transform = `scale(${scale.toFixed(4)})`;
    return scale;
  };
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
  observer?.observe(root);
  observer?.observe(scene);
  return { measure, get scale() { return scale; }, disconnect() { observer?.disconnect(); } };
}


export function mountGlassTabs(host, options = {}) {
  if (!host || host.nodeType !== 1) throw new TypeError('Glass Tabs requires a host element.');
  const doc = host.ownerDocument;
  const view = doc.defaultView ?? globalThis;
  const root = doc.createElement('div');
  root.className = 'glass-tabs';
  // Only this static structure is parsed. Tab names are assigned as text.
  root.innerHTML = `<div class="gtb-frame"><div class="gtb-scene">
    <div class="gtb-row" role="tablist" aria-orientation="horizontal"></div>
    <span class="gtb-lens" aria-hidden="true"></span>
  </div></div><span class="gtb-live" role="status" aria-atomic="true"></span>`;
  const frame = root.querySelector('.gtb-frame');
  const scene = root.querySelector('.gtb-scene');
  const row = root.querySelector('.gtb-row');
  const lens = root.querySelector('.gtb-lens');
  const live = root.querySelector('[role=status]');
  const glass = createGlass(root, 'gtb');
  const fit = fitScene(root, frame, scene);
  const reduced = view.matchMedia?.('(prefers-reduced-motion: reduce)');
  let configuration = normalize(options);
  let onChange = options?.onChange;
  let destroyed = false;
  let tabs = [];
  let selected = 0;
  let frameId = 0;
  let last = 0;
  let peakStretch = 1;
  const x = { x: 0, v: 0 };
  const sx = { x: 1, v: 0 };
  const sy = { x: 1, v: 0 };
  const names = () => Array.from({ length: configuration.tabCount }, (_, index) => configuration['tab' + (index + 1)]);
  const target = () => selected * configuration.tabWidth;
  const getState = () => ({
    ready: !destroyed, selected, selectedLabel: names()[selected], tabCount: configuration.tabCount,
    moving: Boolean(frameId) && (Math.abs(x.v) > 4 || Math.abs(target() - x.x) > .5),
    stretch: Number(sx.x.toFixed(4)), peakStretch: Number(peakStretch.toFixed(4)), lensX: Number(x.x.toFixed(2)),
    refraction: glass.refracts ? 'bend' : 'blur', configuration: { ...configuration },
  });

  function tick(now) {
    frameId = 0;
    const dt = last ? Math.min(.05, Math.max(0, (now - last) / 1000)) : 1 / 60;
    last = now;
    const goal = target();
    if (reduced?.matches) {
      x.x = goal;
      x.v = sx.v = sy.v = 0;
      sx.x = sy.x = 1;
    } else {
      // Faster travel uses a stiffer spring with proportionally more damping, so it settles the same way.
      const speed = configuration.speed / 100;
      x.v += ((goal - x.x) * 170 * speed * speed - x.v * 20 * speed) * dt;
      x.x += x.v * dt;
      // The lens stretches along its travel in proportion to its speed, and thins as it does.
      const pull = Math.min(.6, Math.abs(x.v) / (configuration.height * 18.7)) * configuration.stretch / 100;
      sx.v += ((1 + pull - sx.x) * 300 - sx.v * 12) * dt;
      sx.x += sx.v * dt;
      sy.v += ((1 - pull * .45 - sy.x) * 300 - sy.v * 12) * dt;
      sy.x += sy.v * dt;
      peakStretch = Math.max(peakStretch, sx.x);
    }
    paint();
    const moving = Math.abs(x.v) > .05 || Math.abs(goal - x.x) > .05 || Math.abs(sx.v) > .002 || Math.abs(sx.x - 1) > .0005 || Math.abs(sy.x - 1) > .0005;
    if (moving) frameId = view.requestAnimationFrame(tick);
    else {
      x.x = goal;
      paint();
      last = 0;
    }
  }
  function paint() {
    lens.style.setProperty('--gtb-x', x.x.toFixed(2) + 'px');
    lens.style.setProperty('--gtb-sx', sx.x.toFixed(4));
    lens.style.setProperty('--gtb-sy', sy.x.toFixed(4));
  }
  function kick() {
    if (!frameId && !destroyed) frameId = view.requestAnimationFrame(tick);
  }
  function mark() {
    tabs.forEach((button, index) => {
      const on = index === selected;
      button.setAttribute('aria-selected', String(on));
      button.tabIndex = on ? 0 : -1;
    });
    root.dataset.selected = String(selected);
  }
  function buildTabs() {
    const labels = names();
    while (tabs.length > labels.length) tabs.pop().remove();
    while (tabs.length < labels.length) {
      const button = doc.createElement('button');
      button.type = 'button';
      button.className = 'gtb-tab';
      button.setAttribute('role', 'tab');
      row.append(button);
      tabs.push(button);
    }
    labels.forEach((name, index) => { tabs[index].textContent = name; });
    mark();
  }
  function select(index, { focus = false, announce = true } = {}) {
    if (destroyed) return false;
    const next = Math.max(0, Math.min(configuration.tabCount - 1, Math.round(Number(index) || 0)));
    if (focus) tabs[next]?.focus();
    if (next === selected) return false;
    selected = next;
    peakStretch = 1;
    mark();
    kick();
    const name = names()[selected];
    if (announce) live.textContent = name;
    onChange?.(selected, name);
    return true;
  }
  function buildGlass() {
    const lensHeight = configuration.height * 1.25;
    const bezel = lensHeight * .27 * configuration.thickness / 100;
    glass.clear();
    glass.apply(lens, configuration.tabWidth, lensHeight, { bezel, scale: bezel * 2.5 * configuration.refraction / 100, mag: configuration.magnify / 100 });
  }
  function update(patch = {}) {
    if (destroyed) return;
    configuration = normalize({ ...configuration, ...patch });
    if (Object.hasOwn(patch, 'onChange')) onChange = patch.onChange;
    const set = (name, value) => root.style.setProperty('--gtb-' + name, value);
    set('count', String(configuration.tabCount));
    set('tab-width', configuration.tabWidth + 'px');
    set('height', configuration.height + 'px');
    set('font-size', configuration.fontSize + 'px');
    set('ink', configuration.labelColor);
    selected = Math.min(selected, configuration.tabCount - 1);
    // Settings changes place the lens at once rather than sliding it.
    x.x = target();
    x.v = 0;
    buildTabs();
    buildGlass();
    fit.measure();
    kick();
  }
  function reset() {
    if (destroyed) return;
    selected = 0;
    peakStretch = 1;
    live.textContent = '';
    mark();
    kick();
  }

  const events = new AbortController();
  row.addEventListener('click', event => {
    const index = tabs.indexOf(event.target.closest?.('.gtb-tab'));
    if (index >= 0) select(index);
  }, { signal: events.signal });
  // Arrow keys, Home and End move the selection and the focus together.
  row.addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target.closest?.('.gtb-tab'));
    if (index < 0) return;
    const count = tabs.length;
    const moves = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: count - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select((moves[event.key] + count) % count, { focus: true });
  }, { signal: events.signal });

  update();
  host.append(root);
  fit.measure();
  return {
    root, get button() { return tabs[selected]; }, ready: Promise.resolve(), update, select: index => select(index), reset, getState,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (frameId) view.cancelAnimationFrame(frameId);
      events.abort();
      fit.disconnect();
      glass.destroy();
      root.remove();
    },
  };
}
