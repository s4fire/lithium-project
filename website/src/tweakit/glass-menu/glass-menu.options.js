// Customized Glass Menu. Use with package 0.1.0-prototype.1.
import { configurationContract as contract } from "./src/configuration.js";

const saved = {
  "mediaProvenance": [],
  "assetId": "glass-menu",
  "assetVersion": "0.1.0-prototype.1",
  "configurationSchemaVersion": 1,
  "values": {
    "schemaVersion": 1,
    "label": "Apps:",
    "optionCount": 1,
    "option1": "Media player",
    "option2": "Task Manager",
    "option3": "Windows search",
    "option4": "Windows search",
    "option5": "Price, high to low",
    "option6": "Top rated",
    "menuWidth": 375,
    "fontSize": 25,
    "thickness": 100,
    "refraction": 122,
    "magnify": 135,
    "textColor": "#ffffff",
    "speed": 140,
    "wobble": 150
  }
};
if (saved.assetId !== contract.templateId || saved.configurationSchemaVersion !== contract.schemaVersion) throw new Error("Settings do not match this asset configuration contract.");
const values = contract.normalize(saved.values);
if (JSON.stringify(values) !== JSON.stringify(saved.values)) throw new Error("Settings are invalid for this package. Export them again.");
export default contract.toRuntimeOptions(values);
