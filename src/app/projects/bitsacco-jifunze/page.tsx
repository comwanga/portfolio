import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProjectJsonLd } from "@/components/seo/json-ld";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { BookOpen, ExternalLink, Github, Layers, ShieldCheck, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Bitsacco Jifunze | Kiswahili Bitcoin Learning Platform",
  description:
    "A bilingual platform teaching community finance, Bitcoin and Lightning in Kiswahili and English, with a local regtest Lightning lab.",
};

export default function BitsaccoJifunzePage() {
  const project = projects.find((p) => p.slug === "bitsacco-jifunze")!;

  return (
    <div className="py-12 sm:py-16 space-y-16">
      <ProjectJsonLd
        name={project.name}
        description={project.summary}
        url={`${siteConfig.url}/projects/bitsacco-jifunze/`}
        codeRepository={project.repo}
      />

      {/* Header */}
      <Container size="lg">
        <div className="space-y-6 max-w-3xl">
          <div className="flex items-center gap-2">
            <Link
              href="/projects"
              className="text-xs font-mono text-zinc-500 hover:text-amber-500 transition-colors"
            >
              ← All Projects
            </Link>
            <span className="text-zinc-300 dark:text-zinc-700">/</span>
            <Badge variant="success">{project.category}</Badge>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              {project.name}
            </h1>
            <p className="text-lg sm:text-xl font-medium text-amber-600 dark:text-amber-400">
              {project.tagline}
            </p>
          </div>

          <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {project.summary}
          </p>

          <div className="flex items-center flex-wrap gap-3 pt-2">
            <Button variant="bitcoin" size="md" href={project.demoUrl} external>
              <span>Visit the Platform</span>
              <ExternalLink className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="md" href={project.repo} external>
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
            </Button>
          </div>
        </div>
      </Container>

      {/* Details */}
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 lg:p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Users className="w-4 h-4" />
              <span>Why It Exists</span>
            </div>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              Start from what learners know
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {project.problemStatement}
            </p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {project.solutionApproach}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 lg:p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <BookOpen className="w-4 h-4" />
              <span>What It Offers</span>
            </div>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              Lessons and hands-on practice
            </h2>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-amber-500 font-bold">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 lg:p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Layers className="w-4 h-4" />
              <span>Design Choices</span>
            </div>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              Simple to open, safe to try
            </h2>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {project.engineeringPrinciples.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-amber-500 font-bold">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 lg:p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Lightning Lab</span>
            </div>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              Limits on the local lab
            </h2>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {project.securityAndSafety?.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-amber-500 font-bold">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </div>
  );
}
