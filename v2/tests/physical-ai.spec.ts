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
  await expect(main).toContainText("Detector identity, NPU execution, and repeatable end-to-end performance remain independently unverified.");
  await expect(main).toContainText("Demonstration credits · Oliver Atondo, Miguel López, Ricardo Santiago.");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);

  await main.getByRole("link", { name: "Back to Work" }).click();
  await expect(page).toHaveURL("/work/");
  const industry = main.getByRole("region", { name: "Tier I — Flagship Contributions" });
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
