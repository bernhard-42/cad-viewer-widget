// The license texts travel with the code they cover: the widget's own and those of
// the packages its bundles contain - three-cad-viewer (with its THIRD_PARTY_LICENSES
// for three.js, postprocessing and n8ao) and ocp-viewer-core. They go next to the
// npm package (js/, see "files" in package.json; npm takes LICENSE by itself) and
// into the labextension the wheel ships, so this runs after the labextension build.

const fs = require("fs");
const path = require("path");

const js = path.resolve(__dirname, "..");
const labextensionStatic = path.resolve(js, "../cad_viewer_widget/labextension/static");

const COPIES = [
  ["../LICENSE", "LICENSE"],
  ["node_modules/three-cad-viewer/LICENSE", "three-cad-viewer.LICENSE"],
  ["node_modules/three-cad-viewer/THIRD_PARTY_LICENSES", "three-cad-viewer.THIRD_PARTY_LICENSES"],
  ["node_modules/ocp-viewer-core/LICENSE", "ocp-viewer-core.LICENSE"],
];

for (const target of [js, labextensionStatic]) {
  fs.mkdirSync(target, { recursive: true });
  for (const [source, name] of COPIES) {
    fs.copyFileSync(path.resolve(js, source), path.join(target, name));
  }
}
console.log(`Licenses copied into ${js} and ${labextensionStatic}`);
