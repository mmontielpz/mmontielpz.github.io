import { test, expect } from "@playwright/test";
import { jetseg } from "../content/jetseg";

const route = "/research/jetseg/";

test("case study is readable, qualified and usable across viewports", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  const failedResponses: string[] = [];
  page.on("response", (response) => { if (response.status() >= 400) failedResponses.push(response.url()); });
  await page.goto(route);
  await expect(page.locator("h1")).toContainText("JetSeg");
  await expect(page.locator("h1")).toHaveCount(1);
  const hero = page.locator("article > header");
  for (const label of ["View Paper", "View Code"]) {
    const action = hero.getByRole("link", { name: new RegExp(label) });
    await expect(action).toBeVisible();
    const box = await action.boundingBox();
    expect(box!.y + box!.height).toBeLessThanOrEqual(page.viewportSize()!.height);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await expect(page.getByRole("list", { name: "Model inference flow" }).locator("li")).toHaveCount(4);
  await expect(page.getByText("Training objective · outside the inference path")).toBeVisible();
  const results = page.locator("#evaluation-heading").locator("..");
  await expect(results.getByText("Reported in preprint", { exact: true })).toHaveCount(3);
  await expect(page.locator("#result-disclosure")).toContainText("148 FPS");
  await expect(page.locator("#result-disclosure")).toContainText("39.1 FPS");
  await expect(results).toContainText("arXiv abstract reports up to 2× faster inference and 46.7 million fewer parameters");
  await expect(page.getByText("Not a CamVid image or JetSeg model output.", { exact: false })).toBeVisible();
  await expect(page.locator("article")).not.toContainText("0.00003");
  await expect(page.locator("article")).not.toContainText(/\d+(\.\d+)?%.*mIoU/);
  for (const image of await page.locator("img").all()) {
    if (!await image.isVisible()) continue;
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element) => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0 && (element.getAttribute("aria-hidden") === "true" || !!element.alt))).toBeTruthy();
  }
  await page.evaluate(() => scrollTo(0, 0));
  expect(await page.locator("article svg").evaluateAll((icons) => icons.every((icon) => icon.getAttribute("aria-hidden") === "true"))).toBeTruthy();
  expect(await page.locator("article section > div > p:not([aria-hidden])").evaluateAll((paragraphs) => paragraphs.every((p) => parseFloat(getComputedStyle(p).fontSize) >= 14))).toBeTruthy();
  await page.screenshot({ path: info.outputPath("full-page.png"), fullPage: true });
  await hero.screenshot({ path: info.outputPath("hero.png") });
  for (const [id, filename] of [["method-heading", "architecture"], ["evaluation-heading", "evaluation"], ["journey-heading", "journey"]]) {
    await page.locator(`#${id}`).locator("../..").screenshot({ path: info.outputPath(`${filename}.png`) });
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await hero.locator(".button").first().evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0s");
  await hero.getByRole("link", { name: /View Paper/ }).focus();
  await page.keyboard.press("Tab");
  const focused = page.locator(":focus");
  await expect(focused).toContainText("View Code");
  expect(await focused.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe("solid");
  await page.locator('a[href="#result-disclosure"]').click();
  await expect(page.locator("#result-disclosure")).toBeInViewport();
  expect(errors).toEqual([]);
  expect(failedResponses).toEqual([]);
});

test("artifact actions open the canonical destinations in a new tab", async ({ page, context }) => {
  // Intercept external content for deterministic navigation checks; this does not audit remote availability.
  for (const artifact of jetseg.artifacts) await context.route(artifact.url, (route) => route.fulfill({ contentType: "text/html", body: "Verified destination navigation" }));
  await page.goto(route);
  for (const artifact of jetseg.artifacts) {
    const link = page.locator("article > header").getByRole("link", { name: new RegExp(artifact.label) });
    await expect(link).toHaveAttribute("href", artifact.url);
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    const popupPromise = page.waitForEvent("popup");
    await link.click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    expect(popup.url()).toBe(artifact.url);
    await popup.close();
  }
});

test("existing routes and discovery work without JavaScript", async ({ browser, baseURL }, info) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: info.project.use.viewport });
  const page = await context.newPage();
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  const destinations = ["work", "research", "experience", "writing", "about"];
  const navPaths = ["/", ...destinations.map((destination) => `/${destination}/`)];
  for (const path of [...navPaths, "/learn/", "/services/", "/contact/"]) {
    expect((await page.goto(baseURL + path))?.status()).toBe(200);
    const links = navigation.getByRole("link");
    await expect(links).toHaveCount(navPaths.length);
    for (const [index, href] of navPaths.entries()) {
      await expect(links.nth(index)).toHaveAttribute("href", href);
    }
  }
  await navigation.getByRole("link", { name: "Research", exact: true }).click();
  const caseStudies = page.getByRole("region", { name: "Interactive Research Case Studies" });
  await caseStudies.getByRole("link", { name: /JetSeg/ }).click();
  await expect(page).toHaveURL(new RegExp(route));
  await expect(page.getByRole("heading", { level: 1 })).toContainText("JetSeg");
  await context.close();
});

test("conceptual figures explain JetSeg without unpublished preprint artwork", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto(route);

  const flow = page.getByRole("list", { name: "Model inference flow" });
  const architecture = page.getByRole("figure").filter({ has: flow });
  await expect(architecture).toBeVisible();
  await expect(flow.locator("li > strong")).toHaveText(["Image", "JetNet", "RegSeg-derived decoder", "Segmentation"]);
  await expect(flow).toContainText("JetBlock");
  await expect(flow).toContainText("JetConv");
  await expect(flow).not.toContainText("JetLoss");
  await expect(architecture.getByText("Training objective · outside the inference path")).toBeVisible();
  await expect(architecture.locator("figcaption")).toContainText("Simplified from the preprint and public code.");

  const legend = page.getByRole("list", { name: "Illustrative classes" });
  const segmentation = page.getByRole("figure").filter({ has: legend });
  await expect(segmentation).toBeVisible();
  await expect(legend.getByRole("listitem")).toHaveText(["Sky", "Buildings", "Road", "Vehicle"]);
  await expect(segmentation.locator("figcaption")).toContainText("Not a CamVid image or JetSeg model output.");
  await expect(page.locator("[data-research-figure], [data-figure-inspect]")).toHaveCount(0);
  await expect(page.getByText("Inside JetSeg: explore the convolution design", { exact: true })).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await architecture.screenshot({ path: info.outputPath("conceptual-architecture.png") });
  await segmentation.screenshot({ path: info.outputPath("conceptual-segmentation.png") });
  expect(errors).toEqual([]);
});

test("each evidence link opens its canonical artifact by mouse and keyboard", async ({ page, context }) => {
  for (const artifact of jetseg.artifacts) {
    await context.route(artifact.url, (route) => route.fulfill({ contentType: "text/html", body: "Canonical artifact" }));
  }
  await page.goto(route);
  const evidence = page.getByRole("region", { name: "Inspect the work" });
  const links = evidence.getByRole("list", { name: "Public research artifacts" }).getByRole("link");
  await expect(links).toHaveCount(jetseg.artifacts.length);
  await links.first().focus();
  for (const [index, artifact] of jetseg.artifacts.entries()) {
    const link = links.nth(index);
    await expect(link).toHaveAccessibleName(`${artifact.label} (opens in a new tab)`);
    await expect(link).toHaveAttribute("href", artifact.url);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(link).toBeFocused();
    expect(await link.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe("solid");
    for (const activation of ["Enter", "click"]) {
      const popupPromise = page.waitForEvent("popup");
      if (activation === "Enter") await page.keyboard.press("Enter");
      else await link.click();
      const popup = await popupPromise;
      await popup.waitForLoadState();
      expect(popup.url()).toBe(artifact.url);
      await popup.close();
      await expect(page).toHaveURL(new RegExp(`${route}$`));
      await expect(link).toBeFocused();
    }
    await page.keyboard.press("Tab");
  }
});

test("research figures, paper access and brand assets work without JavaScript", async ({ browser, baseURL }, info) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: info.project.use.viewport });
  const page = await context.newPage();
  const paper = "https://arxiv.org/pdf/2305.11419";
  await context.route(paper, (route) => route.fulfill({ contentType: "text/html", body: "JetSeg preprint" }));
  await page.goto(baseURL + route);
  await expect(page.getByRole("list", { name: "Model inference flow" }).getByRole("listitem")).toHaveCount(4);
  await expect(page.getByRole("list", { name: "Illustrative classes" }).getByRole("listitem")).toHaveCount(4);
  await expect(page.locator("[data-research-figure], [data-figure-inspect]")).toHaveCount(0);
  const paperLink = page.getByRole("region", { name: "Inspect the work" }).getByRole("link", { name: /View Paper/ });
  await expect(paperLink).toHaveAttribute("href", paper);
  const popupPromise = page.waitForEvent("popup");
  await paperLink.click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL(paper);
  await popup.close();
  for (const name of ["github", "python", "pytorch"]) {
    expect((await page.request.get(baseURL + `/brands/${name}.svg`)).status()).toBe(200);
    const mark = page.locator(`img[src="/brands/${name}.svg"]`).first();
    await expect(mark).toHaveAttribute("aria-hidden", "true");
    await mark.scrollIntoViewIfNeeded();
    await expect.poll(() => mark.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await context.close();
});
