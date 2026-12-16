# Collins Mwanga (comwanga) - Personal Portfolio
## 🛠️ Architecture & Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5 (Strict Mode)
- **Styling:** Tailwind CSS with custom technical palette & dark/light theme support
- **Icons:** Lucide React
- **Validation:** Zod (for external GitHub API data)
- **SEO:** Next.js Metadata API, JSON-LD structured data (`Person`, `SoftwareSourceCode`), `sitemap.ts`, `robots.ts`
- **Testing:** Vitest, React Testing Library, JSDOM
- **CI/CD:** GitHub Actions

### Directory Layout

```text
portfolio/
├── .github/workflows/ci.yml       # GitHub Actions CI workflow
├── src/
│   ├── app/                       # Next.js App Router routes
│   │   ├── layout.tsx             # Root layout with metadata & theme provider
│   │   ├── page.tsx               # Homepage (Hero, Contributions, Projects, Skills)
│   │   ├── projects/              # Projects catalog and deep dives
│   │   │   ├── page.tsx           # All projects index
│   │   │   ├── rieko/page.tsx     # Rieko deep dive
│   │   │   ├── mazingiraops/page.tsx # MazingiraOps operational deep dive
│   │   │   ├── bitsacco-jifunze/page.tsx # Bitsacco Jifunze learning platform
│   │   │   └── bitscope/page.tsx  # BitScope protocol lab deep dive
│   │   ├── open-source/page.tsx   # Cashu and Bitcoin contributions by project
│   │   ├── bitcoin-swahili/page.tsx # Swahili Bitcoin translation & education
│   │   ├── about/page.tsx         # Background & current focus
│   │   ├── contact/page.tsx       # Verified direct contact channels
│   │   ├── robots.ts              # Search engine crawler policies
│   │   ├── sitemap.ts             # Dynamic XML sitemap generator
│   │   └── not-found.tsx          # Custom 404 page
│   ├── components/
│   │   ├── layout/                # Navbar, Footer, ThemeToggle
│   │   ├── ui/                    # Button, Card, Badge, Container
│   │   ├── projects/              # ArchitectureFlow visualizer, ProjectCard
│   │   ├── github/                # ContributionCard
│   │   └── seo/                   # JSON-LD schema components
│   ├── data/                      # Strongly-typed registries (projects, open-source, skills)
│   ├── lib/                       # GitHub API fetcher with Zod schemas & utils
│   └── styles/                    # Global Tailwind CSS and theme tokens
├── tests/                         # Vitest unit & invariant tests
└── tsconfig.json
```

---

---

## 📄 License

MIT License. Designed and built by **Collins Mwanga (`comwanga`)**.
