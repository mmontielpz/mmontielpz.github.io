import { expect, test } from "@playwright/test";

const title = "Vision-Guided Pick and Place System";
const path = "/work/vision-guided-pick-and-place/";
const canonical = `https://miguelmontiel.com${path}`;
const postUrl = "https://www.linkedin.com/feed/update/urn:li:ugcPost:7536676745790394368/";
const embedUrl = "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7536676745790394368?compact=1";
const coverAlt = "Prototype arm with exposed wiring next to a wooden receiving tray.";

test("the Physical AI feature and Work index link to the attributed case study", async ({ page, request }) => {
  const main = page.getByRole("main");
  await page.goto("/");
  const selectedWork = main.getByRole("region", { name: "Selected work" });
  const feature = selectedWork.getByRole("article").filter({ hasText: title });
  await expect(feature.getByRole("heading")).toHaveText(title);
  await expect(feature).toContainText("Industry Engineering Project · ITJ Labs · 2026");
  await expect(feature).toContainText("Project Lead");
  await expect(feature).toContainText("R&D Prototype");
  await expect(feature.getByRole("img", { name: coverAlt })).toBeVisible();
  await expect(feature.getByRole("list", { name: `${title} technologies` }).getByRole("listitem"))
    .toHaveText(["Computer Vision", "MuJoCo", "Motion Planning", "ESP32"]);
  await feature.getByRole("link", { name: "Read case study" }).click();
  await expect(page).toHaveURL(path);

  await expect(main.getByRole("heading", { level: 1 })).toHaveText(title);
  await expect(main).toContainText("I assembled the robotic arm and experimented with its ESP32 controller");
  await expect(main).toContainText("The engineering team shared robotics development, computer vision work, and technical implementation.");
  await expect(main).toContainText("The specific detector version, NPU execution, and repeatable end-to-end performance have not been independently verified.");
  await expect(main).toContainText("Demonstration credits · Oliver Atondo, Miguel López, Ricardo Santiago.");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);

  await main.getByRole("link", { name: "Back to Work" }).click();
  await expect(page).toHaveURL("/work/");
  const industry = main.getByRole("region", { name: "Featured Projects" });
  await expect(industry.getByRole("link", { name: title })).toHaveAttribute("href", path);
  await expect(industry.getByRole("img", { name: coverAlt })).toBeVisible();
  await industry.getByRole("link", { name: "Project demonstration" }).click();
  await expect(page).toHaveURL(`${path}#demonstration`);
  await expect(main.getByRole("region", { name: "Project demonstration" })).toBeInViewport();

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain(`<loc>${canonical}</loc>`);
});

test("the case study reserves an accessible LinkedIn player and keeps its fallback when blocked", async ({ page }) => {
  await page.route(embedUrl, (route) => route.abort("blockedbyclient"));
  await page.goto(path);
  const main = page.getByRole("main");
  const demoLink = main.getByRole("link", { name: "Project demonstration" });
  await demoLink.focus();
  await expect(demoLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(`${path}#demonstration`);

  const demo = main.getByRole("region", { name: "Project demonstration" });
  await expect(demo).toBeFocused();
  await expect(demo).toContainText("1:38");
  const player = demo.locator('iframe[title="Vision-Guided Pick and Place System demonstration on LinkedIn"]');
  await expect(player).toHaveAttribute("src", embedUrl);
  await expect(player).toHaveAttribute("allowfullscreen", "");
  await expect(player).toHaveAttribute("allow", "fullscreen; autoplay 'none'");
  const bounds = await player.boundingBox();
  expect(bounds).not.toBeNull();
  expect(bounds!.width / bounds!.height).toBeCloseTo(16 / 9, 2);
  const watch = demo.getByRole("link", { name: "LinkedIn Post" });
  await expect(watch).toHaveAttribute("href", postUrl);
  await expect(watch).toHaveAttribute("target", "_blank");
  await expect(watch).toHaveAttribute("rel", "noopener noreferrer");
  await expect(watch).toBeVisible();
  await expect(demo.locator("video")).toHaveCount(0);
  await demo.getByRole("link", { name: "Explore the workflow" }).click();
  await expect(page).toHaveURL(`${path}#perception-to-action`);
  await expect(main.getByRole("region", { name: "Perception to action" })).toBeFocused();

  for (const [name, description] of [
    ["Perception to action workflow", /camera images/],
    ["Prototype system architecture", /Logitech C920/],
    ["Iterative engineering workflow", /feed back into system design/],
  ] as const) {
    const diagram = main.getByRole("img", { name });
    await expect(diagram).toBeVisible();
    await expect(diagram).toHaveAccessibleDescription(description);
    const layout = (await diagram.getAttribute("aria-labelledby"))?.includes("-stacked-");
    expect(layout).toBe((page.viewportSize()?.width ?? 0) <= 650);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(main.getByRole("img", { name: "Prototype system architecture" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});

test("visual evidence and technology cards preserve project scope", async ({ page }) => {
  await page.goto(path);
  const main = page.getByRole("main");
  const cover = main.getByRole("img", { name: coverAlt });
  await expect(cover).toBeVisible();
  await expect.poll(() => cover.evaluate(async (image: HTMLImageElement) => {
    await image.decode();
    return new URL(image.currentSrc).pathname;
  })).toBe((page.viewportSize()?.width ?? 0) <= 650
    ? "/projects/physical-ai/arm-cover-compact.webp"
    : "/projects/physical-ai/arm-cover.webp");
  await expect(main.getByRole("region", { name: "Prototype hardware" }).getByRole("img")).toHaveCount(3);
  await expect(main.getByRole("region", { name: "MuJoCo simulation" }).getByRole("img")).toHaveCount(1);
  await expect(main.getByRole("region", { name: "Computer vision experiments" }).getByRole("img")).toHaveCount(2);
  const architectureLink = main.getByRole("link", { name: "System architecture" });
  await architectureLink.focus();
  await page.keyboard.press("Enter");
  const architecture = main.getByRole("region", { name: "System architecture" });
  await expect(architecture).toBeFocused();
  await expect(architecture.locator("figcaption").filter({ hasText: "Schematic hardware illustrations" })).toBeVisible();
  await expect(architecture.getByRole("img", { name: /camera stand, control equipment/ })).toBeVisible();
  const contributions = main.getByRole("region", { name: "My contributions" });
  await expect(contributions.getByRole("listitem")).toHaveCount(3);
  await expect(contributions.getByRole("listitem").first()).toContainText("I assembled the robotic arm");
  const technologies = main.getByRole("region", { name: "Technologies" });
  await expect(technologies.getByRole("listitem")).toHaveCount(7);
  await expect(technologies.locator("img")).toHaveCount(0);
  await expect(technologies.getByRole("listitem").filter({ hasText: "DART-MX8M-PLUS" })).toContainText("NPU execution remains unverified.");
  await expect(technologies.getByRole("link", { name: "MuJoCo official documentation" }))
    .toHaveAttribute("href", "https://mujoco.readthedocs.io/en/stable/overview.html");
});

const walk = {
  id: "hZYzWbYBkwM",
  embed: "https://www.youtube-nocookie.com/embed/hZYzWbYBkwM",
  watch: "https://www.youtube.com/watch?v=hZYzWbYBkwM",
};
const youtubeHost = /(^|\.)(youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com|youtu\.be)$/;
const chapterList = [
  ["0:00", "Opening demonstration", 0], ["0:22", "Team and physical AI", 22], ["0:49", "Industrial context", 49],
  ["1:08", "The pick-and-place challenge", 68], ["1:28", "Arm and hardware", 88], ["2:15", "Digital twin", 135],
  ["2:31", "Coding agents", 151], ["2:47", "Training and detection", 167], ["3:19", "On-device pipeline", 199],
  ["3:43", "Bench demonstration", 223], ["4:52", "Next steps", 292],
] as const;

// Mocked playback: the YouTube embed is stubbed, so these tests prove loading behavior, not video playback.
async function stubEmbed(page: import("@playwright/test").Page) {
  await page.route(/youtube-nocookie\.com\/embed\//, (route) => route.fulfill({ contentType: "text/html", body: "<!doctype html><title>stub</title>" }));
}

test("the homepage card links straight to the technical walkthrough", async ({ page }) => {
  const main = page.getByRole("main");
  await page.goto("/");
  const feature = main.getByRole("region", { name: "Selected work" }).getByRole("article").filter({ hasText: title });
  const action = feature.getByRole("link", { name: "Watch walkthrough · 5:10" });
  await expect(action).toBeVisible();
  await expect(action).toHaveAttribute("href", `${path}#walkthrough`);
  await expect(feature.getByRole("link", { name: "Read case study" })).toBeVisible();
  await expect(feature.locator("iframe")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await action.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(`${path}#walkthrough`);
  const section = main.getByRole("region", { name: "Technical walkthrough" });
  await expect(section).toBeInViewport();
  await expect(section).toBeFocused();
});

test("the 5:10 walkthrough and the 1:38 demonstration coexist with attribution and limits intact", async ({ page }) => {
  await page.goto(path);
  const main = page.getByRole("main");
  const walkthrough = main.getByRole("region", { name: "Technical walkthrough" });
  const demo = main.getByRole("region", { name: "Project demonstration" });
  await expect(walkthrough).toContainText("5:10");
  await expect(demo).toContainText("1:38");
  const order = await page.evaluate(() => [...document.querySelectorAll("#walkthrough, #demonstration")].map((node) => node.id));
  expect(order).toEqual(["walkthrough", "demonstration"]);
  await expect(walkthrough).toContainText("a six-servo arm, MuJoCo simulation, a Variscite DART-MX8M-PLUS computing platform, and ESP32-based control");
  await expect(walkthrough).toContainText("Engineering team · Miguel López-Montiel (Project Lead), Ricardo Santiago (Technical Lead), Oliver Atondo (AI & Robotics).");
  await expect(walkthrough).toContainText("The technical walkthrough presents a YOLO-based object detection pipeline and a Variscite DART-MX8M-PLUS embedded computing platform. The specific detector version, NPU execution, and repeatable end-to-end performance have not been independently verified.");
  await expect(walkthrough).toContainText("audiovisual evidence, not an independently reproduced benchmark");
  await expect(main).toContainText("Demonstration credits · Oliver Atondo, Miguel López, Ricardo Santiago.");
  await expect(demo.locator('iframe[title="Vision-Guided Pick and Place System demonstration on LinkedIn"]')).toHaveAttribute("src", embedUrl);
  await expect(demo.getByRole("link", { name: "LinkedIn Post" })).toHaveAttribute("href", postUrl);
  const text = (await main.innerText()).toLowerCase();
  for (const claim of ["production-ready", "cobot", "collaborative robot", "speedup", "success rate"]) expect(text).not.toContain(claim);
});

test("the walkthrough facade loads nothing from YouTube until activated", async ({ page }) => {
  const requested: string[] = [];
  page.on("request", (request) => { const host = new URL(request.url()).hostname; if (youtubeHost.test(host)) requested.push(request.url()); });
  await stubEmbed(page);
  await page.goto(path);
  const walkthrough = page.getByRole("main").getByRole("region", { name: "Technical walkthrough" });
  await walkthrough.scrollIntoViewIfNeeded();
  const play = walkthrough.getByRole("button", { name: /^Play video: Physical AI: Vision-Guided Pick and Place.*5:10$/ });
  await expect(play).toBeVisible();
  const poster = play.locator("img");
  await expect.poll(() => poster.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBeTruthy();
  await expect.poll(() => poster.evaluate((image: HTMLImageElement) => new URL(image.currentSrc).pathname)).toBe(
    (page.viewportSize()?.width ?? 0) <= 650 ? "/projects/physical-ai/walkthrough-poster-compact.webp" : "/projects/physical-ai/walkthrough-poster.webp");
  await expect(walkthrough.locator('iframe[src*="youtube"]')).toHaveCount(0);
  expect(requested).toEqual([]);
  const before = await play.boundingBox();
  expect(before!.width / before!.height).toBeCloseTo(16 / 9, 1);

  await play.focus();
  await expect(play).toBeFocused();
  await page.keyboard.press("Enter");
  const player = walkthrough.locator("iframe");
  await expect(player).toHaveCount(1);
  const src = (await player.getAttribute("src"))!;
  expect(src.startsWith(`${walk.embed}?`)).toBeTruthy();
  expect(new URL(src).searchParams.get("autoplay")).toBe("1");
  expect(new URL(src).searchParams.has("start")).toBe(false);
  await expect(player).toHaveAttribute("title", /Physical AI: Vision-Guided Pick and Place.*\(YouTube video player\)/);
  await expect(player).toHaveAttribute("allowfullscreen", "");
  await expect(player).toHaveAttribute("allow", /fullscreen/);
  await expect.poll(() => page.evaluate(() => document.activeElement?.tagName)).toBe("IFRAME");
  const after = await player.boundingBox();
  expect(after!.width / after!.height).toBeCloseTo(16 / 9, 1);
  expect(requested.every((url) => url.startsWith(walk.embed))).toBeTruthy();
});

test("walkthrough chapters, fallback links, and chapter seeking are correct", async ({ page }) => {
  await stubEmbed(page);
  await page.goto(path);
  const walkthrough = page.getByRole("main").getByRole("region", { name: "Technical walkthrough" });
  const chapters = walkthrough.getByRole("list", { name: "Technical walkthrough chapters" }).getByRole("link");
  await expect(chapters).toHaveCount(11);
  for (const [index, [time, name, seconds]] of chapterList.entries()) {
    const link = chapters.nth(index);
    await expect(link).toHaveText(`${time} ${name}`);
    await expect(link).toHaveAttribute("href", seconds === 0 ? walk.watch : `${walk.watch}&t=${seconds}s`);
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  const fallback = walkthrough.getByRole("link", { name: "Watch on YouTube" });
  await expect(fallback).toHaveAttribute("href", walk.watch);
  await expect(fallback).toHaveAttribute("target", "_blank");
  await expect(fallback).toHaveAttribute("rel", "noopener noreferrer");
  await chapters.nth(8).click();
  const src = (await walkthrough.locator("iframe").getAttribute("src"))!;
  expect(src.startsWith(walk.embed)).toBeTruthy();
  expect(new URL(src).searchParams.get("start")).toBe("199");
  await expect(walkthrough.locator("iframe")).toHaveCount(1);
});

test("without JavaScript the walkthrough falls back to a YouTube link", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  const requested: string[] = [];
  page.on("request", (request) => { if (youtubeHost.test(new URL(request.url()).hostname)) requested.push(request.url()); });
  await page.goto(path);
  const walkthrough = page.getByRole("main").getByRole("region", { name: "Technical walkthrough" });
  await expect(walkthrough.getByRole("button")).toBeHidden();
  const links = walkthrough.getByRole("link", { name: /Watch on YouTube/ });
  await expect(links.first()).toHaveAttribute("href", walk.watch);
  await expect(links.first()).toBeVisible();
  await expect(walkthrough.locator("iframe")).toHaveCount(0);
  expect(requested).toEqual([]);
  await context.close();
});

test("the walkthrough stays inside the viewport in both themes", async ({ page }) => {
  await page.goto(path);
  const walkthrough = page.getByRole("main").getByRole("region", { name: "Technical walkthrough" });
  await expect(walkthrough).toBeVisible();
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  expect(await fits()).toBeTruthy();
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(walkthrough.getByRole("button", { name: /Play video/ })).toBeVisible();
  expect(await fits()).toBeTruthy();
  const box = await walkthrough.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("unrelated portfolio routes still render", async ({ page }) => {
  for (const route of ["/", "/work/", "/work/autonomo-mini/", "/research/traffic-sign-detection/", "/about/"]) {
    const response = await page.goto(route);
    expect(response?.ok(), route).toBeTruthy();
    await expect(page.getByRole("main").getByRole("heading", { level: 1 }).first()).toBeVisible();
  }
});
