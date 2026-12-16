// Release acceptance: each case study must show the sections and media of the approved design.
// Differences pass only when listed, exactly, under "accepted" in acceptance.json.
//   node scripts/acceptance.mjs                      check the build in out/
//   node scripts/acceptance.mjs https://host         check a deployed site
//   node scripts/acceptance.mjs --record <out dir>   record a newly approved build
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const file = new URL("../acceptance.json", import.meta.url);
const manifest = JSON.parse(readFileSync(file, "utf8"));
const record = process.argv[2] === "--record";
const source = (record ? process.argv[3] : process.argv[2]) ?? "out";

async function read(path) {
  if (!source.startsWith("http")) return readFileSync(`${source}${path}`);
  const response = await fetch(`${source}${path}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`${response.status} ${source}${path}`);
  return Buffer.from(await response.arrayBuffer());
}

const text = (html) => html.replace(/<[^>]+>/g, "").replaceAll("&#x27;", "'").replaceAll("&quot;", '"').replaceAll("&amp;", "&").trim();

async function inspect(route) {
  const html = (await read(`${route}index.html`)).toString().replace(/<script[\s\S]*?<\/script>/g, "");
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  const sections = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) => text(match[1]));
  const media = {};
  for (const [, path] of main.matchAll(/(?:src|poster)="(\/projects\/[^"]+)"/g)) {
    media[path] = createHash("sha256").update(await read(path)).digest("hex").slice(0, 16);
  }
  return { sections, media };
}

const minus = (a, b) => a.filter((item) => !b.includes(item));
const problems = [];
for (const [route, page] of Object.entries(manifest.pages)) {
  const actual = await inspect(route);
  if (record) {
    page.approved = actual;
    continue;
  }
  const { approved, accepted = {} } = page;
  const paths = Object.keys(approved.media);
  const found = {
    missingSections: minus(approved.sections, actual.sections),
    extraSections: minus(actual.sections, approved.sections),
    missingMedia: minus(paths, Object.keys(actual.media)),
  };
  for (const [kind, items] of Object.entries(found)) {
    for (const item of minus(items, accepted[kind] ?? [])) problems.push(`${route} ${kind}, not accepted: ${item}`);
    for (const item of minus(accepted[kind] ?? [], items)) problems.push(`${route} ${kind}, stale acceptance (remove it): ${item}`);
  }
  for (const [path, hash] of Object.entries(actual.media)) {
    if (!(path in approved.media)) problems.push(`${route} media not in the approved design: ${path}`);
    else if (approved.media[path] !== hash) problems.push(`${route} media differs from the approved file: ${path}`);
  }
  const order = (list, other) => list.filter((item) => other.includes(item)).join(" | ");
  if (order(actual.sections, approved.sections) !== order(approved.sections, actual.sections)) problems.push(`${route} section order changed`);
}

// Files that must stay published byte for byte, such as search engine ownership proofs.
for (const [path, hash] of Object.entries(manifest.files ?? {})) {
  const actual = await read(path).then((body) => createHash("sha256").update(body).digest("hex"), () => "missing");
  if (actual !== hash) problems.push(`${path} is missing or changed`);
}

if (record) writeFileSync(file, `${JSON.stringify(manifest, null, 2)}\n`);
if (problems.length) {
  console.error(`RELEASE_ACCEPTANCE=FAILED (${source})\n${problems.join("\n")}`);
  process.exit(1);
}
console.log(`RELEASE_ACCEPTANCE=${record ? "RECORDED" : "OK"} (${source})`);
