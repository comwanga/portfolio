export interface NavItem {
  name: string;
  href: string;
  badge?: string;
}

export interface SiteConfig {
  /** Public address used for canonical links, sitemap and structured data. */
  url: string;
  name: string;
  role: string;
  handle: string;
  email: string;
  location: string;
  bioQuote: string;
  headline: string;
  subheadline: string;
  links: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
    nostr?: string;
    bossChallenge: string;
  };
  navigation: NavItem[];
}

export const siteConfig: SiteConfig = {
  url: "https://colmwanga.vercel.app",
  name: "Collins Mwanga",
  role: "Rust & Bitcoin Protocol Engineer",
  handle: "comwanga",
  email: "mwanga02717@gmail.com",
  location: "Nairobi, Kenya",
  bioQuote: "Experiment. Fail. Learn. Repeat. Rust it. Type it.",
  headline: "Specializing in Cashu ecash infrastructure, financial-state integrity, wallet correctness and open-source Bitcoin engineering.",
  subheadline: "I contribute to Cashu and Bitcoin infrastructure, focusing on financial-state integrity, wallet correctness, transaction recovery and reliable payment integrations.",
  links: {
    github: "https://github.com/comwanga",
    linkedin: "https://www.linkedin.com/in/collins-mwanga-179200a9/",
    twitter: "https://x.com/colmwanga",
    email: "mailto:mwanga02717@gmail.com",
    bossChallenge: "https://bosschallenge.xyz/",
  },
  navigation: [
    { name: "Open Source", href: "/open-source" },
    { name: "Projects", href: "/projects" },
    { name: "Bitcoin Swahili", href: "/bitcoin-swahili" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
};
