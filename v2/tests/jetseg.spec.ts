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
  for (const path of ["/", "/work/", "/research/", "/writing/", "/about/", "/contact/"]) {
    expect((await page.goto(baseURL + path))?.status()).toBe(200);
    await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link")).toHaveCount(6);
  }
  await page.getByRole("navigation").getByRole("link", { name: "Research", exact: true }).click();
  await page.getByRole("link", { name: /JetSeg/ }).click();
  await expect(page).toHaveURL(new RegExp(route));
  await expect(page.getByRole("heading", { level: 1 })).toContainText("JetSeg");
  await context.close();
});


test("original figures resolve and support accessible full-size inspection", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto(route);
  const architecture = page.locator('[data-research-figure="jetseg-architecture"]');
  await expect(architecture.getByRole("heading", { name: "Original JetSeg architecture" })).toBeVisible();
  await expect(architecture.locator("figcaption")).toContainText("Tensor annotations");
  for (const figure of jetseg.researchFigures ?? []) {
    expect((await page.request.get(figure.src)).status()).toBe(200);
    if (figure.id === "jetseg-jetconv") {
      await page.getByText("Inside JetSeg: explore the convolution design", { exact: true }).click();
    }
    const artifact = page.locator(`[data-research-figure="${figure.id}"]`);
    const preview = artifact.locator("img").first();
    await expect(preview).toBeVisible();
    await preview.scrollIntoViewIfNeeded();
    await expect.poll(() => preview.evaluate((element) => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0 && !!element.alt)).toBeTruthy();
    const ratios = await preview.evaluate((element) => {
      const image = element as HTMLImageElement;
      const rect = image.getBoundingClientRect();
      return { natural: image.naturalWidth / image.naturalHeight, rendered: rect.width / rect.height };
    });
    expect(Math.abs(ratios.natural - ratios.rendered)).toBeLessThan(0.01);
    const trigger = artifact.getByRole("link", { name: /Inspect full size/ });
    await trigger.click();
    const dialog = artifact.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Close", exact: true })).toBeFocused();
    await expect(dialog.getByRole("img")).toBeVisible();
    await expect.poll(() => dialog.getByRole("img").evaluate((element) => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBeTruthy();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(dialog).toBeVisible();
    const region = dialog.getByRole("region");
    await region.focus();
    expect(await region.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe("solid");
    await dialog.screenshot({ path: info.outputPath(`${figure.id}-inspection.png`) });
    await dialog.getByRole("button", { name: "Close", exact: true }).click();
    await expect(trigger).toBeFocused();
    await artifact.screenshot({ path: info.outputPath(`${figure.id}.png`) });
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await expect(page.locator('[data-research-figure="jetseg-jetblock"]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("every inspect affordance opens its own asset and restores the page", async ({ page }) => {
  await page.goto(route);
  await page.getByText("Inside JetSeg: explore the convolution design", { exact: true }).click();
  for (const preview of await page.locator('[data-research-figure] > div > img').all()) {
    await preview.scrollIntoViewIfNeeded();
    await expect.poll(() => preview.evaluate((element) => (element as HTMLImageElement).complete && (element as HTMLImageElement).naturalWidth > 0)).toBeTruthy();
  }
  const triggers = page.locator('[data-figure-inspect]');
  await expect(triggers).toHaveCount(jetseg.researchFigures!.length);
  await expect(page.getByRole("link", { name: /Inspect full size/ })).toHaveCount(await triggers.count());
  for (const trigger of await triggers.all()) {
    await expect(trigger).toBeVisible();
    const src = await trigger.getAttribute("href");
    const id = await trigger.getAttribute("aria-controls");
    const dialog = page.locator(`#${id}`);
    await trigger.evaluate((element) => { element.scrollIntoView({ block: "center", behavior: "instant" }); (element as HTMLElement).focus({ preventScroll: true }); });
    const before = await page.evaluate(() => ({ y: scrollY, width: document.documentElement.clientWidth }));
    for (const activation of ["mouse", "Enter", "Space"]) {
      if (activation === "mouse") await trigger.click();
      else await trigger.press(activation);
      await expect(dialog).toBeVisible();
      await expect(page.locator("dialog[open]")).toHaveCount(1);
      await expect(dialog.locator("img")).toHaveAttribute("src", src!);
      expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe("hidden");
      await page.mouse.move(2, 2);
      await page.mouse.wheel(0, 400);
      await page.waitForTimeout(100);
      expect(await page.evaluate(() => scrollY)).toBe(before.y);
      expect(await page.evaluate(() => document.documentElement.clientWidth)).toBe(before.width);
      if (activation === "Enter") await dialog.getByRole("button", { name: "Close", exact: true }).click();
      else await page.keyboard.press("Escape");
      await expect(dialog).not.toBeVisible();
      await expect(trigger).toBeFocused();
      await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow)).toBe("");
      expect(await page.evaluate(() => scrollY)).toBe(before.y);
    }
    const original = trigger.locator("../..").getByRole("link", { name: /Open original asset/ });
    await expect(original).toHaveAttribute("href", src!);
    const popupPromise = page.waitForEvent("popup");
    await original.click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    expect(new URL(popup.url()).pathname).toBe(src);
    await popup.close();
  }
});

test("inspect links remain functional without JavaScript and brand assets resolve", async ({ browser, baseURL }, info) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: info.project.use.viewport });
  const page = await context.newPage();
  await page.goto(baseURL + route);
  await page.getByText("Inside JetSeg: explore the convolution design", { exact: true }).click();
  for (const trigger of await page.locator('[data-figure-inspect]').all()) {
    const src = await trigger.getAttribute("href");
    const popupPromise = page.waitForEvent("popup");
    await trigger.click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    expect(new URL(popup.url()).pathname).toBe(src);
    await popup.close();
  }
  for (const name of ["github", "python", "pytorch"]) {
    expect((await page.request.get(baseURL + `/brands/${name}.svg`)).status()).toBe(200);
    const mark = page.locator(`img[src="/brands/${name}.svg"]`).first();
    await expect(mark).toHaveAttribute("aria-hidden", "true");
    await mark.scrollIntoViewIfNeeded();
    await expect.poll(() => mark.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await context.close();
});
