import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ContributionCard } from "@/components/github/contribution-card";
import {
  contributionGroups,
  contributionsVerifiedOn,
  mergedFirst,
  openSourceContributions,
} from "@/data/open-source";
import { siteConfig } from "@/data/site-config";
import { formatDate } from "@/lib/utils";
import { Github, GitPullRequest, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Open Source Contributions | Cashu & Bitcoin",
  description:
    "Pull requests and code reviews by Collins Mwanga across Cashu CDK, BTCNutServer, DotNut, OpenSwap, LDK Node and BTCPay Server.",
};

export default function OpenSourcePage() {
  return (
    <div className="py-12 sm:py-16 space-y-16">
      {/* Header */}
      <Container size="lg">
        <div className="space-y-4 max-w-3xl border-b border-zinc-200 dark:border-zinc-800/80 pb-8">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <Github className="w-4 h-4" />
            <span>Open Source Engineering</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            Open-Source Contributions
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
            My current focus is the Cashu Development Kit and BTCNutServer. This page lists selected pull requests and reviews, each linked to its public record on GitHub.
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Statuses were checked on {formatDate(contributionsVerifiedOn)} and may have changed since. An approval is not a merge, so only merged work is marked as merged.
          </p>
          <div className="flex items-center flex-wrap gap-3 pt-2">
            <Button variant="bitcoin" size="sm" href={siteConfig.links.github} external>
              <Github className="w-4 h-4" />
              <span>GitHub Profile</span>
            </Button>
            <Button variant="outline" size="sm" href="https://github.com/cashubtc/cdk" external>
              <span>Cashu CDK</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Button>
            <Button variant="outline" size="sm" href="https://github.com/cashubtc/BTCNutServer" external>
              <span>BTCNutServer</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </Container>

      {/* Contributions by project */}
      {contributionGroups.map((group) => (
        <Container key={group.id} size="lg">
          <section id={group.id} className="space-y-6 scroll-mt-24">
            <div className="space-y-1 border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <GitPullRequest className="w-4 h-4" />
                <span>{group.label}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                {group.title}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-3xl">
                {group.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mergedFirst(
                openSourceContributions.filter((item) => item.group === group.id)
              ).map((item) => (
                <ContributionCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        </Container>
      ))}
    </div>
  );
}
