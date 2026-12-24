const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "www");
const files = [
  "index.html",
  "style.css",
  "app.js",
  "guides.js",
  "templates.json",
  "manifest.json",
  "icon.svg",
  "teken_app_promo_1080p.mp4",
];

fs.mkdirSync(outDir, { recursive: true });
for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(outDir, file));
}
console.log("Copied web assets to www/");
