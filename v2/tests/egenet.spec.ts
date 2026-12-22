import { test, expect } from "@playwright/test";
import { egenet } from "../content/egenet";

const route = "/research/egenet/";

test("EGENet uses the shared pattern with qualified metrics and usable diagrams", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("response", (response) => { if (response.status() >= 400) errors.push(`${response.status()}: ${response.url()}`); });
  expect((await page.goto(route))?.status()).toBe(200);
  await expect(page).toHaveTitle(/EGENet.*Miguel López-Montiel/);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toContainText("EGENet");
  const sections = page.locator("article > section");
  await expect(sections).toHaveCount(6);
  for (const [index, title] of ["QUESTION", "APPROACH", "CONTRIBUTION", "EVALUATION", "TRANSLATION", "EVIDENCE"].entries()) {
    await expect(sections.nth(index)).toContainText(`${String(index + 1).padStart(2, "0")} / ${title}`);
  }
  await expect(page.getByRole("list", { name: "Model inference flow" }).locator("li")).toHaveCount(4);
  await expect(page.getByRole("list", { name: "Training and embedded inference workflow" }).locator("li")).toHaveCount(6);
  await expect(page.getByText("Class-balanced focal loss", { exact: true })).toBeVisible();
  await expect(page.locator("article")).not.toContainText("JetLoss");
  const evaluation = page.locator("#evaluation-heading").locator("..");
  const metrics = evaluation.locator("dl").filter({ hasText: "99.26%" });
  await expect(metrics.locator("dt").nth(0)).toHaveText("GTSRB test accuracy · all classes");
  await expect(metrics.locator("dd")).toHaveText(["99.26%", "253 FPS", "90 FPS"]);
  await expect(metrics.locator("dt").nth(1)).toContainText("Jetson AGX Xavier");
  await expect(metrics.locator("dt").nth(2)).toContainText("Jetson Nano");
  await expect(metrics.getByText("Paper-reported", { exact: true })).toHaveCount(3);
  await expect(evaluation).toContainText("EGENet Medium · 224 × 224 input");
  await expect(metrics).not.toContainText("99.58");
  await expect(metrics).not.toContainText("parameters");
  await expect(evaluation).toContainText("separate GTSRB comparison table reports 99.58%");
  await expect(evaluation).toContainText("published journal abstract reports 99.58% for GTSRB and 98.18% for LISAC");
  await expect(page.locator("#result-disclosure")).toContainText("not independently reproduced");
  for (const context of ["batch size", "warm-up", "precision mode", "power/operating mode", "typeset version"]) {
    await expect(page.locator("#result-disclosure")).toContainText(context);
  }
  await expect(page.getByRole("heading", { name: "Research → Apply → Build" })).toBeVisible();
  const stages = page.locator("#journey-heading").locator("..").locator("ol").first();
  await expect(stages.locator("strong")).toHaveText(["Research", "Apply", "Build"]);
  await expect(page.locator("article")).not.toContainText(/\bLead\b/);
  await expect(page.locator("#role-heading").locator("..")).toContainText("self-reported");
  await expect(page.locator("article")).toContainText("not real-world autonomous-driving deployment");
  await expect(page.locator("article")).toContainText("energy savings and business outcomes are not established");
  await expect(page.locator("article")).not.toContainText(/\.ai\/|\/tmp\/|0\.49|0\.4649/);
  for (const name of ["github", "python", "pytorch"]) {
    const mark = page.locator(`img[src="/brands/${name}.svg"]`).first();
    await expect(mark).toHaveAttribute("aria-hidden", "true");
    await mark.scrollIntoViewIfNeeded();
    await expect.poll(() => mark.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  for (const label of ["View Publication", "View Code"]) {
    const action = page.locator("article > header").getByRole("link", { name: new RegExp(label) });
    await expect(action).toBeVisible();
    expect((await action.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
  await page.screenshot({ path: info.outputPath("full-page.png"), fullPage: true });
  for (const [id, filename] of [["method-heading", "architecture"], ["evaluation-heading", "evaluation"], ["journey-heading", "workflow"]]) {
    await page.locator(`#${id}`).locator("../..").screenshot({ path: info.outputPath(`${filename}.png`) });
  }
  for (const name of ["Inspect the EBlock operation chain", "Research limitations and unresolved context"]) {
    const trigger = page.getByText(name, { exact: true });
    await trigger.focus();
    expect(await trigger.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe("solid");
    await page.keyboard.press("Enter");
    await expect(trigger.locator("..")).toHaveAttribute("open", "");
  }
  await expect(page.getByRole("list", { name: "ADDSC conceptual operations" })).toBeVisible();
  await expect(evaluation).toContainText("Class imbalance");
  await expect(evaluation).toContainText("long-term deployment stability");
  await page.screenshot({ path: info.outputPath("disclosures-open.png"), fullPage: true });
  await page.getByRole("link", { name: "Read measurement limitations" }).click();
  await expect(page.locator("#result-disclosure")).toBeInViewport();
  const paper = page.locator("article > header").getByRole("link", { name: /View Publication/ });
  await paper.focus();
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toContainText("View Code");
  expect(await page.locator(":focus").evaluate((el) => getComputedStyle(el).outlineStyle)).toBe("solid");
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await paper.evaluate((el) => getComputedStyle(el).transitionDuration)).toBe("0s");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link")).toHaveText([
    "Home", "Work", "Research", "Experience", "Writing", "About",
  ]);
  expect(errors).toEqual([]);
});

test("EGENet artifact actions navigate to canonical public destinations", async ({ page, context }) => {
  // Navigation is intercepted, not a claim of remote availability or open full text.
  for (const artifact of egenet.artifacts) await context.route(artifact.url, (route) => route.fulfill({ contentType: "text/html", body: "Canonical artifact" }));
  await page.goto(route);
  for (const surface of [page.locator("article > header"), page.locator("#evidence-heading").locator("..")]) {
  for (const artifact of egenet.artifacts) {
    const link = surface.getByRole("link", { name: new RegExp(artifact.label) });
    await expect(link).toHaveAttribute("href", artifact.url);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    const popupPromise = page.waitForEvent("popup");
    await link.click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    expect(popup.url()).toBe(artifact.url);
    await popup.close();
  }
  }
});

test("EGENet discovery and disclosures work without JavaScript", async ({ browser, baseURL }, info) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: info.project.use.viewport });
  const page = await context.newPage();
  await page.goto(baseURL + "/research/");
  await page.getByRole("link", { name: /EGENet/ }).click();
  await expect(page).toHaveURL(new RegExp(route));
  await page.getByText("Research limitations and unresolved context", { exact: true }).click();
  await expect(page.getByText("Energy consumption was not evaluated", { exact: false })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await context.close();
});

test("research-specific visuals preserve publication, architecture and measurement boundaries", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto(route);
  const publication = page.locator('[data-publication-mark]');
  await expect(publication).toContainText("SN Computer Science");
  await expect(publication).toContainText("Published by Springer Nature");
  await expect(publication).toContainText("Original Research · 2026");
  await expect(page.locator("article > header")).toContainText("Miguel López-Montiel, Ph.D.");
  await expect(page.locator("article > header")).toContainText("First author · research with five co-authors");
  await expect(publication.locator("img")).toHaveCount(0);
  await expect(publication.locator('[data-publication-glyph="generic-book"]')).toHaveAttribute("aria-hidden", "true");
  await expect(publication.locator('[data-publication-glyph] svg')).toHaveCount(1);
  // Original source figures remain unpublished until the applicable reuse rights are established.
  await expect(page.locator('[data-research-figure], [data-figure-inspect]')).toHaveCount(0);
  expect(await page.locator("article").innerHTML()).not.toMatch(/\.ai\/inbox|egenet-source\.zip|egenet-paper\.pdf|\/tmp\/|media\.springernature\.com/);
  await expect(page.locator('[data-domain-visual]')).toBeVisible();
  await expect(page.locator('[data-domain-visual]')).toContainText("Not dataset samples or model predictions");
  const domainBounds = await page.locator('[data-domain-visual]').boundingBox();
  const classBounds = await page.locator('[data-domain-visual]').getByText("Class", { exact: true }).boundingBox();
  expect(classBounds!.x + classBounds!.width).toBeLessThanOrEqual(domainBounds!.x + domainBounds!.width);
  const architecture = page.locator('[data-architecture-visual]');
  await expect(architecture).toBeVisible();
  if (page.viewportSize()!.width <= 1100) {
    expect(await architecture.getByRole("list", { name: "Model inference flow" }).locator("li").first().evaluate((el) => getComputedStyle(el, "::after").content)).toBe('"↓"');
  }
  await expect(architecture).toContainText("EGENet stages");
  await expect(architecture.locator("[data-feature-stage]")).toHaveCount(5);
  for (const text of ["112 × 112", "12 channels", "56 × 56", "48 channels", "28 × 28", "96 channels", "14 × 14", "192 channels", "7 × 7", "384 channels"]) await expect(architecture.getByText(text, { exact: true }).first()).toBeVisible();
  await expect(architecture.locator("figcaption")).toContainText("Website-native reconstruction");
  await expect(architecture).toContainText("WEB FIG. 01 · ARCHITECTURE");
  await expect(architecture).toContainText("Pooling + FC");
  await expect(architecture.locator("figcaption")).toContainText("not to scale");
  await page.locator("article > header").screenshot({ path: info.outputPath("hero.png") });
  await architecture.screenshot({ path: info.outputPath("architecture.png") });
  await page.locator("#problem-heading").locator("../..").screenshot({ path: info.outputPath("question.png") });
  await expect(architecture.getByRole("link", { name: "Python / PyTorch implementation context ↓" })).toHaveAttribute("href", "#evaluation-heading");
  const inspect = page.getByText("Inspect Medium architecture dimensions", { exact: true });
  await inspect.focus();
  expect(await inspect.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe("solid");
  await page.keyboard.press("Enter");
  await expect(inspect.locator("..")).toHaveAttribute("open", "");
  await expect(architecture).toContainText("112 × 112 × 12");
  await expect(architecture).toContainText("7 × 7 × 384");
  await architecture.screenshot({ path: info.outputPath("architecture-inspection.png") });
  await page.keyboard.press("Enter");
  await expect(inspect.locator("..")).not.toHaveAttribute("open", "");
  const addsc = page.locator('[data-addsc-visual]');
  await expect(addsc).toBeVisible();
  await expect(addsc.getByRole("list", { name: "ADDSC conceptual operations" }).locator("li")).toHaveCount(4);
  for (const label of ["Standard convolution", "Depthwise / separable", "Asymmetric operations", "ADDSC with dilation"]) {
    await expect(addsc.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(addsc).toContainText("not one cross-shaped kernel");
  await expect(addsc).toContainText("WEB FIG. 02 / ADDSC OPERATIONS");
  expect(await addsc.evaluate(el => !el.closest("details"))).toBeTruthy();
  await expect(addsc.getByText("EBlock (nonresidual)", { exact: true })).toBeVisible();
  await addsc.screenshot({ path: info.outputPath("addsc-default.png") });
  const addscTrigger = page.getByText("Inspect the EBlock operation chain", { exact: true });
  await addscTrigger.focus();
  expect(await addscTrigger.evaluate(el => getComputedStyle(el).outlineStyle)).toBe("solid");
  await page.keyboard.press("Space");
  await expect(addscTrigger.locator("..")).toHaveAttribute("open", "");
  await expect(addsc.getByRole("list", { name: "EBlock operations from Figure 2" }).locator("li")).toHaveText(["1 × 1 Conv", "1 × 3 ADDC", "3 × 1 ADDC", "1 × 5 ADDC", "5 × 1 ADDC", "1 × 7 ADDC", "7 × 1 ADDC", "1 × 1 Conv", "1 × 1 Conv + LeakyReLU"]);
  await addsc.screenshot({ path: info.outputPath("addsc.png") });
  await addscTrigger.focus();
  await page.keyboard.press("Space");
  const implementation = page.locator('[data-implementation-identity]');
  await implementation.scrollIntoViewIfNeeded();
  await expect(implementation).toContainText("Implementation language");
  await expect(implementation).toContainText("Model implementation · training");
  for (const name of ["python", "pytorch"]) {
    const mark = implementation.locator(`img[src="/brands/${name}.svg"]`);
    await expect(mark).toHaveCount(1);
    await expect(mark).toHaveAttribute("alt", "");
    await expect(mark).toHaveAttribute("aria-hidden", "true");
    await expect.poll(() => mark.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBeTruthy();
    await expect(page.locator(`img[src="/brands/${name}.svg"]`)).toHaveCount(1);
  }
  await expect(page.locator('img[src*="nvidia"], img[src*="jetson"], img[src*="springer"]')).toHaveCount(0);
  await expect(page.getByRole("list", { name: "Evaluation hardware progression" })).toContainText("NVIDIA RTX 2080");
  await expect(page.getByRole("list", { name: "Evaluation hardware progression" })).toContainText("Jetson AGX Xavier");
  await expect(page.getByRole("list", { name: "Evaluation hardware progression" })).toContainText("Jetson Nano");
  const throughput = page.locator('[data-throughput-visual]');
  await expect(throughput).toContainText("Paper-reported · EGENet Medium · 224 × 224");
  await expect(throughput).toContainText("WEB FIG. 03 / MODEL INFERENCE");
  await expect(throughput.locator("dt")).toContainText(["RTX 2080", "Jetson AGX Xavier", "Jetson Nano"]);
  await expect(throughput.locator("dd strong")).toHaveText(["766 FPS", "253 FPS", "90 FPS"]);
  await expect(throughput).not.toContainText("99.26");
  await expect(throughput).toContainText("not a power or energy-efficiency comparison");
  await expect(throughput).toContainText("not independently reproduced");
  await page.locator("#evaluation-heading").locator("../..").screenshot({ path: info.outputPath("evaluation.png") });
  await expect(page.getByRole("heading", { name: "Experimental setup" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Reported results" })).toBeVisible();
  await expect(page.locator("#result-disclosure")).toContainText("Measurement note");
  const pipeline = page.locator('[data-pipeline-visual]');
  await expect(pipeline.getByRole("list").locator("li strong")).toHaveText(egenet.workflow!.nodes.map((node) => node.name));
  await expect(pipeline).toContainText("Xavier / Nano");
  await expect(pipeline).toContainText("not production infrastructure");
  await pipeline.screenshot({ path: info.outputPath("pipeline.png") });
  const evidence = page.locator("#evidence-heading").locator("..");
  await expect(evidence.getByRole("list", { name: "Public research evidence" }).locator("li")).toHaveCount(3);
  const record = evidence.locator("[data-research-record]");
  await expect(record).toContainText("RESEARCH RECORD");
  await expect(record).toContainText("López-Montiel, M., et al.");
  await expect(record).toContainText("Traffic Sign Classification Using Real-Time GPU-Embedded Systems.");
  await expect(record.getByRole("link", { name: /10\.1007\/s42979-025-04634-6/ })).toHaveAttribute("href", "https://doi.org/10.1007/s42979-025-04634-6");
  await expect(evidence.getByText("PUBLICATION", { exact: true })).toBeVisible();
  for (const artifact of egenet.artifacts) {
    await expect(evidence.getByRole("link", { name: new RegExp(artifact.label) })).toHaveAttribute("href", artifact.url);
  }
  await evidence.screenshot({ path: info.outputPath("evidence.png") });
  expect(await page.locator("article svg").evaluateAll((icons) => icons.every((icon) => icon.getAttribute("aria-hidden") === "true"))).toBeTruthy();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await page.locator("h1").click();
  await page.screenshot({ path: info.outputPath("full-page.png"), fullPage: true });
  expect(errors).toEqual([]);
});
