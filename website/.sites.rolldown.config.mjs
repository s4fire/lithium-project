// Temporary: bundles the nitro cloudflare worker into one file for the Sites preview deploy.
import { fileURLToPath } from "node:url";

const at = (p) => fileURLToPath(new URL(p, import.meta.url));

export default {
  input: at("./.output/server/index.mjs"),
  platform: "node",
  output: {
    file: at("./.output/worker.js"),
    format: "esm",
    codeSplitting: false,
  },
};
