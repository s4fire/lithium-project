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
    "color1": "#007f99",
    "color2": "#2457c5",
    "color3": "#6842b8",
    "color4": "#2877a8",
    "color5": "#4936a0",
    "color6": "#007f70",
    "color7": "#176ead",
    "color8": "#3c4fb5",
    "color9": "#8a3f9e",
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
