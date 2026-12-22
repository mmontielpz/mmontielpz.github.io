import { expect, test } from "@playwright/test";

const origin = "https://miguelmontiel.com";
const preview = `${origin}/og-image.png`;
const identity = "Miguel López-Montiel, Ph.D.";
const specialization = "Machine Learning Engineer";

test("homepage gives readers a keyboard-accessible path from expertise to work and contact", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1, name: specialization })).toBeVisible();
  await expect(page.locator(".site-header").getByText(identity, { exact: true })).toBeVisible();
  await expect(main.getByText(identity, { exact: true })).toHaveCount(0);
  await expect(main.getByRole("link", { name: "Google Scholar" })).toHaveAttribute("href", "https://scholar.google.com/citations?user=ejQAKasAAAAJ");
  await expect(main.getByRole("heading", { level: 2 })).toHaveText([
    "Selected work", "Research & publications", "Writing, teaching & speaking", "Expertise & collaboration",
  ]);
  const selected = main.getByRole("link", { name: "Selected work", exact: true });
  await selected.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#selected-work$/);
  await expect(page.getByRole("region", { name: "Selected work" })).toBeFocused();

  const work = main.getByRole("region", { name: "Selected work" });
  await expect(work.getByRole("heading", { level: 3 })).toHaveText(["EGENet", "KUWAKEN", "JetSeg", "Vision-Guided Pick and Place System"]);
  await expect(work.getByRole("link", { name: "Case study for KUWAKEN" })).toHaveAttribute("href", "/work/kuwaken/");
  await expect(work.getByRole("link", { name: "Case study for JetSeg" })).toHaveAttribute("href", "/research/jetseg/");
  await expect(work.getByRole("link", { name: "Case study for EGENet" })).toHaveAttribute("href", "/research/egenet/");
  const darkMark = work.locator('img[src="/projects/kuwaken-dark.svg"]');
  const lightMark = work.locator('img[src="/projects/kuwaken-light.svg"]');
  await expect(darkMark).toBeVisible();
  await expect(lightMark).toBeHidden();

  const theme = page.getByRole("button", { name: "Switch to light theme" });
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(darkMark).toBeHidden();
  await expect(lightMark).toBeVisible();
  await expect.poll(() => lightMark.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  const collaboration = main.getByRole("region", { name: "Expertise & collaboration" });
  await expect(collaboration.getByRole("link", { name: "Digital business card" })).toHaveAttribute("href", "/card/");
  await collaboration.getByRole("link", { name: "Contact & profiles" }).click();
  await expect(page).toHaveURL(/\/contact\/$/);

  await page.goto("/");
  await main.getByRole("link", { name: "Full professional journey" }).click();
  await expect(page).toHaveURL(/\/experience\/$/);
  const timeline = main.getByRole("region", { name: "Professional roles" }).or(main.getByRole("region", { name: "Education" }));
  await expect(main.getByRole("list", { name: "Education" }).getByRole("heading", { name: "Computer Engineer (B.Eng.)" })).toBeVisible();
  await expect(main.getByRole("list", { name: "Education" })).not.toContainText("MBA in Senior Management and Leadership");
  await expect(timeline.getByRole("heading", { name: "Data Science Manager", exact: true })).toBeVisible();
  await expect(timeline.getByRole("heading", { name: "Assistant Professor", exact: true })).toBeVisible();
  await expect(main).not.toContainText("Associate Professor");
  await expect(main.locator("#career-heading")).toContainText("April 15, 2024");
  await expect(timeline.getByRole("heading", { name: "Graduate Researcher", exact: true })).toBeVisible();
  await expect(main.getByRole("list", { name: "Education" }).getByRole("heading", { name: "Diploma in Cybersecurity" })).toBeVisible();
  const employer = main.getByRole("region", { name: "Applied AI at ITJ Solutions" });
  await expect(employer.locator("h2 ~ *")).toHaveText("Technical leadership and collaborative engineering across enterprise generative AI, document intelligence, predictive analytics, and agentic AI systems.");
  await expect(main.getByRole("region", { name: "Collaborative technical experience" })).toContainText("AWS Bedrock, EC2, S3, Lambda, ECS/EKS");
  await expect(main.getByRole("list", { name: "Research milestones" }).locator("#talks").getByRole("link", { name: "Workshop overview" })).toHaveAttribute("href", "/writing/ai-coding-agents-token-optimization/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});

test("dark panels keep light text in the light theme and the journey reads newest first", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("ml-theme", "light"));
  for (const [path, selector] of [
    ["/research/egenet/", "main [class*='_results'] dd"],
    ["/research/jetseg/", "main [class*='_results'] dd"],
    ["/writing/ai-coding-agents-token-optimization/", "main figcaption"],
  ]) {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page.locator(selector).first()).toHaveCSS("color", "rgb(245, 245, 245)");
  }
  await page.goto("/experience/");
  const periods = await page.getByRole("list", { name: "Research milestones" }).locator(":scope > li > p").allTextContents();
  const position = (text: string) => periods.findIndex((period) => period.startsWith(text));
  const newestFirst = ["Jul 22, 2026", "Dec 18, 2025", "Sep 16, 2025", "Feb 28, 2025", "Oct 4, 2023", "May 19, 2023", "May 17, 2023"];
  expect(newestFirst.map(position)).toEqual(newestFirst.map(position).toSorted((a, b) => a - b));
  expect(position("Jul 22, 2026")).toBeGreaterThan(-1);
});

test("research page does not scroll sideways at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/research/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
});

test("static pages have page-specific social metadata and a shared 1200 × 630 PNG", async ({ browser, baseURL, request }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  const pages = [
    ["/", `${identity} | ${specialization}`],
    ["/work/kuwaken/", `KUWAKEN — Case Study | ${identity}`],
    ["/research/jetseg/", `JetSeg — Embedded GPU Segmentation | ${identity}`],
    ["/research/egenet/", `EGENet — Embedded Traffic-Sign Classification | ${identity}`],
    ["/writing/", `Writing | ${identity}`],
    ["/writing/ai-coding-agents-token-optimization/", `AI Coding Agents: Resource-Aware Engineering Workshop | ${identity}`],
    ["/writing/mle-from-scratch-01-linear-regression/", `MLE #1: Linear regression | ${identity}`],
  ];
  const descriptions = new Set<string>();
  for (const [path, title] of pages) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(title);
    const head = page.locator("head");
    const description = await head.locator('meta[name="description"]').getAttribute("content");
    expect(description).toBeTruthy();
    descriptions.add(description!);
    const shared = path === "/" ? {
      title: `${identity} | ${specialization}`,
      description: "Hands-on Machine Learning Engineer focused on Applied AI, Computer Vision, and Efficient ML — peer-reviewed research and open-source PyTorch and Python AI systems.",
    } : { title, description: description! };
    for (const [property, content] of Object.entries({
      "og:title": shared.title, "og:description": shared.description, "og:url": `${origin}${path}`,
      "og:image": preview, "og:image:width": "1200", "og:image:height": "630",
      "og:image:alt": `M monogram, the personal mark of ${identity}`,
    })) {
      await expect(head.locator(`meta[property="${property}"]`)).toHaveAttribute("content", content);
    }
    await expect(head.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    await expect(head.locator('meta[name="twitter:image"]')).toHaveAttribute("content", preview);
    await expect(head.locator('meta[name="twitter:title"]')).toHaveAttribute("content", shared.title);
    await expect(head.locator('meta[name="twitter:description"]')).toHaveAttribute("content", shared.description);
    await expect(head.locator('meta[name="twitter:image:alt"]')).toHaveAttribute("content", `M monogram, the personal mark of ${identity}`);
    await expect(head.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}${path}`);
    await expect(head.locator('link[rel="icon"]')).toHaveAttribute("href", "/favicon.svg");
  }
  expect(descriptions.size).toBe(pages.length);
  const person = JSON.parse(await page.locator('head script[type="application/ld+json"]').textContent() ?? "null");
  expect(person).toMatchObject({ "@type": "Person", name: "Miguel Angel Lopez-Montiel", jobTitle: specialization });
  expect(person.sameAs).toContain("https://orcid.org/0000-0001-5367-9801");
  await context.close();

  const image = await request.get(new URL(preview).pathname);
  expect(image.ok()).toBeTruthy();
  expect(image.headers()["content-type"]).toContain("image/png");
  const png = await image.body();
  expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  expect((await request.get("/favicon.svg")).ok()).toBeTruthy();
});

test("experience and research list verified service, honors and roles", async ({ page }) => {
  await page.goto("/experience/");
  const main = page.getByRole("main");
  await expect(main.getByRole("region", { name: "Academic service" })).toContainText("Neural Computing and Applications and Cybernetics and Systems");
  await expect(main.getByRole("region", { name: "Honors and awards" }).getByRole("listitem")).toHaveCount(4);
  await expect(main.getByRole("listitem").filter({ hasText: "Quantum computing meets skin cancer diagnosis. SPIE" })).toContainText("Coauthor.");
  await page.goto("/research/");
  const highlights = page.getByRole("region", { name: "Peer-reviewed publication highlights" });
  await expect(highlights.getByRole("heading", { level: 3 })).toHaveCount(3);
  for (const doi of ["10.1007/s42979-025-04634-6", "10.3390/mca30020024", "10.1109/ACCESS.2021.3097969"]) {
    await expect(highlights).toContainText(`DOI: ${doi}`);
  }
  await expect(page.getByRole("region", { name: "Applied and collaborative research" }).getByRole("heading", { level: 3 })).toHaveCount(3);
  await expect(page.getByRole("main").getByRole("link", { name: "DBLP" })).toHaveAttribute("href", "https://dblp.org/pid/298/2846.html");
});

test("contact headings step down one level at a time", async ({ page }) => {
  await page.goto("/contact/");
  await expect(page.locator('a[href*="x.com/mmontielpz"]')).toHaveCount(0);
  await expect(page.locator('a[href*="huggingface.co/mmontielpz"]')).toHaveCount(0);
  await expect(page.getByRole("main").getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/miguel-angel-lopez-montiel/");
  const levels = await page.getByRole("main").locator("h1, h2, h3").evaluateAll((nodes) => nodes.map((node) => Number(node.tagName[1])));
  expect(levels.every((level, index) => index === 0 || level - levels[index - 1] <= 1)).toBe(true);
});

test("publication record, advisors and metrics carry their source", async ({ page }) => {
  await page.goto("/research/");
  const list = page.getByRole("region", { name: "Publications and preprints" });
  await expect(list.locator(".pub-item")).toHaveCount(22);
  const aristas = list.locator(".pub-item").filter({ hasText: "Algoritmo de procesamiento de imágenes para señales de tránsito" });
  await expect(aristas).toContainText("ISSN 2007-9478");
  await expect(aristas.getByRole("link")).toHaveAttribute("href", "https://repositorio.cetys.mx/handle/60000/581");
  for (const part of ["_1", "_2", "_4", "_18"]) await expect(list.getByText(`DOI: 10.1007/978-3-031-85614-3${part}`, { exact: true })).toHaveCount(1);
  await expect(list).toContainText("December 15, 2026: 158 citations, h-index 6, i10-index 4.");
  await page.goto("/research/traffic-sign-detection/");
  await expect(page.getByRole("main")).toContainText("Thesis advisors: Dr. Moisés Sánchez Adame and Dr. Ulises Orozco Rosas.");
  await page.goto("/research/egenet/");
  await expect(page.getByRole("main")).toContainText("11.47 ms latency on that device, which converts to about 87 FPS");
});

test("unsupported supervision and committee claims are not published", async ({ page }) => {
  await page.goto("/experience/");
  await expect(page.getByRole("main")).not.toContainText(/thesis supervision|examination committee/i);
  await page.goto("/learn/");
  await expect(page.getByRole("main")).toContainText("Assistant Professor");
  await expect(page.getByRole("main")).not.toContainText("Associate Professor");
  await expect(page.getByRole("main").getByRole("link", { name: "Talks & Workshops" })).toHaveAttribute("href", "/experience/#talks-heading");
  await page.goto("/services/");
  await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toHaveText("Expertise & Collaboration");
  await expect(page.getByRole("main")).not.toContainText("observability pipelines");
  await expect(page.getByRole("main").locator('a[href="/work/karasu/"]')).toHaveCount(0);
  await page.goto("/contact/");
  await expect(page.getByRole("main").locator('a[href="mailto:mmontielpz@gmail.com"]')).toBeVisible();
  await expect(page.getByRole("main").locator('a[href="/card/"]').first()).toBeVisible();
  await expect(page.getByRole("main").locator('a[href="/card/?view=qr"]')).toBeVisible();
  await page.goto("/work/");
  await expect(page.getByRole("main").getByRole("heading", { level: 2 })).toHaveText([
    "Featured Projects",
    "Open Source & Engineering",
    "Research & Educational Projects",
  ]);
});

test("ITJ teaching is attributed as shared and training is not presented as certification", async ({ page }) => {
  await page.goto("/experience/");
  const talks = page.getByRole("region", { name: "Talks and workshops" });
  await expect(talks.getByRole("listitem").filter({ hasText: "ITJ miCoach" })).toHaveCount(3);
  await expect(talks).not.toContainText("Transformers with Hugging Face");
  await expect(page.getByRole("region", { name: "Professional development" })).toContainText("preparation program, ITJ internal training");
});

test("search metadata names the published identity and every publication", async ({ page, request }) => {
  const origin = "https://miguelmontiel.com";
  const data = async (path: string) => {
    await page.goto(path);
    return (await page.locator('script[type="application/ld+json"]').allTextContents()).map((text) => JSON.parse(text));
  };

  const [person, website] = await data("/");
  expect(person.alternateName).toContain("Miguel Lopez-Montiel");
  expect(person.sameAs).toContain("https://openalex.org/A5065191681");
  expect(website).toMatchObject({ "@type": "WebSite", publisher: { "@id": person["@id"] } });
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Miguel Lopez-Montiel/);

  const [, profile] = await data("/about/");
  expect(profile).toMatchObject({ "@type": "ProfilePage", mainEntity: { "@id": person["@id"] } });
  await expect(page.getByRole("main")).toContainText("published as Miguel Lopez-Montiel");

  const [, list] = await data("/research/");
  expect(list.itemListElement).toHaveLength(22);
  expect(list.itemListElement.filter((entry: { item: { identifier?: unknown } }) => entry.item.identifier)).toHaveLength(21);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const slug of ["egenet", "jetseg"]) {
    await page.goto(`/work/${slug}/`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}/research/${slug}/`);
    expect(sitemap).not.toContain(`<loc>${origin}/work/${slug}/</loc>`);
  }

  await page.goto("/experience/");
  await expect(page.getByRole("main")).not.toContainText("department website");
});

test("design: featured work follows the hero and secondary pages stay reachable", async ({ page }) => {
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 2, name: "Selected work" });
  if (page.viewportSize()!.width >= 1280) expect((await heading.boundingBox())!.y).toBeLessThan(page.viewportSize()!.height);
  const mainNav = page.getByRole("navigation", { name: "Main navigation" });
  await expect(mainNav.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
  await expect(page.locator(".site-footer")).toContainText("Build. Learn. Share.");
  const secondary = page.getByRole("navigation", { name: "Secondary navigation" });
  await expect(secondary.getByRole("link")).toHaveText(["Learn", "Expertise & Collaboration", "Contact & profiles", "Digital Card"]);
  await page.goto("/research/egenet/");
  await expect(mainNav.getByRole("link", { name: "Research" })).toHaveAttribute("aria-current", "page");
  await expect(mainNav.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current", "page");
});

test("design: no page scrolls sideways at any target width", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "widths are set explicitly");
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/work/", "/research/", "/experience/", "/writing/", "/learn/", "/services/", "/about/", "/contact/"]) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${path} at ${width}`).toBeLessThanOrEqual(0);
    }
  }
});

test("the approved portrait is on Home and About, described, loaded and referenced for the person", async ({ page, request }) => {
  for (const path of ["/about/", "/"]) {
    await page.goto(path);
    const image = page.locator("[data-professional-portrait] img");
    await expect(image).toHaveAttribute("alt", /portrait of Miguel López-Montiel/i);
    await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBe(660);
    const box = (await image.boundingBox())!;
    expect(Math.abs(box.width - box.height)).toBeLessThan(1);
  }
  const data = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(data.join(" ")).toContain("https://miguelmontiel.com/portraits/miguel-lopez.jpg");
  expect((await request.get("/portraits/miguel-lopez.webp")).status()).toBe(200);
  expect((await request.get("/portraits/miguel-lopez.jpg")).status()).toBe(200);
});
