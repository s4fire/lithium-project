export const defaults = Object.freeze({
  schemaVersion: 1, tabCount: 4, tab1: 'Day', tab2: 'Week', tab3: 'Month', tab4: 'Year', tab5: 'Quarter',
  tab6: 'All time', tabWidth: 136, height: 82, fontSize: 26, thickness: 100, refraction: 100, magnify: 125,
  labelColor: '#ffffff', speed: 100, stretch: 100,
});

const range = (key, label, min, max, step, unit) => ({
  key, label, type: 'range', min, max, step, unit, numberInput: true,
  ...(unit === 'px' ? { editorCategory: 'layout' } : {}),
});
const groups = [
  { id: 'tabs', title: 'Tabs', level: 'simple', fields: [
    range('tabCount', 'Number of tabs', 2, 6, 1, ''),
    { key: 'tab1', label: 'Tab 1', type: 'text', maxLength: 16 },
    { key: 'tab2', label: 'Tab 2', type: 'text', maxLength: 16 },
    { key: 'tab3', label: 'Tab 3', type: 'text', maxLength: 16 },
    { key: 'tab4', label: 'Tab 4', type: 'text', maxLength: 16 },
    { key: 'tab5', label: 'Tab 5', type: 'text', maxLength: 16 },
    { key: 'tab6', label: 'Tab 6', type: 'text', maxLength: 16 },
  ] },
  { id: 'shape', title: 'Shape', level: 'simple', fields: [
    range('tabWidth', 'Tab width', 30, 220, 1, 'px'),
    range('height', 'Bar height', 16, 120, 1, 'px'),
    range('fontSize', 'Text size', 6, 44, 1, 'px'),
  ] },
  { id: 'glass', title: 'Glass', level: 'simple', fields: [
    range('thickness', 'Glass thickness', 30, 200, 1, '%'),
    range('refraction', 'Refraction strength', 0, 200, 1, '%'),
    range('magnify', 'Magnification', 100, 170, 1, '%'),
  ] },
  { id: 'colors', title: 'Colours', level: 'simple', fields: [
    { key: 'labelColor', label: 'Label colour', type: 'color' },
  ] },
  { id: 'motion', title: 'Motion', level: 'simple', fields: [
    range('speed', 'Travel speed', 40, 200, 1, '%'),
    range('stretch', 'Stretch', 0, 200, 1, '%'),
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
    } else if (type === 'text' && typeof value === 'string') {
      result[key] = Array.from(value.replace(/[\u0000-\u001f\u007f]/g, '').trim()).slice(0, field.maxLength).join('') || defaults[key];
    }
  }
  return result;
}

export const configurationContract = Object.freeze({
  schemaVersion: 1, templateId: 'glass-tabs', title: 'Glass Tabs',
  defaults, normalize, toRuntimeOptions: normalize, groups, editorGroups: groups,
  presetPreservedFields: ['tab1', 'tab2', 'tab3', 'tab4', 'tab5', 'tab6'], actions: [], presets: [],
});
