# Glass Tabs

A row of two to six tabs, with a clear translucent glass lens resting on the chosen tab. The selected label stays crisp and readable. Pick another tab and the lens slides over, stretching long in the direction it travels, then settles round with a small wobble. The preview changes no content.

Load `src/styles.css` and mount the component in a host element. The component scales down to fit narrow hosts.

```js
import { mountGlassTabs } from './src/glass-tabs.js';

const tabs = mountGlassTabs(document.querySelector('#range'), {
  tabCount: 3,
  tab1: 'Day', tab2: 'Week', tab3: 'Month',
  onChange(index, name) {
    showRange(name);
  },
});
```

The tabs are native buttons in a tab list. Each name is the accessible name of its tab, only the chosen tab is in the tab order, and the Left and Right arrow keys, Home and End move the choice and the focus together. Each change is announced politely and calls `onChange(index, name)` with the zero-based position and the tab name.

`select(index)` chooses a tab from your own code. `getState()` returns `selected`, `selectedLabel`, `tabCount`, `moving` while the lens travels, the current `stretch` of the lens, `peakStretch` since the last change, and `refraction`: `off`; the lens never filters or distorts the text or backdrop. `update(partialOptions)` changes settings and keeps the chosen tab when it still exists; `update({ onChange })` replaces the handler. `reset()` returns to the first tab without calling `onChange`. `destroy()` stops the animation and removes the component with its filters.

The lens uses a translucent fill, rim lights and a moving spring animation without a backdrop filter, keeping the selected text sharp across browsers.

For React and Next.js, import `GlassTabs` from `adapters/react/GlassTabs.js` and load the same stylesheet. Pass `onChange` as a prop and the tab names and visual settings as `options`. In Next.js provide the callback from a client component. The ref exposes `select(index)`, `reset()` and `getState()`.
