// Customized Glass Press. Use with package 0.1.0-prototype.1.
import { configurationContract as contract } from "./src/configuration.js";
const saved = {
  "mediaProvenance": [],
  "assetId": "glass-press",
  "assetVersion": "0.1.0-prototype.1",
  "configurationSchemaVersion": 1,
  "values": {
    "schemaVersion": 1,
    "label": "GITHUB",
    "width": 87,
    "height": 31,
    "fontSize": 11,
    "thickness": 200,
    "refraction": 200,
    "tintColor": "#10122a",
    "tintAmount": 6,
    "labelColor": "#ffffff",
    "swell": 100,
    "squash": 100,
    "wobble": 100
  }
};
if (saved.assetId !== contract.templateId || saved.configurationSchemaVersion !== contract.schemaVersion) throw new Error("Settings do not match this asset configuration contract.");
const values = contract.normalize(saved.values);
if (JSON.stringify(values) !== JSON.stringify(saved.values)) throw new Error("Settings are invalid for this package. Export them again.");
export default contract.toRuntimeOptions(values);
