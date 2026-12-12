import { normalize } from './configuration.js';

// Keep the selected label crisp: the lens is a visual overlay, not a backdrop filter.
// Its translucent fill, highlights, rim and spring animation remain in the stylesheet.
function createGlass() {
  return {
    refracts: false,
    apply(element) {
      element.style.backdropFilter = 'none';
      element.style.webkitBackdropFilter = 'none';
    },
    clear() {},
    destroy() {},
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
    refraction: 'off', configuration: { ...configuration },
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
