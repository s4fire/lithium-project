# Glass Menu

A sort pill made of clear glass. Press it and the glass pours downward into a menu, the options dropping in one after another while the backdrop refracts through the growing glass. Pick an option and the menu drains back up into the pill, which now shows your choice.

Load \`src/styles.css\` and mount the component in a host element.

\`\`\`js
import { mountGlassMenu } from './src/glass-menu.js';

const menu = mountGlassMenu(document.querySelector('#sort'), {
  label: 'Sort:',
  optionCount: 3,
  option1: 'Newest', option2: 'Oldest', option3: 'Popular',
  onSelect(value, index) {
    sortProducts(index);
  },
});
\`\`\`

The pill is a native \`<button>\` with menu button semantics: Enter, Space or Arrow Down open the menu on the chosen option and Arrow Up opens it on the last one. Inside the menu the arrow keys, Home, End and the first letter of an option move between options, Enter or Space picks one, and Escape closes the menu and returns focus to the pill. Clicking outside or tabbing away closes it. The options are \`menuitemradio\` items with the chosen one checked, and each choice is announced politely.

\`onSelect(value, index)\` runs with the option name and its zero-based position. \`open()\`, \`close()\`, \`select(index)\` and \`reset()\` drive it from code, and \`getState()\` returns \`open\`, \`index\`, \`value\`, the current glass \`height\`, \`closedHeight\`, \`openHeight\` and whether it has \`settled\`. \`ready\` resolves once the refraction for every height of the pour has been prepared. Changing settings with \`update(partialOptions)\` keeps focus; \`update({ onSelect })\` replaces the handler. \`destroy()\` stops the animation and removes the component and its filters.

The glass bends its backdrop with SVG displacement filters, one per height step of the pour, prepared in small batches after mounting. Chromium browsers draw the refraction; Safari and Firefox show the same menu as clear frosted glass. The backdrop is part of the component so the glass always has something to bend.
