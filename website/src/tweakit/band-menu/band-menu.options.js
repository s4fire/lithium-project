// Customized Band Menu. Use with package 0.1.0-prototype.1.
import { configurationContract as contract } from "./src/configuration.js";

const saved = {
  "mediaProvenance": [],
  "assetId": "band-menu",
  "assetVersion": "0.1.0-prototype.1",
  "configurationSchemaVersion": 1,
  "values": {
    "schemaVersion": 1,
    "bandCount": 9,
    "band1": "App & Benchmarks",
    "band2": "Codebase Research",
    "band3": "Performance Profiling",
    "band4": "Original Optimisation",
    "band5": "Language Port",
    "band6": "Architecture Redesign",
    "band7": "Feature Expansion",
    "band8": "Testing",
    "band9": "Final Rebrand",
    "numbers": true,
    "menuName": "Menu",
    "closeName": "Close menu",
    "backName": "Back to menu",
    "menuWidth": 560,
    "size": 125,
    "radius": 28,
    "color1": "#0b0f14",
    "color2": "#111722",
    "color3": "#192331",
    "color4": "#00d9ff",
    "color5": "#65e7ff",
    "color6": "#8055f6",
    "color7": "#a78bfa",
    "color8": "#f4f7fb",
    "color9": "#a6b2c2",
    "buttonColor": "#ffffff",
    "direction": "alternate",
    "speed": 100,
    "bounce": 120,
    "stagger": 75
  }
};
if (saved.assetId !== contract.templateId || saved.configurationSchemaVersion !== contract.schemaVersion) throw new Error("Settings do not match this asset configuration contract.");
const values = contract.normalize(saved.values);
if (JSON.stringify(values) !== JSON.stringify(saved.values)) throw new Error("Settings are invalid for this package. Export them again.");
export default contract.toRuntimeOptions(values);
