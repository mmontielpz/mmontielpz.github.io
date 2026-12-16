import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// The script is an ES module, so it is loaded at run time.
let script: typeof import("../scripts/indexnow.mjs");
test.beforeEach(async ({}, info) => {
  test.skip(info.project.name !== "desktop", "script test, one run is enough");
  script = await import("../scripts/indexnow.mjs");
});

// Serves the export as if it were the live site.
const live = (edit: (path: string, body: string) => string | undefined) => async (url: string) => {
  const { pathname } = new URL(url);
  const file = join("out", pathname.endsWith("/") ? `${pathname}index.html` : pathname);
  const body = edit(pathname, readFileSync(file, "utf8"));
  return new Response(body ?? "", { status: body === undefined ? 404 : 200 });
};

test("indexnow: an identical deployment reports nothing, even with new build identifiers", async () => {
  const rebuilt = live((_, body) => body.replace(/\/_next\/static\/[^"]+/g, "/_next/static/other").replace(/class="[^"]*"/g, 'class="x"'));
  expect(await script.changedUrls("out", rebuilt)).toEqual([]);
});

test("indexnow: only changed, new and removed URLs are reported", async () => {
  const urls = await script.changedUrls(
    "out",
    live((path, body) => {
      if (path === "/about/") return body.replace("</main>", "<p>old text</p></main>");
      if (path === "/contact/") return undefined;
      if (path === "/sitemap.xml") return body.replace("</urlset>", `<url><loc>${script.origin}/gone/</loc></url></urlset>`);
      return body;
    }),
  );
  expect(urls).toEqual([`${script.origin}/about/`, `${script.origin}/contact/`, `${script.origin}/gone/`]);
  expect(script.signature("<title>a</title><main>b</main>")).not.toEqual(script.signature("<title>c</title><main>b</main>"));
});

test("indexnow: nothing is sent without a change or a served key, and errors surface", async () => {
  const calls: string[] = [];
  const service = (keyBody: string, status: number) => async (url: string, init?: RequestInit) => {
    calls.push(init?.method ?? "GET");
    return init?.method === "POST" ? new Response("", { status }) : new Response(keyBody);
  };
  await script.submit([], service(script.key, 200), 0);
  expect(calls).toEqual([]);
  await expect(script.submit([`${script.origin}/`], service("wrong", 200), 0)).rejects.toThrow("key file not served");
  expect(calls).not.toContain("POST");
  await expect(script.submit([`${script.origin}/`], service(script.key, 403), 0)).rejects.toThrow("403");
  expect(await script.submit([`${script.origin}/`], service(script.key, 202), 0)).toContain("sent 1 URLs");
  expect(readFileSync(`out/${script.key}.txt`, "utf8")).toBe(script.key);
});
