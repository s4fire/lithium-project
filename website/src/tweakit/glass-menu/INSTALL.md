# Install Glass Menu for Vanilla

Keep this asset folder intact so relative runtime and dependency paths continue to resolve. The surrounding Example website HTML, CSS and JavaScript are not included.

Read \`README.md\` and \`CUSTOMIZATION.md\` for supported options, sizing, fallbacks and lifecycle.

## Vanilla setup

Load \`src/styles.css\` once, then import the canonical mount function from \`src/glass-menu.js\`:

\`\`\`js
import { mountGlassMenu } from "./src/glass-menu.js";
import options from "./glass-menu.options.js";

const root = document.querySelector("[data-asset]");
const controller = mountGlassMenu(root, options);

// Later: controller.update(nextOptions);
// Teardown: controller.destroy();
\`\`\`

Use a stylesheet import or a \`<link>\` that points to \`src/styles.css\`.

## Package boundary

See \`WEBSITE-USE.md\` for permission to use, modify and reuse this item in personal, commercial and client websites. Bundled third-party software remains under its own license; retain applicable notices. See \`THIRD_PARTY_NOTICES.md\`.
