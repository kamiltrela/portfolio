import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const publicDir = join(process.cwd(), "public");

// Reads width and height from a WebP (VP8, VP8L or VP8X) header.
function webpSize(file: string) {
  const b = readFileSync(file);
  const chunk = b.toString("ascii", 12, 16);
  if (chunk === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  if (chunk === "VP8L") {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
}

describe("site", () => {
  it("has working contact details", () => {
    expect(site.links.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
    expect(site.links.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\//);
    expect(site.links.github).toMatch(/^https:\/\/github\.com\//);
  });

  it("ships the CV", () => {
    const cv = readFileSync(join(publicDir, site.links.cv));
    expect(cv.subarray(0, 5).toString()).toBe("%PDF-");
  });
});

describe("projects", () => {
  it("have unique, URL-safe slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
  });

  for (const project of projects) {
    describe(project.slug, () => {
      it("has a full case study", () => {
        const { caseStudy } = project;
        expect(caseStudy.problem.length).toBeGreaterThan(40);
        expect(caseStudy.approach.length).toBeGreaterThan(0);
        expect(caseStudy.architecture.trim()).not.toBe("");
        expect(project.stack.length).toBeGreaterThan(0);
        expect(project.roles.length).toBeGreaterThan(0);
      });

      it("links to its source and, when live, its demo", () => {
        expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/kamiltrela\//);
        if (project.status === "live") expect(project.liveUrl).toMatch(/^https:\/\/[a-z.]*kamiltrela\.com/);
      });

      it.runIf(project.image)("has a screenshot whose declared size matches the file", () => {
        const image = project.image!;
        const file = join(publicDir, image.src);
        expect(existsSync(file)).toBe(true);
        expect(webpSize(file)).toEqual({ width: image.width, height: image.height });
        expect(image.alt.length).toBeGreaterThan(10);
      });
    });
  }
});
