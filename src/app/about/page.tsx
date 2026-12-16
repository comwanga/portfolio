import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/data/site-config";
import {
  Cpu,
  Terminal,
  Layers,
  Globe2,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Collins Mwanga is a Rust & Bitcoin Protocol Engineer in Nairobi, Kenya, working on Cashu ecash infrastructure, wallet correctness and financial-state integrity.",
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16 space-y-16">
      {/* Header */}
      <Container size="lg">
        <div className="space-y-4 max-w-3xl border-b border-zinc-200 dark:border-zinc-800/80 pb-8">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <Terminal className="w-4 h-4" />
            <span>Profile & Background</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            About Collins Mwanga
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
            {siteConfig.role} based in {siteConfig.location}. {siteConfig.headline}
          </p>
        </div>
      </Container>

      {/* Developer Profile & Background */}
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main narrative */}
          <div className="lg:col-span-2 space-y-6 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
              What I Work On
            </h2>
            <p>
              I work mainly in Rust on Cashu ecash infrastructure. I am interested in what happens to money when something goes wrong: a payment fails halfway, a response is lost, a process restarts, or the same request arrives twice. Much of my work is tracing those paths, reproducing the problem and testing the fix.
            </p>
            <p>
              My main projects are the Cashu Development Kit (CDK) and BTCNutServer, the Cashu plugin for BTCPay Server. I contribute to the maintenance, correctness and interoperability of BTCNutServer and its CDK integration. I also contribute to OpenSwap, a Rust coinswap implementation, on its watchtower, refund and Lightning recovery paths.
            </p>
            <p>
              I am actively preparing for the 2027{" "}
              <a
                href={siteConfig.links.bossChallenge}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-600 dark:text-amber-400 hover:underline"
              >
                BOSS (Bitcoin Open Source Software) Challenge
              </a>{" "}
              run by Chaincode Labs, which starts in January.
            </p>
            <p>
              My professional background is in supply chain management and public-sector operations. I also built MazingiraOps, an operations platform for ward-level environment teams in Nairobi, and I translate Bitcoin software and literature into Kiswahili.
            </p>

            <div className="pt-4 space-y-3">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                How I Work
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 font-bold">›</span>
                  <span><strong>Reproduce first.</strong> I confirm a problem in the code or with a failing test before proposing a fix.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 font-bold">›</span>
                  <span><strong>Plan for failure.</strong> Balances and records should stay correct through crashes, retries and partial failures.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 font-bold">›</span>
                  <span><strong>Keep changes small.</strong> A focused change is easier to review, test and trust.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Facts Sidebar */}
          <div className="space-y-6">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 space-y-4 shadow-sm">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">
                Quick Facts
              </h3>

              <div className="space-y-3 text-xs font-mono">
                <div>
                  <div className="text-zinc-500">Location</div>
                  <div className="font-semibold text-zinc-800 dark:text-zinc-200">{siteConfig.location}</div>
                </div>
                <div>
                  <div className="text-zinc-500">Current Focus</div>
                  <div className="font-semibold text-zinc-800 dark:text-zinc-200">Cashu CDK & BTCNutServer</div>
                  <div className="text-zinc-500">Open-source contributor</div>
                </div>
                <div>
                  <div className="text-zinc-500">Currently</div>
                  <div className="font-semibold text-zinc-800 dark:text-zinc-200">BOSS Challenge 2027</div>
                  <div className="text-zinc-500">Preparing for the January cohort</div>
                </div>
                <div>
                  <div className="text-zinc-500">Primary Programming Language</div>
                  <div className="font-semibold text-zinc-800 dark:text-zinc-200">Rust</div>
                </div>
                <div>
                  <div className="text-zinc-500">Spoken Languages</div>
                  <div className="font-semibold text-zinc-800 dark:text-zinc-200">English, Kiswahili (Native)</div>
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-col gap-2">
                <Button variant="outline" size="sm" href={siteConfig.links.github} external>
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Profile</span>
                </Button>
                <Button variant="outline" size="sm" href={siteConfig.links.linkedin} external>
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </Button>
                <Button variant="ghost" size="sm" href={siteConfig.links.twitter} external>
                  <Twitter className="w-3.5 h-3.5" />
                  <span>Twitter / X</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Current Focus Areas */}
      <Container size="lg">
        <div className="space-y-6">
          <div className="space-y-1 border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Zap className="w-4 h-4" />
              <span>Current Work</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Current Focus
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 space-y-2 shadow-sm">
              <div className="text-xs font-mono font-semibold text-amber-500">01 / CASHU CDK</div>
              <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Wallet & Mint Correctness
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Proof selection, fee accounting, quote handling and recovery after failed payments in the Rust Cashu Development Kit.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 space-y-2 shadow-sm">
              <div className="text-xs font-mono font-semibold text-amber-500">02 / BTCNUTSERVER</div>
              <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Reliable Cashu Payments
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Melt change, proof-state checks, wallet restore, checkout behaviour and CI for the BTCPay Server plugin.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 space-y-2 shadow-sm">
              <div className="text-xs font-mono font-semibold text-amber-500">03 / REVIEW</div>
              <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Independent Code Review
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Reviewing CDK changes by tracing recovery paths, running the tests against unpatched code and reporting what I can reproduce.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
