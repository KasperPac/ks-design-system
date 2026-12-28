// Writes tokens.css, fonts.css and colors.json from tokens.json. With --check it changes nothing, and fails if they're out of step.
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const tokens = JSON.parse(read("tokens.json"));
const note = "/* Made from tokens.json by `npm run build`. Change tokens.json, not this file. */\n";

const vars = [];
for (const { name, value } of tokens.color.tokens) vars.push([name, value.main]);
for (const family of [tokens.spacing, tokens.radius]) for (const { name, value } of family.tokens) vars.push([name, value]);
for (const [name, value] of Object.entries(tokens.type.families)) vars.push([`font-${name}`, value]);
for (const { family, styles } of tokens.type.groups) {
  for (const s of styles) {
    // Use the pair together: font: var(--ks-type-body); letter-spacing: var(--ks-tracking-body);
    vars.push([`type-${s.name}`, `${s.fontWeight} ${s.fontSize}/${s.lineHeight} var(--ks-font-${family})`]);
    vars.push([`tracking-${s.name}`, s.letterSpacing ?? "normal"]);
  }
}

const files = {
  "tokens.css": `${note}:root {\n${vars.map(([name, value]) => `  --ks-${name}: ${value};\n`).join("")}}\n`,
  "fonts.css": note + tokens.type.fonts.map((f) => `@font-face {\n  font-family: "${f.family}";\n  src: url("./${f.file}") format("woff2");\n  font-weight: ${f.weight};\n  font-style: ${f.style};\n  font-display: swap;\n}\n`).join(""),
  "colors.json": `${JSON.stringify(Object.fromEntries(tokens.color.tokens.map(({ name, value }) => [name, value.main])), null, 2)}\n`,
};

const check = process.argv.includes("--check");
const problems = [];
for (const [path, text] of Object.entries(files)) {
  if (!check) writeFileSync(new URL(path, root), text);
  else if (read(path) !== text) problems.push(`${path} is out of step with tokens.json. Run npm run build.`);
}

// Every --ks- name the parts use has to exist, or a colour silently goes missing.
const known = new Set(vars.map(([name]) => `--ks-${name}`));
for (const [name] of read("parts.css").matchAll(/--ks-[a-z0-9-]+/g)) if (!known.has(name)) problems.push(`parts.css uses ${name}, which isn't in tokens.json.`);

if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(check ? "In step." : `Wrote ${Object.keys(files).join(", ")}.`);
