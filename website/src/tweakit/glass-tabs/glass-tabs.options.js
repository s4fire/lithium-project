// Customized Glass Tabs. Use with package 0.1.0-prototype.1.
import { configurationContract as contract } from "./src/configuration.js";

const saved = {
  "mediaProvenance": [],
  "assetId": "glass-tabs",
  "assetVersion": "0.1.0-prototype.1",
  "configurationSchemaVersion": 1,
  "values": {
    "schemaVersion": 1,
    "tabCount": 5,
    "tab1": "Philosophy",
    "tab2": "Workflow",
    "tab3": "Lab",
    "tab4": "Engine",
    "tab5": "Status",
    "tab6": "All time",
    "tabWidth": 66,
    "height": 28,
    "fontSize": 10,
    "thickness": 100,
    "refraction": 100,
    "magnify": 125,
    "labelColor": "#ffffff",
    "speed": 100,
    "stretch": 100
  }
};
if (saved.assetId !== contract.templateId || saved.configurationSchemaVersion !== contract.schemaVersion) throw new Error("Settings do not match this asset configuration contract.");
const values = contract.normalize(saved.values);
if (JSON.stringify(values) !== JSON.stringify(saved.values)) throw new Error("Settings are invalid for this package. Export them again.");
export default contract.toRuntimeOptions(values);
