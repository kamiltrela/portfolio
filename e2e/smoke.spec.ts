import { expect, test, type Page } from "@playwright/test";
import { projects } from "../src/content/projects";
import { site } from "../src/content/site";

const NOT_FOUND_HEADING = "Nothing here.";

// Fails the test on any console error or uncaught exception.
function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

test("home page lists every project and links to the CV", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(site.name);
  for (const p of projects) {
    await expect(page.getByRole("link", { name: new RegExp(p.title) })).toBeVisible();
  }
  await expect(page.getByRole("link", { name: "Download CV" })).toHaveAttribute("href", site.links.cv);
  expect(errors).toEqual([]);
});

for (const project of projects) {
  test(`case study: ${project.slug}`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/");
    await page.getByRole("link", { name: new RegExp(project.title) }).click();
    await expect(page).toHaveURL(`/projects/${project.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.title);
    await expect(page.getByRole("heading", { name: "The problem" })).toBeVisible();
    await expect(page).toHaveTitle(new RegExp(project.title));

    if (project.image) {
      const img = page.getByRole("img", { name: project.image.alt });
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();
      expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
    if (project.status === "live" && project.liveUrl) {
      await expect(page.getByRole("link", { name: /Live demo/ })).toHaveAttribute("href", project.liveUrl);
    }

    // The page must not scroll sideways on a phone.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("every internal link and asset resolves", async ({ page, request }) => {
  const paths = new Set<string>(["/", "/robots.txt", "/sitemap.xml", "/opengraph-image", "/api/health"]);
  for (const url of ["/", ...projects.map((p) => `/projects/${p.slug}`)]) {
    await page.goto(url);
    const hrefs = await page.locator("a[href^='/'], img[src^='/']").evaluateAll((els) =>
      els.map((el) => el.getAttribute("href") ?? el.getAttribute("src") ?? ""),
    );
    hrefs.forEach((h) => paths.add(h.split("#")[0] || "/"));
    const og = await page.locator("meta[property='og:image']").getAttribute("content");
    if (og) paths.add(new URL(og).pathname);
  }
  for (const path of paths) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
  const cv = await request.get(site.links.cv);
  expect(cv.headers()["content-type"]).toContain("application/pdf");
});

// With Cache Components the page shell can start streaming before notFound()
// runs, so the status may be 200. Next.js then marks the page noindex.
test("unknown project shows the not-found page and isn't indexed", async ({ page }) => {
  const res = await page.goto("/projects/does-not-exist");
  expect([200, 404]).toContain(res?.status());
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(NOT_FOUND_HEADING);
  await expect(page.locator("meta[name='robots']")).toHaveAttribute("content", /noindex/);
});
