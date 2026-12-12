export const defaults = Object.freeze({
  schemaVersion: 1, label: 'Sort:', optionCount: 4, option1: 'Newest', option2: 'Oldest', option3: 'Popular',
  option4: 'Price, low to high', option5: 'Price, high to low', option6: 'Top rated', menuWidth: 300, fontSize: 25,
  thickness: 100, refraction: 100, magnify: 112,
  textColor: '#ffffff', speed: 100, wobble: 100,
});

const range = (key, label, min, max, step, unit) => ({
  key, label, type: 'range', min, max, step, unit, numberInput: true,
  ...(unit === 'px' ? { editorCategory: 'layout' } : {}),
});
const groups = [
  { id: 'content', title: 'Content', level: 'simple', fields: [
    { key: 'label', label: 'Menu label', type: 'text', maxLength: 16 },
    range('optionCount', 'Number of options', 1, 6, 1, ''),
    { key: 'option1', label: 'Option 1', type: 'text', maxLength: 24 },
    { key: 'option2', label: 'Option 2', type: 'text', maxLength: 24 },
    { key: 'option3', label: 'Option 3', type: 'text', maxLength: 24 },
    { key: 'option4', label: 'Option 4', type: 'text', maxLength: 24 },
    { key: 'option5', label: 'Option 5', type: 'text', maxLength: 24 },
    { key: 'option6', label: 'Option 6', type: 'text', maxLength: 24 },
  ] },
  { id: 'shape', title: 'Shape', level: 'simple', fields: [
    range('menuWidth', 'Menu width', 180, 480, 1, 'px'),
    range('fontSize', 'Text size', 12, 40, 1, 'px'),
  ] },
  { id: 'glass', title: 'Glass', level: 'simple', fields: [
    range('thickness', 'Glass thickness', 30, 200, 1, '%'),
    range('refraction', 'Refraction strength', 0, 200, 1, '%'),
    range('magnify', 'Magnification', 100, 150, 1, '%'),
  ] },
  { id: 'colors', title: 'Colours', level: 'simple', fields: [
    { key: 'textColor', label: 'Text colour', type: 'color' },
  ] },
  { id: 'motion', title: 'Motion', level: 'simple', fields: [
    range('speed', 'Pour speed', 40, 200, 1, '%'),
    range('wobble', 'Wobble', 0, 200, 1, '%'),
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
    } else if (type === 'select' && field.options.some(option => option.value === value)) {
      result[key] = value;
    } else if (type === 'text' && typeof value === 'string') {
      result[key] = Array.from(value.replace(/[\u0000-\u001f\u007f]/g, '').trim()).slice(0, field.maxLength).join('') || defaults[key];
    }
  }
  return result;
}

export const configurationContract = Object.freeze({
  schemaVersion: 1, templateId: 'glass-menu', title: 'Glass Menu',
  defaults, normalize, toRuntimeOptions: normalize, groups, editorGroups: groups,
  presetPreservedFields: ['label', 'option1', 'option2', 'option3', 'option4', 'option5', 'option6'], actions: [], presets: [],
});
