#!/usr/bin/env node
// Build a pstack harness tree for one host: a copy of the pristine pstack skills with one adapter
// line injected under the H1 of every skill that uses Cursor names, plus the adapter doc(s), the
// guide, README and LICENSE. Mirrors upstream's vendor/cursor-plugins/scripts/generate-pstack-harness-trees.mjs
// (MIT, Lauren Tan), which only knows the Claude Code adapter: same term list, same classification
// (every .md in the skill folder, plus naming another skill bare), same link rule (a relative link to a
// pstack file the tree leaves out becomes a GitHub URL).
//
// usage: node scripts/generate-harness.mjs <host> <adapter.md> <out-dir>
//   e.g. node scripts/generate-harness.mjs Pi harness/pi.md harness/pstack
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, posix, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PSTACK = join(ROOT, "vendor", "cursor-plugins", "pstack");
const GITHUB = "https://github.com/cursor/plugins";
const [host, adapterArg, outArg] = process.argv.slice(2);
if (!host || !adapterArg || !outArg) {
  console.error("usage: generate-harness.mjs <host> <adapter.md> <out-dir>");
  process.exit(2);
}
const out = resolve(ROOT, outArg);
const adapterText = readFileSync(resolve(ROOT, adapterArg), "utf8");

// Copied from upstream. `key` is the literal the adapter must mention for that term.
const TERMS = [
  { key: "`Task`", re: /`Task`|\bTask (tool|subagent|call)/ },
  { key: "`AskQuestion`", re: /AskQuestion/ },
  { key: "todolist", re: /\btodo ?list\b/i },
  { key: "generalPurpose", re: /generalPurpose/ },
  { key: "poteto-agent", re: /poteto-agent/ },
  { key: "comment-sicko", re: /comment-sicko/ },
  { key: "`readonly: true`", re: /readonly: (true|false)|readonly\/Ask/ },
  { key: "`environment: \"cloud\"`", re: /environment: "(cloud|local)"/ },
  { key: "cloud_base_branch", re: /cloud_base_branch/ },
  { key: "`run_in_background: true`", re: /run_in_background/ },
  { key: "`resume`", re: /`resume`/ },
  { key: "`file_attachments`", re: /file_attachments/ },
  { key: "claude-", re: /\bclaude-[a-z]+-\d/ },
  { key: "grok-", re: /\bgrok-\d/ },
  { key: "gpt-", re: /\bgpt-\d/ },
  { key: "inherit-parent", re: /inherit-parent/ },
  { key: "pstack-models.mdc", re: /pstack-models\.mdc/ },
  { key: ".cursor/skills/", re: /\.cursor\/skills/ },
  { key: "~/.cursor/plugins/", re: /\.cursor\/plugins|\.cursor-plugin/ },
  { key: ".cursor/rules/", re: /\.cursor\/rules|always-applied rule/ },
  { key: "agent-transcripts", re: /agent-transcripts|\.cursor\/projects/ },
  { key: "Cursor-only features", re: /Bugbot|Cursor [Aa]utomation|cursor\.(sh|com)\/automations|[Cc]loud [Aa]gent|built-in PR tool/ },
];
const ROUTE_KEY = "Run another pstack skill";

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    if (n === ".DS_Store" || n === "node_modules") return [];
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const skillsDir = join(PSTACK, "skills");
const skills = readdirSync(skillsDir).filter((n) => existsSync(join(skillsDir, n, "SKILL.md")));

function classify(skill) {
  const others = skills.filter((n) => n !== skill).join("|");
  const route = new RegExp(`the \\*\\*(?<bold>${others})\\*\\* skill|\`/(?<command>${others})\``, "g");
  const namesBareSkill = (line) =>
    [...line.matchAll(route)].some(({ groups }) => !line.includes(`(../${groups.bold ?? groups.command}/`));
  const used = new Set();
  for (const path of walk(join(skillsDir, skill)).filter((p) => p.endsWith(".md"))) {
    const text = readFileSync(path, "utf8");
    for (const term of TERMS) if (term.re.test(text)) used.add(term.key);
    if (text.split("\n").some(namesBareSkill)) used.add(ROUTE_KEY);
  }
  return used;
}

// Assemble the tree.
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "docs", "harness"), { recursive: true });
const filter = (p) => !/node_modules|\.DS_Store/.test(p);
for (const entry of ["skills", "agents", "docs/guide", "README.md", "LICENSE", "plugin.json"]) {
  if (existsSync(join(PSTACK, entry))) cpSync(join(PSTACK, entry), join(out, entry), { recursive: true, filter });
}
const adapterRel = `docs/harness/${host.toLowerCase()}.md`;
writeFileSync(join(out, adapterRel), adapterText);
// Every adapter builds on the stock Pi one, so ship it beside the host's adapter.
const pi = join(ROOT, "harness", "pi.md");
if (resolve(ROOT, adapterArg) !== pi) cpSync(pi, join(out, "docs", "harness", "pi.md"));

let wrapped = 0;
const missing = new Map();
for (const skill of skills) {
  const used = classify(skill);
  for (const key of used) if (key !== ROUTE_KEY && !adapterText.includes(key)) missing.set(key, [...(missing.get(key) ?? []), skill]);
  if (used.size === 0) continue;
  const path = join(out, "skills", skill, "SKILL.md");
  const rel = relative(dirname(path), join(out, adapterRel));
  const line = `In ${host}, read [the ${host} adapter](${rel}) once per session before you follow this skill. It maps the Cursor names in pstack skills to ${host}.`;
  writeFileSync(path, readFileSync(path, "utf8").replace(/^(# .*)\n+/m, `$1\n\n${line}\n\n`));
  wrapped++;
}

// A relative link to a pstack file the tree leaves out points at GitHub instead of dangling.
const inTree = (p) => existsSync(join(out, p));
for (const file of walk(out).filter((f) => f.endsWith(".md"))) {
  const from = relative(out, file);
  const text = readFileSync(file, "utf8").replace(/\]\(([^)\s]+)\)/g, (link, href) => {
    const target = href.replace(/[#?].*/, "");
    if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) return link;
    const path = posix.join(posix.dirname(from), target).replace(/\/$/, "");
    if (path.startsWith("..") || inTree(path) || !existsSync(join(PSTACK, path))) return link;
    const kind = statSync(join(PSTACK, path)).isDirectory() ? "tree" : "blob";
    return `](${GITHUB}/${kind}/main/pstack/${path}${href.slice(href.search(/[#?]|$/))})`;
  });
  writeFileSync(file, text);
}
writeFileSync(join(out, "GENERATED.md"), `Generated by scripts/generate-harness.mjs from vendor/cursor-plugins/pstack for ${host}. Do not edit; edit ${adapterArg} and regenerate.\n`);

for (const [key, using] of missing) console.log(`WARN ${adapterArg} has no row mentioning ${key}, used by ${using.join(", ")}`);
console.log(`${host}: ${wrapped} of ${skills.length} skills wrapped → ${outArg}`);
