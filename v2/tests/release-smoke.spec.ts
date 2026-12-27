import { expect, test } from "@playwright/test";
import { site } from "../content/site";

test.use({ viewport: { width: 390, height: 600 } });

test("mobile menu and project inquiry work on the static export", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const menu = nav.locator("summary");
  await expect(menu).toHaveAccessibleName("Navigation menu");
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(nav.getByRole("link", { name: "Services" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Contact" })).toBeVisible();
  await expect(page.locator("main")).toBeHidden();
  const panel = await nav.locator("ul").boundingBox();
  expect(panel?.width).toBe(390);
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(page.locator("main")).toBeVisible();

  await page.getByRole("link", { name: "independent AI research and engineering services" }).click();
  await expect(page).toHaveURL(/\/services\/$/);
  const discuss = page.getByRole("link", { name: "Discuss a project" });
  await discuss.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/contact\/#project-inquiry$/);
  await expect(page.getByRole("heading", { name: "Project inquiries" })).toBeFocused();
  const inquiry = new URL((await page.getByRole("link", { name: "Email a project inquiry" }).getAttribute("href"))!);
  expect(inquiry.protocol).toBe("mailto:");
  expect(inquiry.pathname).toBe(site.contactEmail);
  expect(inquiry.searchParams.get("subject")).toBe("Independent AI project inquiry");
  expect(inquiry.searchParams.get("body")?.split("\r\n").map((field) => field.trim())).toEqual([
    "Organization or team:", "Technical problem:", "Desired outcome:", "Expected timeline:", "Constraints:",
  ]);
  const card = await request.get("/miguel-lopez-montiel.vcf");
  expect(card.ok()).toBeTruthy();
  const emailLines = (await card.text()).split(/\r?\n/).filter((line) => /^EMAIL[;:]/i.test(line));
  expect(emailLines).toEqual([`EMAIL;TYPE=INTERNET,WORK:${site.contactEmail}`]);
  expect(errors).toEqual([]);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the native mobile menu reaches research and closes by keyboard", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    const menu = nav.locator("summary");
    await menu.focus();
    await page.keyboard.press("Space");
    await expect(nav.getByRole("link", { name: "Research" })).toBeVisible();
    await page.keyboard.press("Space");
    await expect(nav.getByRole("link", { name: "Research" })).toBeHidden();
    await page.keyboard.press("Space");
    await nav.getByRole("link", { name: "Research" }).click();
    await expect(page).toHaveURL(/\/research\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
