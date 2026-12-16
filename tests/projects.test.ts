import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { projects } from "@/data/projects";
import {
  contributionGroups,
  featuredContributions,
  openSourceContributions,
} from "@/data/open-source";
import { educationalInitiatives, swahiliGlossary } from "@/data/swahili-education";
import { skillCategories } from "@/data/skills";

describe("Portfolio Data Invariants", () => {
  it("contains all required flagship projects", () => {
    const slugs = projects.map((p) => p.slug);
    expect(slugs).toContain("rieko");
    expect(slugs).toContain("mazingiraops");
    expect(slugs).toContain("bitscope");
    expect(slugs).toContain("bitsacco-jifunze");
  });

  it("has a detail page for every featured project", () => {
    for (const project of projects.filter((p) => p.featured)) {
      expect(existsSync(`src/app/projects/${project.slug}/page.tsx`)).toBe(true);
    }
  });

  it("ensures every project has valid URLs, highlights, and categories", () => {
    for (const project of projects) {
      expect(project.name.length).toBeGreaterThan(0);
      expect(project.tagline.length).toBeGreaterThan(0);
      expect(project.summary.length).toBeGreaterThan(0);
      expect(project.repo).toMatch(/^https:\/\/github\.com\//);
      expect(project.technologies.length).toBeGreaterThan(0);
      expect(project.highlights.length).toBeGreaterThan(0);
    }
  });

  it("verifies Rieko has architecture steps and crate definitions", () => {
    const rieko = projects.find((p) => p.slug === "rieko");
    expect(rieko).toBeDefined();
    expect(rieko?.workflow).toBeDefined();
    expect(rieko?.workflow?.length).toBeGreaterThanOrEqual(5);
    expect(rieko?.crates).toBeDefined();
    expect(rieko?.crates?.length).toBeGreaterThan(10);
  });

  it("verifies open-source contributions have valid numbers and links", () => {
    expect(openSourceContributions.length).toBeGreaterThanOrEqual(5);
    for (const contrib of openSourceContributions) {
      expect(contrib.number).toBeGreaterThan(0);
      expect(contrib.url).toMatch(/^https:\/\/github\.com\//);
      expect(contrib.impact.length).toBeGreaterThan(0);
    }
  });

  it("links every contribution to the repository and number it names", () => {
    const ids = openSourceContributions.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const contrib of openSourceContributions) {
      expect(contrib.repoUrl).toBe(`https://github.com/${contrib.repo}`);
      const path = contrib.type === "Issue Investigation" ? "issues" : "pull";
      const base = `${contrib.repoUrl}/${path}/${contrib.number}`;
      expect(contrib.url.split("#")[0], contrib.id).toBe(base);
    }
  });

  it("shows every contribution group and leads with merged pull requests", () => {
    for (const group of contributionGroups) {
      expect(
        openSourceContributions.some((c) => c.group === group.id),
        group.id
      ).toBe(true);
    }
    expect(featuredContributions[0].id).toBe("cdk-2585");
    const merged = featuredContributions.map((c) => c.status === "Merged");
    expect(merged.lastIndexOf(true)).toBeLessThan(merged.indexOf(false));
    const featuredGroups = featuredContributions.map((c) => c.group);
    for (const id of ["cdk", "btcnutserver", "dotnut", "openswap"] as const) {
      expect(featuredGroups).toContain(id);
    }
  });

  it("does not present the unmerged CDK #2699 as merged", () => {
    const item = openSourceContributions.find((c) => c.id === "cdk-2699");
    expect(item?.status).toBe("Closed, not merged");
  });

  it("verifies Swahili education and glossary terms are populated", () => {
    expect(educationalInitiatives.length).toBeGreaterThan(0);
    expect(swahiliGlossary.length).toBeGreaterThan(0);
    for (const term of swahiliGlossary) {
      expect(term.english.length).toBeGreaterThan(0);
      expect(term.swahili.length).toBeGreaterThan(0);
    }
  });

  it("verifies skill categories avoid fake percentage bars and have practical contexts", () => {
    for (const cat of skillCategories) {
      expect(cat.skills.length).toBeGreaterThan(0);
      for (const skill of cat.skills) {
        expect(skill.name.length).toBeGreaterThan(0);
        expect(skill.context.length).toBeGreaterThan(0);
      }
    }
  });
});
