import fs from "node:fs";
import path from "node:path";
const inputRoot = fs.existsSync(path.resolve(".text-to-ui/compiled/page-blueprint.json")) ? ".text-to-ui/compiled" : ".";
const required = ["index.coremail.html", "html-page-manifest.json", ...["page-bindings.json", "page-blueprint.json", "page-content-recipes.json"].map(file => path.join(inputRoot, file))];
const missing = required.filter((file) => !fs.existsSync(path.resolve(file)));
if (missing.length) { console.error(JSON.stringify({ status: "blocked", gate: "generated-artifacts", missing }, null, 2)); process.exit(1); }
console.log(JSON.stringify({ status: "preflight-ready", message: "Artifact inputs are complete. This command does not start a browser or replace verify-fast-preview runtime evidence." }, null, 2));
