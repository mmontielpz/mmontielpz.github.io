import { expect, test, type Page } from "@playwright/test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const origin = "https://mmontielpz.github.io";
const autonomo = { path: "/work/autonomo-mini/", name: "autoNOMO Mini" };
const logos = ["/brands/cplusplus.svg", "/brands/python.svg"];

// The only research media a build may contain is what research-media.ts declares as cleared.
const cleared = [...readFileSync("content/research-media.ts", "utf8").matchAll(/"(\/projects\/autonomo-mini\/[\w./-]+)"/g)].map((match) => match[1]);

const fits = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

test("home, Work, Research, About and Experience link to the autoNOMO case study", async ({ page, request }) => {
  const main = page.getByRole("main");
  await page.goto("/");
  const trajectory = main.getByRole("list", { name: "Research and engineering trajectory" });
  await expect(trajectory.getByRole("listitem")).toHaveCount(3);
  await expect(trajectory.getByRole("link").nth(0)).toHaveAttribute("href", autonomo.path);
  await expect(trajectory.getByRole("link").nth(1)).toHaveAttribute("href", "/research/");

  await page.goto("/work/");
  const group = main.getByRole("region", { name: "Institutional Research" });
  await expect(group.getByRole("heading", { level: 3 })).toHaveText([autonomo.name]);
  await expect(group.getByRole("link", { name: autonomo.name, exact: true })).toHaveAttribute("href", autonomo.path);

  for (const path of ["/research/", "/about/", "/experience/"]) {
    await page.goto(path);
    await expect(main.locator(`a[href="${autonomo.path}"]`).first()).toBeVisible();
  }
  await expect(main.locator("#citedi-internship")).toContainText("January – May 2017");
  await expect(page.locator("body")).not.toContainText("January 2018");

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain(`<loc>${origin}${autonomo.path}</loc>`);
  expect(sitemap).not.toContain("traffic-sign-detection");
});

test("autoNOMO has metadata, working anchors, images and no overflow in both themes", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto(autonomo.path);
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText(autonomo.name);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}${autonomo.path}`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S{3,}/);

  for (const summary of await main.locator("summary").all()) await summary.click();
  for (const anchor of await main.locator('a[href^="#"]').all()) {
    const id = (await anchor.getAttribute("href"))!.slice(1);
    await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
  }
  for (const image of await main.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth)).toBeGreaterThan(0);
  }
  for (const diagram of await main.locator("figure svg[role='img']:visible").all()) {
    await expect(diagram).toHaveAccessibleName(/\S/);
    await expect(diagram).toHaveAccessibleDescription(/\S/);
  }
  expect(await fits(page)).toBeTruthy();
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await fits(page)).toBeTruthy();
  await page.setViewportSize({ width: 320, height: 700 });
  expect(await fits(page)).toBeTruthy();
  expect(errors).toEqual([]);
});

test("autoNOMO separates individual, team and coauthored work", async ({ page }) => {
  await page.goto(autonomo.path);
  const main = page.getByRole("main");
  await expect(main.getByRole("list", { name: "Research highlights" }).getByRole("listitem")).toHaveCount(3);
  const contributions = main.getByRole("list", { name: "Contributions" });
  await expect(contributions.getByRole("heading")).toHaveText(["Robotics simulation", "Software integration", "Computer vision", "Applied research"]);
  await expect(contributions).toContainText("Individual · 2017");
  await expect(contributions).toContainText("Coauthored");
  await expect(main.getByRole("list", { name: "Recognition" }).getByRole("listitem")).toHaveCount(3);
  await expect(main).toContainText("Ackermann steering geometry remained open");
  await expect(main).toContainText("was CITEDI-IPN team research");
  await expect(main).toContainText("rather than one integrated driving system");
  await expect(main).toContainText("Formal internship: January to May 2017");
  await expect(main).not.toContainText(/\b(I|my|My)\b/);
  const publications = main.getByRole("list", { name: "Publications" });
  await expect(publications.getByRole("listitem")).toHaveCount(3);
  await expect(publications).toContainText("10.1117/12.2529709");

  const evolution = main.getByRole("list", { name: "Research evolution" });
  await expect(evolution.getByRole("heading")).toHaveText(["Traffic-sign detection", "EGENet", "JetSeg"]);
  await expect(evolution).toContainText("Classification");
  await expect(evolution).toContainText("Semantic segmentation");
  await expect(evolution).toContainText("Journal article published December 2025, after the doctorate");
  for (const href of ["/research/egenet/", "/research/jetseg/", "https://doi.org/10.1109/ACCESS.2021.3097969", "https://doi.org/10.1007/s42979-025-04634-6"]) {
    await expect(evolution.locator(`a[href="${href}"]`)).toHaveCount(1);
  }
  await expect(main.getByRole("link", { name: "AutoModelCar platform documentation" }))
    .toHaveAttribute("href", "https://github.com/AutoModelCar/AutoModelCarWiki/wiki");
});

test("autoNOMO shows only cleared media and licensed logos", async ({ page }) => {
  await page.goto(autonomo.path);
  const sources = await page.getByRole("main").locator("img, video source").evaluateAll((elements) => elements.map((element) => element.getAttribute("src")!));
  expect(sources.filter((source) => !logos.includes(source) && !cleared.includes(source))).toEqual([]);
  await expect(page.locator("iframe")).toHaveCount(0);
});

test("autoNOMO detail is disclosed on demand with the keyboard", async ({ page }) => {
  await page.goto(autonomo.path);
  const main = page.getByRole("main");
  const table = main.getByRole("region", { name: "ROS nodes and topics in the simulation" });
  await expect(main.locator("details[open]")).toHaveCount(0);
  await expect(table).toBeHidden();
  const summary = main.locator("summary", { hasText: "ROS architecture" });
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(table).toContainText("interface_gazebo_node");
  await page.keyboard.press("Space");
  await expect(table).toBeHidden();
  for (const item of await main.locator("summary").all()) await item.click();
  await expect(main.getByRole("list", { name: "Talks and exhibitions" }).getByRole("listitem")).toHaveCount(8);
  await expect(main.getByRole("list", { name: "autoNOMO research trajectory" }).getByRole("listitem")).toHaveCount(4);
  await expect(main).toContainText("measures perception on recorded video");
  await expect(main).toContainText("This is not a wiring record");
  for (const width of [1440, 320]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await fits(page)).toBeTruthy();
  }
});

test("the static export contains no private, uncleared or unreleased content", async ({}, info) => {
  test.skip(info.project.name !== "desktop", "Filesystem audit runs once.");
  const walk = (directory: string): string[] => readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
  const files = walk("out");
  const restricted = files.filter((file) => /private|\.(mp4|pdf|zip|pptx|avi)$|projects\/autonomo-mini\//i.test(file));
  expect(restricted.filter((file) => !cleared.includes(file.slice("out".length)))).toEqual([]);
  const text = files.filter((file) => /\.(html|js|txt|xml|json)$/.test(file)).map((file) => readFileSync(file, "utf8")).join("\n");
  expect(text).not.toMatch(/private-preview|private-review|OWNER_REVIEW|SOURCE_INDEX|drive\.google\.com|HOLD\]|traffic-sign-detection\/(?!dataset)/);
});
