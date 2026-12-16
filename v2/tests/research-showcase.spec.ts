import { expect, test, type Page } from "@playwright/test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const origin = "https://mmontielpz.github.io";
const autonomo = { path: "/work/autonomo-mini/", name: "autoNOMO Mini" };
const doctoral = { path: "/research/traffic-sign-detection/", name: "Efficient Deep Learning for Traffic Sign Detection" };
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
  await expect(trajectory.getByRole("link").nth(1)).toHaveAttribute("href", doctoral.path);

  await page.goto("/work/");
  const group = main.getByRole("region", { name: "Institutional & Doctoral Research" });
  await expect(group.getByRole("heading", { level: 3 })).toHaveText([autonomo.name, doctoral.name]);
  await expect(group.getByRole("link", { name: autonomo.name, exact: true })).toHaveAttribute("href", autonomo.path);

  for (const path of ["/research/", "/about/", "/experience/"]) {
    await page.goto(path);
    await expect(main.locator(`a[href="${autonomo.path}"]`).first()).toBeVisible();
  }
  await expect(main.locator("#citedi-internship")).toContainText("January – May 2017");
  await expect(page.locator("body")).not.toContainText("January 2018");

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain(`<loc>${origin}${autonomo.path}</loc>`);
  expect(sitemap).toContain(`<loc>${origin}${doctoral.path}</loc>`);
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
  for (const href of [doctoral.path, "/research/egenet/", "/research/jetseg/", "https://doi.org/10.1109/ACCESS.2021.3097969", "https://doi.org/10.1007/s42979-025-04634-6"]) {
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

test("doctoral research keeps tasks, dates, publications and published results distinct", async ({ page }) => {
  await page.goto(doctoral.path);
  await expect(page.getByRole("list", { name: "Technologies used" }).getByRole("heading")).toHaveText(["NVIDIA Jetson", "TensorFlow", "PyTorch", "Python", "Cloud TPU", "Linux"]);
  await expect(page.getByRole("list", { name: "Model architectures" }).getByRole("listitem")).toHaveCount(5);
  const benchmark = page.getByRole("figure", { name: "Inference latency by hardware" });
  for (const value of ["1,440.94", "2,495.31", "70.63", "86.56", "4.38", "6.25", "≈329×", "≈399×", "not real-time driving validation"]) {
    await expect(benchmark).toContainText(value);
  }
  const main = page.getByRole("main");
  const scopes = main.getByRole("list", { name: "Research tasks" });
  await expect(scopes.getByRole("heading")).toHaveText(["Detection", "Classification", "Semantic segmentation"]);
  await expect(scopes.getByRole("link", { name: "EGENet project" })).toHaveAttribute("href", "/research/egenet/");
  await expect(scopes.getByRole("link", { name: "JetSeg project" })).toHaveAttribute("href", "/research/jetseg/");

  const table = main.getByRole("region", { name: "Published detector results" });
  await table.focus();
  await expect(table).toBeFocused();
  await expect(table.getByRole("row", { name: /mAP at IoU 0.5/ })).toContainText("88.31%87.30%");
  await expect(table.getByRole("row", { name: /Power, Jetson/ })).toContainText("2.38 W2.44 W");

  await main.getByText("Training loss and precision–recall").click();
  const figures = main.getByRole("list", { name: "Published plots" });
  await expect(figures.getByRole("img")).toHaveCount(4);
  await expect(figures.getByText("CC BY 4.0")).toHaveCount(4);
  const open = figures.getByRole("link", { name: /Open full size/ }).first();
  await open.focus();
  await expect(open).toBeFocused();

  const xavier = main.getByRole("region", { name: "Jetson AGX Xavier results" });
  await expect(xavier.getByRole("row", { name: /EGENet/ })).toContainText("0.490.050.8632.913.95");
  await expect(main.getByRole("region", { name: "Jetson Nano results" }).getByRole("row", { name: /EGENet/ })).toContainText("11.473.40");
  await main.getByText("Confusion matrices", { exact: true }).click();
  await expect(main.getByRole("list", { name: "Confusion matrices" }).getByRole("img")).toHaveCount(2);

  const datasets = main.getByRole("list", { name: "Published datasets" });
  await expect(datasets.getByRole("link")).toHaveCount(2);
  await expect(datasets).toContainText("Kaggle license: Not specified");

  await expect(main.getByRole("list", { name: "Doctoral research milestones" })).toContainText("July 24, 2023");
  await expect(main.getByRole("list", { name: "Doctoral research milestones" })).toContainText("January 2022");
  await expect(main.getByRole("list", { name: "Detection examples" }).getByRole("listitem")).toHaveCount(3);
  const publications = main.getByRole("region", { name: "Publications" });
  await expect(publications.getByRole("listitem")).toHaveCount(4);
  for (const doi of ["10.1109/ACCESS.2021.3097969", "10.1007/978-3-030-58728-4_5", "10.48550/arXiv.2305.11419", "10.1007/s42979-025-04634-6"]) {
    await expect(publications).toContainText(doi);
  }
  for (const path of ["/research/egenet/", "/research/jetseg/", "/work/egenet/", "/work/jetseg/"]) {
    await page.goto(path);
    await expect(main.locator(`a[href="${doctoral.path}"]`)).toHaveCount(1);
  }
});

test("the static export contains no private or uncleared content", async ({}, info) => {
  test.skip(info.project.name !== "desktop", "Filesystem audit runs once.");
  const walk = (directory: string): string[] => readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
  const files = walk("out");
  const restricted = files.filter((file) => /private|\.(mp4|pdf|zip|pptx|avi)$|projects\/autonomo-mini\//i.test(file));
  expect(restricted.filter((file) => !cleared.includes(file.slice("out".length)))).toEqual([]);
  const text = files.filter((file) => /\.(html|js|txt|xml|json)$/.test(file)).map((file) => readFileSync(file, "utf8")).join("\n");
  expect(text).not.toMatch(/private-preview|private-review|OWNER_REVIEW|SOURCE_INDEX|drive\.google\.com|HOLD\]/);
});
