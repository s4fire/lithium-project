import { normalize } from './configuration.js';

const SVG = 'http://www.w3.org/2000/svg';
const ICONS = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  back: 'M15 6l-6 6 6 6',
  chevron: 'M9 6l6 6-6 6',
};
const MAX_BANDS = 9;

function icon(doc, name) {
  const svg = doc.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = doc.createElementNS(SVG, 'path');
  path.setAttribute('d', ICONS[name]);
  svg.append(path);
  return svg;
}

// Dark text on light bands, white on dark ones (WCAG contrast against white).
function lightBand(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(byte => {
    const c = parseInt(byte, 16) / 255;
    return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
  });
  return 1.05 / (.2126 * r + .7152 * g + .0722 * b + .05) < 3;
}

export function mountBandMenu(host, options = {}) {
  const doc = host.ownerDocument, view = doc.defaultView;
  const motion = view.matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const signal = events.signal;
  let config = normalize(options);
  let onSelect = options?.onSelect, onOpenChange = options?.onOpenChange;
  let open = false, section = -1, destroyed = false;

  const button = (className, label) => {
    const node = doc.createElement('button');
    node.type = 'button';
    node.className = className;
    if (label) node.setAttribute('aria-label', label);
    return node;
  };
  const root = doc.createElement('div');
  root.className = 'band-menu';
  const lane = doc.createElement('div');
  lane.className = 'bm-lane';
  const toggle = button('bm-round bm-toggle');
  toggle.append(icon(doc, 'menu'));
  toggle.setAttribute('aria-expanded', 'false');
  const nav = doc.createElement('nav');
  nav.className = 'bm-nav';
  nav.id = 'band-menu-' + Math.random().toString(36).slice(2, 9);
  toggle.setAttribute('aria-controls', nav.id);
  const bandNumber = index => String(index + 1).padStart(2, '0');
  const bands = Array.from({ length: MAX_BANDS }, (_, index) => {
    const band = button('bm-band');
    band.dataset.index = String(index);
    band.style.setProperty('--i', String(index));
    const label = doc.createElement('span');
    label.className = 'bm-label';
    const number = doc.createElement('small');
    number.className = 'bm-number';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = bandNumber(index);
    const name = doc.createElement('span');
    name.className = 'bm-name';
    label.append(number, name);
    const chevron = icon(doc, 'chevron');
    chevron.classList.add('bm-chevron');
    band.append(label, chevron);
    nav.append(band);
    return band;
  });
  const closeButton = button('bm-round bm-close');
  closeButton.append(icon(doc, 'close'));
  const backButton = button('bm-round bm-back');
  backButton.append(icon(doc, 'back'));
  const status = doc.createElement('div');
  status.className = 'bm-status';
  status.setAttribute('role', 'status');
  lane.append(toggle, nav, closeButton, backButton);
  root.append(lane, status);
  host.append(root);

  const count = () => config.bandCount;
  const label = index => config['band' + (index + 1)];
  const visibleBands = () => bands.slice(0, count());

  function render() {
    root.toggleAttribute('data-open', open);
    root.toggleAttribute('data-section', section >= 0);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.inert = open;
    nav.inert = !open;
    closeButton.inert = !open || section >= 0;
    backButton.inert = section < 0;
    bands.forEach((band, index) => {
      const chosen = index === section;
      band.classList.toggle('bm-big', chosen);
      band.hidden = index >= count();
      band.inert = section >= 0;
      if (chosen) band.setAttribute('aria-current', 'page');
      else band.removeAttribute('aria-current');
    });
    if (section >= 0) root.style.setProperty('--bm-back-ink', `var(--bm-ink-${section})`);
  }
  function layout() {
    const height = lane.clientHeight || host.clientHeight || 600;
    const width = lane.clientWidth || host.clientWidth || 360;
    const k = config.size / 100;
    const bandHeight = height / count();
    root.style.setProperty('--bm-bh', bandHeight.toFixed(2) + 'px');
    // Names fit their band height and the menu width; the size setting is the most they grow.
    const longest = Math.max(...visibleBands().map((_, index) => Array.from(label(index)).length), 4);
    const text = Math.max(14, Math.min(40 * k, bandHeight * .42, (width - 110 * k) / (longest * .58)));
    root.style.setProperty('--bm-text', text.toFixed(2) + 'px');
    root.style.setProperty('--bm-grow', Math.min(1.3, (height * .2) / text, (width - 60 * k) / (text * longest * .6)).toFixed(3));
  }
  function apply() {
    const style = root.style;
    style.setProperty('--bm-k', String(config.size / 100));
    style.setProperty('--bm-width', config.menuWidth + 'px');
    style.setProperty('--bm-radius', config.radius + 'px');
    style.setProperty('--bm-n', String(count()));
    style.setProperty('--bm-speed', String(config.speed / 100));
    style.setProperty('--bm-over', (1 + .15 * config.bounce / 100).toFixed(3));
    style.setProperty('--bm-grow-over', (1 + .05 * config.bounce / 100).toFixed(3));
    style.setProperty('--bm-stagger', config.stagger + 'ms');
    style.setProperty('--bm-button', config.buttonColor);
    root.toggleAttribute('data-numbers', config.numbers);
    toggle.setAttribute('aria-label', config.menuName);
    closeButton.setAttribute('aria-label', config.closeName);
    backButton.setAttribute('aria-label', config.backName);
    nav.setAttribute('aria-label', config.menuName);
    bands.forEach((band, index) => {
      const colour = config['color' + (index + 1)];
      const ink = lightBand(colour) ? `color-mix(in srgb, ${colour} 10%, #000)` : '#ffffff';
      style.setProperty('--bm-ink-' + index, ink);
      band.style.setProperty('--c', colour);
      band.style.setProperty('--ink', ink);
      const side = config.direction === 'left' ? -1 : config.direction === 'right' ? 1 : index % 2 ? 1 : -1;
      band.style.setProperty('--s', String(side));
      band.style.setProperty('--o', String(count() - 1 - index));
      band.querySelector('.bm-name').textContent = label(index);
    });
    if (section >= count()) section = -1;
    render();
    layout();
  }
  const say = text => { status.textContent = text; };
  const focus = node => node.focus({ preventScroll: true });
  function setOpen(next, focusAfter = false) {
    if (destroyed || next === open) return;
    open = next;
    if (!open) section = -1;
    render();
    say(open ? config.menuName : '');
    if (typeof onOpenChange === 'function') onOpenChange({ open });
    if (focusAfter) focus(open ? bands[0] : toggle);
  }
  function select(index, focusAfter = false) {
    if (destroyed || index < 0 || index >= count()) return;
    if (!open) { open = true; if (typeof onOpenChange === 'function') onOpenChange({ open }); }
    section = index;
    render();
    say(label(index));
    if (typeof onSelect === 'function') onSelect({ index, label: label(index) });
    if (focusAfter) focus(backButton);
  }
  function back(focusAfter = false) {
    if (destroyed || section < 0) return;
    const was = section;
    section = -1;
    render();
    say(config.menuName);
    if (focusAfter) focus(bands[was]);
  }

  toggle.addEventListener('click', () => setOpen(true, true), { signal });
  closeButton.addEventListener('click', () => setOpen(false, true), { signal });
  backButton.addEventListener('click', () => back(true), { signal });
  bands.forEach((band, index) => band.addEventListener('click', () => {
    if (open && section < 0) select(index, true);
  }, { signal }));
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      if (section >= 0) back(true); else setOpen(false, true);
      return;
    }
    const list = visibleBands();
    const at = list.indexOf(doc.activeElement);
    if (at < 0 || section >= 0) return;
    const next = { ArrowDown: (at + 1) % list.length, ArrowUp: (at + list.length - 1) % list.length, Home: 0, End: list.length - 1 }[event.key];
    if (next !== undefined) { event.preventDefault(); focus(list[next]); }
  }, { signal });
  const syncMotion = () => root.toggleAttribute('data-still', motion.matches);
  motion.addEventListener('change', syncMotion, { signal });
  syncMotion();
  const resize = typeof view.ResizeObserver === 'function' ? new view.ResizeObserver(() => { if (!destroyed) layout(); }) : null;
  resize?.observe(lane);
  apply();

  function getState() {
    return { configuration: { ...config }, open, section, label: section >= 0 ? label(section) : '', count: count(),
      bandNumbers: bands.map((_, index) => bandNumber(index)), destroyed };
  }
  return {
    root, ready: Promise.resolve(),
    update(next = {}) {
      if (destroyed) return;
      config = normalize({ ...config, ...next });
      if (next && Object.hasOwn(next, 'onSelect')) onSelect = next.onSelect;
      if (next && Object.hasOwn(next, 'onOpenChange')) onOpenChange = next.onOpenChange;
      apply();
    },
    open: () => setOpen(true),
    close: () => setOpen(false),
    select: index => select(Number(index)),
    back: () => back(),
    reset() {
      if (destroyed) return;
      open = false;
      section = -1;
      say('');
      render();
    },
    getState,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      events.abort();
      resize?.disconnect();
      root.remove();
    },
  };
}
