export const defaults = Object.freeze({
  schemaVersion: 1, bandCount: 9,
  band1: 'App & Benchmarks', band2: 'Codebase Research', band3: 'Performance Profiling',
  band4: 'Original Optimisation', band5: 'Language Port', band6: 'Architecture Redesign',
  band7: 'Feature Expansion', band8: 'Testing', band9: 'Final Rebrand',
  numbers: true, menuName: 'Menu', closeName: 'Close menu', backName: 'Back to menu', menuWidth: 560,
  size: 125, radius: 28,
  color1: '#007f99', color2: '#2457c5', color3: '#6842b8', color4: '#2877a8', color5: '#4936a0',
  color6: '#007f70', color7: '#176ead', color8: '#3c4fb5', color9: '#8a3f9e',
  buttonColor: '#ffffff', direction: 'alternate', speed: 100, bounce: 120,
  stagger: 75,
});

const range = (key, label, min, max, step, unit) => ({
  key, label, type: 'range', min, max, step, unit, numberInput: true,
  ...(unit === 'px' ? { editorCategory: 'layout' } : {}),
});
const groups = [
  { id: 'content', title: 'Content', level: 'simple', fields: [
    range('bandCount', 'Number of bands', 2, 9, 1, ''),
    { key: 'band1', label: 'Band 1', type: 'text', maxLength: 26 },
    { key: 'band2', label: 'Band 2', type: 'text', maxLength: 26 },
    { key: 'band3', label: 'Band 3', type: 'text', maxLength: 26 },
    { key: 'band4', label: 'Band 4', type: 'text', maxLength: 26 },
    { key: 'band5', label: 'Band 5', type: 'text', maxLength: 26 },
    { key: 'band6', label: 'Band 6', type: 'text', maxLength: 26 },
    { key: 'band7', label: 'Band 7', type: 'text', maxLength: 26 },
    { key: 'band8', label: 'Band 8', type: 'text', maxLength: 26 },
    { key: 'band9', label: 'Band 9', type: 'text', maxLength: 26 },
    { key: 'numbers', label: 'Show numbers', type: 'toggle' },
    { key: 'menuName', label: 'Menu button name', type: 'text', maxLength: 24 },
    { key: 'closeName', label: 'Close button name', type: 'text', maxLength: 24 },
    { key: 'backName', label: 'Back button name', type: 'text', maxLength: 24 },
  ] },
  { id: 'shape', title: 'Shape', level: 'simple', fields: [
    range('menuWidth', 'Menu width', 280, 1200, 1, 'px'),
    range('size', 'Size', 60, 200, 1, '%'),
    range('radius', 'Corner radius', 0, 60, 1, 'px'),
  ] },
  { id: 'colors', title: 'Colours', level: 'simple', fields: [
    { key: 'color1', label: 'Band 1 colour', type: 'color' },
    { key: 'color2', label: 'Band 2 colour', type: 'color' },
    { key: 'color3', label: 'Band 3 colour', type: 'color' },
    { key: 'color4', label: 'Band 4 colour', type: 'color' },
    { key: 'color5', label: 'Band 5 colour', type: 'color' },
    { key: 'color6', label: 'Band 6 colour', type: 'color' },
    { key: 'color7', label: 'Band 7 colour', type: 'color' },
    { key: 'color8', label: 'Band 8 colour', type: 'color' },
    { key: 'color9', label: 'Band 9 colour', type: 'color' },
    { key: 'buttonColor', label: 'Button colour', type: 'color' },
  ] },
  { id: 'motion', title: 'Motion', level: 'simple', fields: [
    { key: 'direction', label: 'Slide in from', type: 'select', options: [{ value: 'alternate', label: 'Alternating sides' }, { value: 'left', label: 'Left' }, { value: 'right', label: 'Right' }] },
    range('speed', 'Speed', 40, 200, 1, '%'),
    range('bounce', 'Bounce', 0, 200, 1, '%'),
    range('stagger', 'Stagger', 0, 200, 1, 'ms'),
  ] },
];

export function normalize(input = {}) {
  const result = { ...defaults };
  for (const field of groups.flatMap(group => group.fields)) {
    const { key, type, min, max, step } = field;
    const value = input?.[key];
    if (type === 'range' && (typeof value === 'number' || typeof value === 'string' && value.trim())) {
      const number = Number(value);
      if (Number.isFinite(number)) result[key] = Number((Math.round(Math.max(min, Math.min(max, number)) / step) * step).toFixed(2));
    } else if (type === 'color' && typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)) {
      result[key] = value.toLowerCase();
    } else if (type === 'toggle' && typeof value === 'boolean') {
      result[key] = value;
    } else if (type === 'select' && field.options.some(option => option.value === value)) {
      result[key] = value;
    } else if (type === 'text' && typeof value === 'string') {
      result[key] = Array.from(value.replace(/[\u0000-\u001f\u007f]/g, '').trim()).slice(0, field.maxLength).join('') || defaults[key];
    }
  }
  return result;
}

export const configurationContract = Object.freeze({
  schemaVersion: 1, templateId: 'band-menu', title: 'Band Menu',
  defaults, normalize, toRuntimeOptions: normalize, groups, editorGroups: groups,
  presetPreservedFields: ['band1', 'band2', 'band3', 'band4', 'band5', 'band6', 'band7', 'band8', 'band9', 'menuName', 'closeName', 'backName'], actions: [], presets: [],
});
