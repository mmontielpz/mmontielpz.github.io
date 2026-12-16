import { expect, test } from "@playwright/test";

const navRoutes = ["/work/", "/research/", "/experience/", "/learn/", "/writing/", "/services/", "/about/"];
const allCoreRoutes = [
  "/",
  ...navRoutes,
  "/contact/",
  "/work/kuwaken/",
  "/work/tako/",
  "/work/jack/",
  "/writing/mle-from-scratch-01-linear-regression/",
  "/writing/mle-from-scratch-02-bias-variance-and-regularization/",
  "/writing/mle-from-scratch-03-optimization-and-gradient-descent/",
];

test("shared shell, navigation, and theme toggle resolve cleanly", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main-content");

  // Theme toggle
  const toggle = page.getByRole("button", { name: /Switch to (light|dark) theme/i });
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  for (const route of navRoutes) {
    await page.locator(`nav a[href="${route}"]`).first().click();
    await expect.poll(() => new URL(page.url()).pathname).toBe(route);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  }
  expect(errors).toEqual([]);
});

test("exported routes remain readable without JavaScript and have no broken images", async ({
  browser,
  baseURL,
}, info) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: info.project.use.viewport });
  const page = await context.newPage();
  for (const route of allCoreRoutes) {
    expect((await page.goto(baseURL + route))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    const broken = await page.evaluate(
      () => [...document.querySelectorAll("img")].filter((i) => !i.complete || i.naturalWidth === 0).length,
    );
    expect(broken).toBe(0);
  }
  await context.close();
});
