// Writes the files of the Claude page that shows this system, so the page can be brought into step after a change.
// Use: npm run page -- <empty folder>. The page's cover, picture uploads and index are kept on the page itself.
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const out = process.argv[2];
if (!out) { console.error("Say which folder to write to: npm run page -- <folder>"); process.exit(1); }

const read = (path) => readFileSync(join(root, path), "utf8");
const write = (path, text) => { mkdirSync(dirname(join(out, path)), { recursive: true }); writeFileSync(join(out, path), text); };
const { version } = JSON.parse(read("package.json"));

// The page names its variables without the prefix.
const plain = (css) => css.replaceAll("var(--ks-", "var(--");
const untitled = (markdown) => markdown.replace(/^# .*\n+/, "");

write("README.md", `**This page is a copy.** The master is the GitHub repo KasperPac/ks-design-system, and this matches version ${version}. Change the repo first, then this page.\n\n${untitled(read("RULES.md"))}`);
write("components/bundle.css", plain(read("parts.css")));
cpSync(join(root, "tokens.json"), join(out, "tokens.json"));
cpSync(join(root, "fonts"), join(out, "fonts"), { recursive: true, filter: (path) => !path.endsWith(".txt") });
for (const part of readdirSync(join(root, "parts"))) write(`components/${part}/README.md`, untitled(read(`parts/${part}/README.md`)));
console.log(`Wrote version ${version} to ${out}. A changed parts/<Name>/example.html has to be copied into the page by hand.`);
