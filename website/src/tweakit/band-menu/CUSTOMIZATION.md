# Customize Band Menu

| Setting | Default | Effect |
| --- | --- | --- |
| `bandCount` | 5 | Shows from 2 to 6 bands, taken in order from the band names. |
| `band1` to `band6` | Work, Studio, Journal, Shop, Contact, About | The section names, up to 18 characters each. Each band fills an equal share of the height. |
| `numbers` | on | Shows a small 01, 02… before each name. |
| `menuName`, `closeName`, `backName` | Menu, Close menu, Back to menu | The names screen readers announce for the three round buttons. |
| `menuWidth` | 560 px | The widest the menu gets. On a phone it fills the screen; on wider hosts it stays centred at this width. |
| `size` | 125 % | Scales the buttons, numbers and the largest the names may grow. Names also shrink to fit their band. |
| `radius` | 28 px | Rounds the corners of the whole menu. 0 makes it square to the edges. |
| `color1` to `color6` | #ff5b3a, #ffb72b, #2fcf86, #3b8cff, #9b6bff, #ff5fa2 | The band colours. Text on each band turns dark or white by itself to stay readable. |
| `buttonColor` | #ffffff | The menu button icon on the empty backdrop. |
| `direction` | Alternating sides | Where the bands slide in from: alternating sides, all from the left or all from the right. |
| `speed` | 100 % | How fast the bands slide and grow. |
| `bounce` | 120 % | How far the bands overshoot before they settle. 0 stops them dead. |
| `stagger` | 75 ms | The delay between one band and the next as they slide in. |

The component fills its host: the empty backdrop is transparent until the menu opens. A chosen band grows into the section header and calls onSelect; showing that section's page is up to your code. Reduced motion swaps the states at once without the slide or the growth.
