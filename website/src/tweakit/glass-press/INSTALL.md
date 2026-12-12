# Install Glass Press for Vanilla

This asset is mounted by `GitHubGlassButton.tsx` in the Lithium header. Keep the package files together so the relative runtime and configuration imports continue to resolve.

The component loads `src/styles.css`, imports `mountGlassPress` from `src/glass-press.js`, and imports the saved values from `glass-press.options.js`. The controller is destroyed on component unmount.

The supplied package has no host dependencies. It uses a native button, supports pointer and keyboard activation, respects reduced motion (including preference changes), and provides a cleanup method.
