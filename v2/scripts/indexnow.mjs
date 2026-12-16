// IndexNow notifications for canonical URLs whose content changed.
//   detect <out-dir> <list>  compare the new export with the live site (run before deploying)
//   submit <list>            send the list (run after deploying)
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const origin = "https://miguelmontiel.com";
export const key = "6ef75419abc7420ae987096b386cf73f";
const endpoint = "https://api.indexnow.org/indexnow";

const locations = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

// What a reader or crawler sees: title, description, canonical and the main content.
// Build identifiers, class names and hashed asset paths change on every build and are ignored.
export function signature(html) {
  const head = [/<title>[^<]*<\/title>/, /<meta name="description"[^>]*>/, /<link rel="canonical"[^>]*>/]
    .map((pattern) => html.match(pattern)?.[0] ?? "");
  const main = (html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "").replace(/<(script|style)[\s\S]*?<\/\1>/g, "");
  const links = [...main.matchAll(/\s(?:href|src|alt|poster)="([^"]*)"/g)]
    .map((match) => match[1])
    .filter((value) => !value.includes("/_next/"));
  const text = main.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return JSON.stringify([head, text, links]);
}

const canonical = (html) => html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];

export async function changedUrls(outDir, fetcher = fetch) {
  const get = async (url) => {
    const response = await fetcher(url, { redirect: "manual", signal: AbortSignal.timeout(30_000) });
    if (response.status === 404) return undefined;
    if (response.status !== 200) throw new Error(`${url} returned ${response.status}`);
    return response.text();
  };
  const next = locations(readFileSync(join(outDir, "sitemap.xml"), "utf8"));
  const live = locations((await get(`${origin}/sitemap.xml`)) ?? "");
  const changed = [];
  for (const url of next) {
    const file = join(outDir, new URL(url).pathname, "index.html");
    if (!existsSync(file)) continue;
    const html = readFileSync(file, "utf8");
    if (canonical(html) !== url) continue;
    const before = await get(url);
    if (before === undefined || signature(before) !== signature(html)) changed.push(url);
  }
  // Removed pages are reported too, so engines can drop them.
  return [...changed, ...live.filter((url) => !next.includes(url))].filter((url) => url.startsWith(`${origin}/`));
}

export async function submit(urls, fetcher = fetch, wait = 15_000) {
  if (urls.length === 0) return "nothing changed; nothing sent";
  const keyLocation = `${origin}/${key}.txt`;
  // The key file proves ownership, so confirm it is being served before sending anything.
  let served = false;
  for (let attempt = 0; attempt < 8 && !served; attempt += 1) {
    if (attempt) await new Promise((resolve) => setTimeout(resolve, wait));
    const response = await fetcher(keyLocation, { redirect: "manual", signal: AbortSignal.timeout(30_000) });
    served = response.status === 200 && (await response.text()).trim() === key;
  }
  if (!served) throw new Error(`key file not served at ${keyLocation}; nothing sent`);
  const response = await fetcher(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList: urls }),
    signal: AbortSignal.timeout(30_000),
  });
  if (response.status !== 200 && response.status !== 202) throw new Error(`IndexNow returned ${response.status}`);
  return `sent ${urls.length} URLs; IndexNow returned ${response.status}`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [command, first, second] = process.argv.slice(2);
  if (command === "detect") {
    const urls = await changedUrls(first);
    writeFileSync(second, urls.join("\n"));
    console.log(`${urls.length} changed URLs\n${urls.join("\n")}`);
  } else if (command === "submit") {
    console.log(await submit(readFileSync(first, "utf8").split("\n").filter(Boolean)));
  } else {
    throw new Error("usage: indexnow.mjs detect <out-dir> <list> | submit <list>");
  }
}
