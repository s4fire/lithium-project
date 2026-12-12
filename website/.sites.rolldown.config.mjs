// Temporary: bundles the nitro vercel worker into one file for the Sites preview deploy.
import { fileURLToPath } from "node:url";

const at = (p) => fileURLToPath(new URL(p, import.meta.url));

export default {
  input: at("./.vercel/output/functions/__server.func/index.mjs"),
  platform: "node",
  output: {
    file: at("./sites-build/index.js"),
    format: "esm",
    codeSplitting: false,
  },
};