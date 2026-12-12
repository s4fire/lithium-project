import { normalize } from './configuration.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
let glassCount = 0;
const bendsBackdrop = () => Boolean(globalThis.navigator?.userAgentData?.brands?.some(brand => /Chromium/.test(brand.brand)));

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
    clear() { made.clear(); defs.replaceChildren(); },
    destroy() { made.clear(); defs.remove(); },
  };
}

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

export function mountGlassPress(host, options = {}) {
  if (!host || host.nodeType !== 1) throw new TypeError('Glass Press requires a host element.');
  const doc = host.ownerDocument;
  const view = doc.defaultView ?? globalThis;
  const root = doc.createElement('div');
  root.className = 'glass-press';
  root.innerHTML = `<div class="gpr-frame"><div class="gpr-scene">
    <button type="button" class="gpr-glass"><span class="gpr-label"></span></button>
  </div></div>`;
  const frame = root.querySelector('.gpr-frame');
  const scene = root.querySelector('.gpr-scene');
  const button = root.querySelector('button');
  const label = root.querySelector('.gpr-label');
  const glass = createGlass(root, 'gpr');
  const fit = fitScene(root, frame, scene);
  const reduced = view.matchMedia?.('(prefers-reduced-motion: reduce)');
  let configuration = normalize(options);
  let onPress = options?.onPress;
  let destroyed = false;
  let pointer = null;
  let pressed = false;
  let presses = 0;
  let frameId = 0;
  let last = 0;
  const shape = { sx: { x: 1, v: 0 }, sy: { x: 1, v: 0 }, tx: { x: 0, v: 0 }, ty: { x: 0, v: 0 } };
  const getState = () => ({
    ready: !destroyed, hovering: Boolean(pointer), pressed, presses,
    stretchX: Number(shape.sx.x.toFixed(4)), stretchY: Number(shape.sy.x.toFixed(4)),
    refraction: glass.refracts ? 'bend' : 'blur', configuration: { ...configuration },
  });
  function targets() {
    const swell = configuration.swell / 100;
    const target = { sx: 1, sy: 1, tx: 0, ty: 0 };
    if (pointer) {
      const dx = Math.max(-1.4, Math.min(1.4, pointer.x / (configuration.width / 2)));
      const dy = Math.max(-1.4, Math.min(1.4, pointer.y / (configuration.height / 2)));
      target.sx = 1 + Math.abs(dx) * .07 * swell;
      target.sy = 1 + Math.abs(dy) * .1 * swell;
      target.tx = dx * configuration.width * .032 * swell;
      target.ty = dy * configuration.height * .058 * swell;
    }
    if (pressed) {
      const squash = configuration.squash / 100;
      target.sx = 1 + .1 * squash;
      target.sy = 1 - .18 * squash;
    }
    return target;
  }
  function paint() {
    button.style.setProperty('--gpr-sx', shape.sx.x.toFixed(4));
    button.style.setProperty('--gpr-sy', shape.sy.x.toFixed(4));
    button.style.setProperty('--gpr-tx', shape.tx.x.toFixed(2) + 'px');
    button.style.setProperty('--gpr-ty', shape.ty.x.toFixed(2) + 'px');
  }
  function tick(now) {
    frameId = 0;
    const dt = last ? Math.min(.05, Math.max(0, (now - last) / 1000)) : 1 / 60;
    last = now;
    const target = targets();
    const damping = 11 * 100 / configuration.wobble;
    let moving = false;
    for (const [key, spring] of Object.entries(shape)) {
      if (reduced?.matches) {
        spring.x = target[key];
        spring.v = 0;
        continue;
      }
      spring.v += ((target[key] - spring.x) * 260 - spring.v * damping) * dt;
      spring.x += spring.v * dt;
      if (Math.abs(spring.v) > .002 || Math.abs(target[key] - spring.x) > .0005) moving = true;
    }
    paint();
    if (moving) frameId = view.requestAnimationFrame(tick);
    else last = 0;
  }
  function kick() {
    if (!frameId && !destroyed) frameId = view.requestAnimationFrame(tick);
  }
  function buildGlass() {
    const bezel = configuration.height * .25 * configuration.thickness / 100;
    glass.clear();
    glass.apply(button, configuration.width, configuration.height, { bezel, scale: bezel * 2.6 * configuration.refraction / 100, mag: 1.08 });
  }
  function render() { label.textContent = configuration.label; }
  function update(patch = {}) {
    if (destroyed) return;
    configuration = normalize({ ...configuration, ...patch });
    if (Object.hasOwn(patch, 'onPress')) onPress = patch.onPress;
    const set = (name, value) => root.style.setProperty('--gpr-' + name, value);
    set('width', configuration.width + 'px');
    set('height', configuration.height + 'px');
    set('font-size', configuration.fontSize + 'px');
    set('ink', configuration.labelColor);
    set('tint', `color-mix(in srgb, ${configuration.tintColor} ${configuration.tintAmount}%, transparent)`);
    render();
    buildGlass();
    fit.measure();
    kick();
  }
  function reset() {
    if (destroyed) return;
    pointer = null;
    pressed = false;
    presses = 0;
    for (const spring of Object.values(shape)) spring.v = 0;
    kick();
  }
  const events = new AbortController();
  const listen = (target, type, handler) => target.addEventListener(type, handler, { signal: events.signal });
  if (reduced) listen(reduced, 'change', () => kick());
  const track = event => {
    const box = scene.getBoundingClientRect();
    const scale = fit.scale || 1;
    pointer = {
      x: (event.clientX - box.left) / scale - scene.offsetWidth / 2,
      y: (event.clientY - box.top) / scale - scene.offsetHeight / 2,
    };
    kick();
  };
  listen(button, 'pointerenter', track);
  listen(button, 'pointermove', track);
  listen(button, 'pointerleave', () => { pointer = null; pressed = false; kick(); });
  listen(button, 'pointerdown', event => { if (event.button) return; pressed = true; kick(); });
  const lift = () => { if (!pressed) return; pressed = false; kick(); };
  listen(button, 'pointerup', lift);
  listen(button, 'pointercancel', lift);
  listen(button, 'keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) {
      pressed = true;
      kick();
      if (event.key === 'Enter') view.setTimeout(lift, 140);
    }
  });
  listen(button, 'keyup', event => { if (event.key === ' ' || event.key === 'Enter') lift(); });
  listen(button, 'blur', lift);
  listen(button, 'click', () => { presses += 1; onPress?.(); });
  update();
  host.append(root);
  fit.measure();
  return {
    root, button, ready: Promise.resolve(), update, reset, getState,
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
