/* Klartext build step.
   Compiles the seven lesson modules in content/*.js into the self-contained
   index.html (between the DATA markers). Run:  node build.js
   Re-runnable: edit any content/<id>.js, then build again. */
const fs = require("fs");
const path = require("path");
const proj = __dirname;
const dir = path.join(proj, "content");

// Course order (module number = position here + brand emoji lives in the file)
const ORDER = ["greetings", "numbers", "transport", "supermarket", "hotel", "dining", "directions"];

global.window = {};
const parts = [];
for (const id of ORDER) {
  const fp = path.join(dir, id + ".js");
  if (!fs.existsSync(fp)) { console.error("MISSING content/" + id + ".js"); process.exit(1); }
  const code = fs.readFileSync(fp, "utf8");
  try { eval(code); } catch (e) { console.error("PARSE FAIL " + id + ": " + e.message); process.exit(1); }
  parts.push("/* --- " + id + " --- */\n" + code.trim());
}

const dataBlock =
  "<script>\nwindow.GERMAN_LESSONS = window.GERMAN_LESSONS || [];\n\n" +
  parts.join("\n\n") + "\n</" + "script>";

const htmlPath = path.join(proj, "index.html");
let html = fs.readFileSync(htmlPath, "utf8");
const re = /<!--DATA:START-->[\s\S]*?<!--DATA:END-->/;
if (!re.test(html)) { console.error("DATA markers not found in index.html"); process.exit(1); }
html = html.replace(re, "<!--DATA:START-->\n" + dataBlock + "\n<!--DATA:END-->");
fs.writeFileSync(htmlPath, html, "utf8");

const L = window.GERMAN_LESSONS;
const items = L.reduce((a, l) => a + l.sections.reduce((x, s) => x + s.items.length, 0), 0);
const dia = L.reduce((a, l) => a + (l.dialogue && l.dialogue.lines ? l.dialogue.lines.length : 0), 0);
console.log("Built index.html");
console.log("  lessons: " + L.length);
console.log("  phrase cards: " + items);
console.log("  dialogue lines: " + dia);
console.log("  total spoken phrases: " + (items + dia));
