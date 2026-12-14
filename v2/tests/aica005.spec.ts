import { expect, test } from "@playwright/test";
import { workload } from "../content/aica005";

const route = "/writing/ai-coding-agents-token-optimization/";
const privateLinks = 'a[href*="aica005-django-agent-workshop"][href^="http"]';
const noOverflow = async (page: import("@playwright/test").Page) => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
};

test("workshop overview explains the exercise without linking to the private lab", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  expect((await page.goto(route))?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AI Coding Agents: Resource-Aware Engineering");
  await expect(page.locator("article > section")).toHaveCount(1);
  await expect(page.locator('[data-diagram="dependency"]')).toBeVisible();
  await expect(page.getByText("Broken", { exact: true })).toBeVisible();
  await expect(page.getByText("Correct", { exact: true })).toBeVisible();
  await expect(page.getByText(workload.instance)).toBeVisible();
  await expect(page.getByRole("link", { name: "reported issue" })).toHaveAttribute("href", workload.issue);
  await expect(page.getByText("Verify & Compare")).toBeVisible();
  await expect(page.getByText("Same baseline · Same tests · Correctness · Time · Measured tokens · Evidence")).toBeVisible();
  await expect(page.getByText("The lab repository and Codespaces environment are private.", { exact: false })).toBeVisible();
  for (const path of ["/learn/", "/work/", "/work/aica005-django-agent-workshop/", route]) {
    await page.goto(path);
    await expect(page.locator(privateLinks)).toHaveCount(0);
  }
  await page.locator('article a[href="/writing/"]').click();
  await expect(page).toHaveURL(/\/writing\/$/);
  await page.goto(route);
  await noOverflow(page);
  expect(errors).toEqual([]);
  await page.screenshot({ path: info.outputPath("aica005-compact.png"), fullPage: true });
});

test("essential workshop context works without JavaScript", async ({ browser, baseURL }, info) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: info.project.use.viewport });
  const page = await context.newPage();
  await page.goto(baseURL + "/writing/");
  await page.getByRole("link", { name: /AI coding agents: token optimization/ }).click();
  await expect(page).toHaveURL(new RegExp(route));
  await expect(page.locator("article > section")).toHaveCount(1);
  await expect(page.getByText("Broken", { exact: true })).toBeVisible();
  await expect(page.getByText("Correct", { exact: true })).toBeVisible();
  await expect(page.getByText("The lab repository and Codespaces environment are private.", { exact: false })).toBeVisible();
  await noOverflow(page);
  await page.screenshot({ path: info.outputPath("aica005-compact-no-js.png"), fullPage: true });
  await context.close();
});
