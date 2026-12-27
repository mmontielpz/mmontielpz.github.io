import { expect, test } from "@playwright/test";

const labels = ["Home", "Work", "Research", "Services", "Contact", "Experience", "Writing", "About", "Learn", "Digital Card"];
const destinations = ["/", "/work/", "/research/", "/services/", "/contact/", "/experience/", "/writing/", "/about/", "/learn/", "/card/"];

test.describe("responsive header", () => {
  for (const width of [320, 375, 768, 1024, 1280, 1440]) {
    const narrow = width <= 650;

    test(`navigation and keyboard at ${width}px`, async ({ page }, info) => {
      test.skip(info.project.name !== "desktop", "The widths are set explicitly.");
      await page.setViewportSize({ width, height: 700 });
      await page.goto("/");
      const header = page.locator(".site-header");
      const nav = header.getByRole("navigation", { name: "Main navigation" });
      const home = header.getByRole("link", { name: /— Home$/ });
      const trigger = nav.locator("summary");
      const disclosure = trigger.locator("..");
      const panel = disclosure.locator(".nav-panel");

      await expect(home).toHaveAttribute("href", "/");
      await expect(home).toHaveAttribute("aria-current", "page");
      await expect(trigger).toHaveText("");
      await expect(trigger).toHaveAccessibleName("Navigation menu");
      await expect(trigger).toHaveAttribute("aria-controls", "header-menu");
      await expect(trigger.locator(".nav-open-icon")).toBeVisible();
      await expect(trigger.locator(".nav-close-icon")).toBeHidden();
      await expect(nav.getByRole("link")).toHaveCount(0);

      await home.focus();
      await page.keyboard.press("Tab");
      await expect(trigger).toBeFocused();
      await expect(trigger).toHaveCSS("outline-style", "solid");
      await page.keyboard.press("Enter");
      await expect(disclosure).toHaveAttribute("open", "");
      await expect(trigger.locator(".nav-open-icon")).toBeHidden();
      await expect(trigger.locator(".nav-close-icon")).toBeVisible();
      await expect(nav.getByRole("link")).toHaveText(labels);
      for (const [index, destination] of destinations.entries()) {
        await expect(nav.getByRole("link").nth(index)).toHaveAttribute("href", destination);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const box = (await panel.boundingBox())!;
      const triggerBox = (await trigger.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      if (narrow) {
        const headerBox = (await header.boundingBox())!;
        expect(box.x).toBe(0);
        expect(box.width).toBe(width);
        expect(box.y).toBeCloseTo(headerBox.y + headerBox.height, 0);
        expect(box.y + box.height).toBeCloseTo(700, 0);
        await expect(panel).toHaveCSS("background-color", "rgb(8, 8, 8)");
        await expect(page.locator("main")).toBeHidden();
      } else {
        expect(box.x + box.width).toBeCloseTo(triggerBox.x + triggerBox.width, 0);
        await expect(page.locator("main")).toBeVisible();
      }
      expect(triggerBox.width).toBeGreaterThanOrEqual(44);
      expect(triggerBox.height).toBeGreaterThanOrEqual(44);
      expect((await nav.getByRole("link", { name: "Contact" }).boundingBox())?.height).toBeGreaterThanOrEqual(44);
      await page.keyboard.press("Tab");
      const firstLink = panel.getByRole("link").first();
      await expect(firstLink).toBeFocused();
      await expect(firstLink).toHaveCSS("outline-style", "solid");
      await page.keyboard.press("Escape");
      await expect(panel).toBeHidden();
      await expect(trigger).toBeFocused();
      await expect(trigger.locator(".nav-open-icon")).toBeVisible();
      await expect(page.locator("main")).toBeVisible();

      if (!narrow) {
        await trigger.click();
        await page.mouse.click(1, 100);
        await expect(panel).toBeHidden();
        await trigger.click();
        await panel.getByRole("link").last().focus();
        await page.keyboard.press("Tab");
        await expect(page.getByRole("main").getByRole("link", { name: "Selected work", exact: true })).toBeFocused();
        await expect(panel).toBeHidden();
      }

      await trigger.click();
      await nav.getByRole("link", { name: "Services" }).click();
      await expect(page).toHaveURL(/\/services\/$/);
      await expect(panel).toBeHidden();
      await trigger.click();
      await expect(nav.getByRole("link", { name: "Services" })).toHaveAttribute("aria-current", "page");
      await nav.getByRole("link", { name: "Contact" }).focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/\/contact\/$/);
      await expect(panel).toBeHidden();
      await trigger.click();
      await expect(nav.getByRole("link", { name: "Contact" })).toHaveAttribute("aria-current", "page");
      await home.click();
      await expect(home).toHaveAttribute("aria-current", "page");
      await expect(panel).toBeHidden();
    });

    test(`native navigation fallback at ${width}px`, async ({ browser, baseURL }, info) => {
      test.skip(info.project.name !== "desktop", "The widths are set explicitly.");
      const short = width === 375;
      const context = await browser.newContext({ baseURL, javaScriptEnabled: false, colorScheme: "light", viewport: { width, height: short ? 290 : 700 } });
      try {
        const page = await context.newPage();
        await page.goto("/");
        await expect(page.locator("html")).toHaveCSS("background-color", "rgb(8, 8, 8)");
        const nav = page.getByRole("navigation", { name: "Main navigation" });
        const trigger = nav.locator("summary");
        await expect(trigger).toHaveAccessibleName("Navigation menu");
        await trigger.focus();
        await page.keyboard.press("Space");
        await expect(trigger.locator(".nav-close-icon")).toBeVisible();
        await expect(nav.getByRole("link")).toHaveText(labels);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        if (short) {
          const panel = nav.locator(".nav-panel");
          expect(await panel.evaluate((element) => element.scrollHeight > element.clientHeight)).toBeTruthy();
          await nav.getByRole("link", { name: "Digital Card" }).focus();
          expect(await panel.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
          await trigger.focus();
          await page.keyboard.press("Space");
          await expect(panel).toBeHidden();
          await expect(page.locator("main")).toBeVisible();
          await page.keyboard.press("Space");
        }
        await nav.getByRole("link", { name: "Learn" }).focus();
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL(/\/learn\/$/);
      } finally {
        await context.close();
      }
    });
  }
});

test("dark is declared in the document and ignores obsolete light preferences", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.emulateMedia({ colorScheme: "light" });
  await page.addInitScript(() => localStorage.setItem("ml-theme", "light"));
  await page.goto("/");
  await expect(page.locator('head meta[name="color-scheme"]')).toHaveAttribute("content", "dark");
  await expect(page.locator("html")).toHaveCSS("background-color", "rgb(8, 8, 8)");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await page.locator(".header-navigation summary").click();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/\/services\/$/);
  await page.reload();
  await expect(page.locator("html")).toHaveCSS("background-color", "rgb(8, 8, 8)");
  expect(errors).toEqual([]);
});

test("forced colors preserve menu visibility and keyboard focus", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active", colorScheme: "light" });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const trigger = nav.locator("summary");
  const panel = nav.locator(".nav-panel");
  const background = await page.locator("html").evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(background).not.toBe("rgb(8, 8, 8)");
  await expect(trigger.locator(".nav-open-icon")).not.toHaveCSS("stroke", background);
  await trigger.focus();
  await expect(trigger).toHaveCSS("outline-style", "solid");
  await expect(trigger).not.toHaveCSS("outline-color", background);
  await page.keyboard.press("Space");
  await expect(panel).toBeVisible();
  await expect(trigger.locator(".nav-close-icon")).not.toHaveCSS("stroke", background);
  const panelBackground = await panel.evaluate((element) => getComputedStyle(element).backgroundColor);
  const contact = panel.getByRole("link", { name: "Contact" });
  await expect(contact).not.toHaveCSS("color", panelBackground);
  await contact.focus();
  await expect(contact).not.toHaveCSS("outline-color", panelBackground);
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();
});
