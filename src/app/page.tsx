import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProjectCard } from "@/components/projects/project-card";
import { ContributionCard } from "@/components/github/contribution-card";
import { projects } from "@/data/projects";
import { contributionsVerifiedOn, featuredContributions } from "@/data/open-source";
import { skillCategories } from "@/data/skills";
import { siteConfig } from "@/data/site-config";
import { formatDate } from "@/lib/utils";
import {
  ArrowRight,
  Github,
  Twitter,
  Mail,
  Cpu,
  Layers,
  Globe2,
  Terminal,
  ExternalLink,
  BookOpen,
  Sparkles,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

export default function HomePage() {
  const selectedProjects = projects.filter((p) => p.featured);

  return (
    <div className="space-y-20 sm:space-y-28 py-10 sm:py-16">
      {/* Hero Section */}
      <section className="relative">
        <Container size="lg">
          <div className="space-y-6 max-w-3xl">
            {/* Status chip */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-sm text-xs font-mono text-zinc-600 dark:text-zinc-400 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{siteConfig.name}</span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span>{siteConfig.location}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]">
              {siteConfig.role}
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
              {siteConfig.subheadline}
            </p>

            {/* CTAs */}
            <div className="flex items-center flex-wrap gap-3 pt-2">
              <Button variant="bitcoin" size="md" href="/open-source">
                <span>Open Source Contributions</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="md" href={siteConfig.links.github} external>
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </Button>
              <Button variant="ghost" size="md" href="/contact">
                <Mail className="w-4 h-4" />
                <span>Contact</span>
              </Button>
            </div>

            {/* Quick Tech Snapshot */}
            <div className="pt-6 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <span className="text-zinc-400 dark:text-zinc-500 uppercase tracking-wider text-[10px]">
                Stack:
              </span>
              <span>Rust</span>
              <span>Cashu</span>
              <span>Bitcoin & Lightning</span>
              <span>PostgreSQL</span>
              <span>Docker & Linux</span>
            </div>
            <div className="flex items-center flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider text-[10px]">
                <span className="relative flex w-2 h-2" aria-hidden="true">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-500 opacity-75 animate-ping motion-reduce:animate-none" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
                </span>
                Now:
              </span>
              <a
                href={siteConfig.links.bossChallenge}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-500 transition-colors"
              >
                Preparing for the 2027 BOSS Challenge by Chaincode Labs
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Open Source Contributions Spotlight */}
      <section>
        <Container size="lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Github className="w-4 h-4" />
                <span>Open Source Engineering</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Cashu & Bitcoin Contributions
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Selected pull requests and reviews. Statuses checked on {formatDate(contributionsVerifiedOn)}.
              </p>
            </div>
            <Link
              href="/open-source"
              className="text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-amber-500 inline-flex items-center gap-1 transition-colors"
            >
              <span>View all contributions</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredContributions.map((item) => (
              <ContributionCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>

      {/* Independent Projects */}
      <section id="selected-work" className="scroll-mt-24">
        <Container size="lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Layers className="w-4 h-4" />
                <span>Independent Projects</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Selected Independent Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-amber-500 inline-flex items-center gap-1 transition-colors"
            >
              <span>View all projects & labs</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {selectedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}
          </div>
        </Container>
      </section>

      {/* Swahili Bitcoin Education Spotlight */}
      <section>
        <Container size="lg">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent dark:from-amber-500/10 dark:via-transparent dark:to-transparent p-8 sm:p-10 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Globe2 className="w-4 h-4" />
              <span>Accessibility & Education</span>
            </div>

            <div className="space-y-3 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Making Bitcoin Knowledge Accessible in Kiswahili
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                East Africa is home to over 200 million Swahili speakers and vibrant grassroots adoption. Technical Bitcoin documentation, however, has remained almost entirely in English. I translate Bitcoin literature and merchant software into Kiswahili.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215]">
                <div className="text-xs font-mono text-amber-500 mb-1">FULL DRAFT</div>
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Mastering Bitcoin
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Kiswahili draft of the 3rd edition, awaiting quality review.
                </p>
              </div>

              <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215]">
                <div className="text-xs font-mono text-emerald-500 mb-1">MERGED</div>
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  BTCPay Server
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Kiswahili language pack and follow-up corrections.
                </p>
              </div>

              <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215]">
                <div className="text-xs font-mono text-purple-500 mb-1">LEARNING PLATFORM</div>
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Bitsacco Jifunze
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Bilingual Bitcoin lessons in English and Kiswahili.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Button variant="outline" size="sm" href="/bitcoin-swahili">
                <span>Learn about Swahili Bitcoin Initiatives</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Practical Competencies & Domains */}
      <section>
        <Container size="lg">
          <div className="space-y-1 mb-8 border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Cpu className="w-4 h-4" />
              <span>Technical Competencies</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Domain Competencies & Core Tooling
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Based on public contributions, reviews and independent projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat) => (
              <div
                key={cat.domain}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 space-y-4 shadow-sm"
              >
                <div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {cat.domain}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {cat.description}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-zinc-100 dark:border-zinc-800/80">
                  {cat.skills.map((skill) => (
                    <li key={skill.name} className="space-y-0.5">
                      <div className="text-xs font-medium text-zinc-900 dark:text-zinc-200 font-mono">
                        {skill.name}
                      </div>
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                        {skill.context}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Direct Contact Banner */}
      <section>
        <Container size="lg">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#121215] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Interested in working together?
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Open to discussions about Rust, Cashu, Bitcoin infrastructure, code review and open-source work.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <Button
                variant="bitcoin"
                size="md"
                href="mailto:mwanga02717@gmail.com"
              >
                <Mail className="w-4 h-4" />
                <span>mwanga02717@gmail.com</span>
              </Button>
              <Button
                variant="outline"
                size="md"
                href="https://github.com/comwanga"
                external
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
