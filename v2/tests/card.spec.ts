import { expect, test } from "@playwright/test";
import { site } from "../content/site";

test.describe("Interactive Digital Business Card (/card/)", () => {
  test("/card/ opens professional identity face by default with channels primary and utility row", async ({
    page,
    request,
  }) => {
    const response = await page.goto("/card/");
    expect(response?.status()).toBe(200);

    await expect(page.locator(".site-header")).toBeHidden();
    await expect(page.locator(".site-footer")).toBeHidden();

    const flipper = page.locator("[data-face]");
    await expect(flipper).toHaveAttribute("data-face", "info");

    const infoFace = page.locator('[data-card-face="info"]');
    const qrFace = page.locator('[data-card-face="qr"]');
    await expect(infoFace).toHaveAttribute("aria-hidden", "false");
    await expect(qrFace).toHaveAttribute("aria-hidden", "true");
    await expect(qrFace).toHaveAttribute("inert", "");

    const avatar = infoFace.locator('img[src="/portraits/miguel-lopez.webp"]');
    await expect(avatar).toBeVisible();
    await expect.poll(() => avatar.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBe(660);
    await expect(infoFace.getByText("Miguel López-Montiel, Ph.D.")).toBeVisible();
    await expect(infoFace.getByText("Machine Learning Engineer", { exact: true })).toBeVisible();
    await expect(infoFace.getByText("Computer Vision, Efficient ML & Applied AI")).toBeVisible();
    await expect(infoFace.getByText("Tijuana, Mexico")).toBeVisible();
    await expect(infoFace.getByText("Tap to flip")).toBeVisible();

    // Save Contact label omits visible .vcf while preserving vCard href
    const saveLink = infoFace.locator('a[href="/miguel-lopez-montiel.vcf"]');
    await expect(saveLink).toHaveText("Save Contact");

    const text = await infoFace.innerText();
    expect(text).not.toMatch(/\+\d{1,3}[\s-]?\d{3}|\bTEL:/);
    expect(text).not.toContain("Data Science Manager");
    expect(text).not.toContain(".vcf");

    for (const href of [
      "https://www.linkedin.com/in/miguel-angel-lopez-montiel/",
      "https://github.com/mmontielpz",
      "https://scholar.google.com/citations?user=ejQAKasAAAAJ",
      "https://orcid.org/0000-0001-5367-9801",
      `mailto:${site.contactEmail}`,
    ]) {
      await expect(infoFace.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const vcf = await request.get("/miguel-lopez-montiel.vcf");
    expect(vcf.status()).toBe(200);
    const vcfText = await vcf.text();
    expect(vcfText).toContain("BEGIN:VCARD");
    expect(vcfText).toContain("FN:Miguel López-Montiel, Ph.D.");
    expect(vcfText).toContain(`EMAIL;TYPE=INTERNET,WORK:${site.contactEmail}`);
    expect(vcfText).not.toContain("TEL:");

    const homeUrl = new URL("/", page.url()).href;
    const websiteLink = infoFace.getByRole("link", { name: "Website", exact: true });
    await expect(websiteLink).toHaveAttribute("href", "/");
    await websiteLink.click();
    await expect(page).toHaveURL(homeUrl);
    await expect(page.getByRole("heading", { name: "Machine Learning Engineer", exact: true })).toBeVisible();
  });

  test("/card/?view=qr opens QR face with large QR and balanced mobile/desktop scale", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    const response = await page.goto("/card/?view=qr");
    expect(response?.status()).toBe(200);

    const flipper = page.locator("[data-face]");
    await expect(flipper).toHaveAttribute("data-face", "qr");

    const qrFace = page.locator('[data-card-face="qr"]');
    const infoFace = page.locator('[data-card-face="info"]');
    await expect(qrFace).toHaveAttribute("aria-hidden", "false");
    await expect(infoFace).toHaveAttribute("aria-hidden", "true");
    await expect(infoFace).toHaveAttribute("inert", "");

    const qr = qrFace.locator('img[src="/card-qr.svg"]');
    await expect(qr).toBeVisible();
    const naturalWidth = await qr.evaluate((el: HTMLImageElement) => el.naturalWidth);
    expect(naturalWidth).toBeGreaterThan(0);

    // Verify 1:1 square QR layout box even at narrow 320x568 viewport
    await page.setViewportSize({ width: 320, height: 568 });
    await expect
      .poll(() =>
        qr.evaluate((el: HTMLImageElement) => Math.abs(el.clientWidth - el.clientHeight)),
      )
      .toBeLessThan(2);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });

  test("surface click and corner button flip card while nested actions and QR never trigger accidental flip", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {});
    await page.goto("/card/");

    const flipper = page.locator("[data-face]");
    await expect(flipper).toHaveAttribute("data-face", "info");

    // Clicking Copy Link does NOT flip
    await page.getByRole("button", { name: /Copy Link/i }).click();
    await expect(flipper).toHaveAttribute("data-face", "info");
    await expect(page.locator('[role="status"]')).not.toBeEmpty();

    // Keyboard-accessible corner flip button flips to QR
    const toQrBtn = page.getByRole("button", { name: "Flip card to QR code" });
    await toQrBtn.focus();
    await page.keyboard.press("Enter");
    await expect(flipper).toHaveAttribute("data-face", "qr");
    await expect(page).toHaveURL(/\/card\/\?view=qr$/);

    // Clicking inside the QR wrapper does NOT flip
    await page.locator("[data-no-flip]").click();
    await expect(flipper).toHaveAttribute("data-face", "qr");

    // Clicking non-interactive surface ("Tap to flip") flips back to info
    await page.locator('[data-card-face="qr"]').getByText("Tap to flip").click();
    await expect(flipper).toHaveAttribute("data-face", "info");
    await expect(page).toHaveURL(/\/card\/$/);
  });
});
