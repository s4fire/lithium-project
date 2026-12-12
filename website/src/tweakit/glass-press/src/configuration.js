export const defaults = Object.freeze({
  schemaVersion: 1, label: 'Get started', width: 374, height: 119, fontSize: 32,
  thickness: 100, refraction: 100, tintColor: '#10122a', tintAmount: 25, labelColor: '#ffffff',
  swell: 100, squash: 100, wobble: 100,
});
const range = (key, label, min, max, step, unit) => ({
  key, label, type: 'range', min, max, step, unit, numberInput: true,
  ...(unit === 'px' ? { editorCategory: 'layout' } : {}),
});
const groups = [
  { id: 'labels', title: 'Labels', level: 'simple', fields: [{ key: 'label', label: 'Button label', type: 'text', maxLength: 28 }] },
  { id: 'shape', title: 'Shape', level: 'simple', fields: [range('width', 'Button width', 180, 520, 1, 'px'), range('height', 'Button height', 56, 180, 1, 'px'), range('fontSize', 'Text size', 14, 56, 1, 'px')] },
  { id: 'glass', title: 'Glass', level: 'simple', fields: [range('thickness', 'Glass thickness', 30, 200, 1, '%'), range('refraction', 'Refraction strength', 0, 200, 1, '%'), { key: 'tintColor', label: 'Glass tint', type: 'color' }, range('tintAmount', 'Tint strength', 0, 80, 1, '%')] },
  { id: 'colors', title: 'Colours', level: 'simple', fields: [{ key: 'labelColor', label: 'Label colour', type: 'color' }] },
  { id: 'motion', title: 'Motion', level: 'simple', fields: [range('swell', 'Swell toward the pointer', 0, 200, 1, '%'), range('squash', 'Press squash', 0, 200, 1, '%'), range('wobble', 'Wobble', 25, 200, 1, '%')] },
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
  schemaVersion: 1, templateId: 'glass-press', title: 'Glass Press',
  defaults, normalize, toRuntimeOptions: normalize, groups, editorGroups: groups,
  presetPreservedFields: ['label'], actions: [], presets: [],
});
