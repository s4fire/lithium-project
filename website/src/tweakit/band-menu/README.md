# Band Menu

A full-screen menu made of colour bands. Tap the round menu button and the bands slide in from alternating sides one after another with a springy overshoot. Tap a band and it grows to fill the screen, its name scaling up as it becomes that section's header; Back shrinks it into its slot and Close slides every band away again. The preview opens nothing.

Load `src/styles.css` and mount the component in a host element. It fills the host, so give the host the size of the screen or area the menu should cover, usually a fixed layer over the page.

```js
import { mountBandMenu } from './src/band-menu.js';

const menu = mountBandMenu(document.querySelector('#site-menu'), {
  bandCount: 4,
  band1: 'Work', band2: 'Studio', band3: 'Journal', band4: 'Contact',
  onSelect({ index, label }) {
    showSection(label);
  },
  onOpenChange({ open }) {
    document.body.classList.toggle('menu-open', open);
  },
});
await menu.ready;
```

`onSelect` runs when a band grows into the header, with its position and name; loading or showing that section is up to your code, and the component navigates nowhere. `onOpenChange` runs when the menu opens or closes.

The menu button, the bands, Close and Back are native buttons, so Tab, Enter and Space work. Opening moves focus to the first band; Up, Down, Home and End move between bands; Escape goes back from a section and then closes the menu, returning focus to the button that opened it. A polite status region announces the chosen section. Text on each band turns dark or white by itself to stay readable on its colour. Reduced motion swaps the states at once.

`open()`, `close()`, `select(index)` and `back()` drive the menu from code. `getState()` returns `open`, `section` (the grown band, or -1), `label` and `count`. `update(partialOptions)` restyles it and keeps its state; `update({ onSelect })` replaces a handler. `reset()` closes it without calling handlers, and `destroy()` removes it.

For React and Next.js, import `BandMenu` from `adapters/react/BandMenu.js` and load the same stylesheet. Pass `onSelect` and `onOpenChange` as props and the settings as `options`. In Next.js provide the callbacks from a client component. The ref exposes `open()`, `close()`, `select()`, `back()`, `reset()` and `getState()`.
