import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/data/projects";
import { Layers, Terminal } from "lucide-react";

export const metadata: Metadata = {
  title: "Independent Projects",
  description:
    "Selected independent projects by Collins Mwanga, including Bitcoin infrastructure, protocol experiments and operational software.",
};

export default function ProjectsPage() {
  const selected = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  return (
    <div className="py-12 sm:py-16 space-y-16">
      <Container size="lg">
        {/* Header */}
        <div className="space-y-4 max-w-2xl border-b border-zinc-200 dark:border-zinc-800/80 pb-8">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <Layers className="w-4 h-4" />
            <span>Independent Projects</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            Selected Independent Projects
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Projects I have built independently. My current engineering focus is open-source work on Cashu and Bitcoin infrastructure.
          </p>
        </div>

        {/* Projects with detail pages */}
        <div className="pt-8 space-y-6">
          <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-semibold">
            Detailed Case Studies
          </h2>
          <div className="grid grid-cols-1 gap-8">
            {selected.map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}
          </div>
        </div>

        {/* Secondary / Laboratory Systems */}
        {secondary.length > 0 && (
          <div className="pt-16 space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-semibold">
              Educational Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {secondary.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
