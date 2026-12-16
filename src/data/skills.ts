export interface SkillItem {
  name: string;
  context: string;
}

export interface SkillCategory {
  domain: string;
  description: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    domain: "Cashu & Financial-State Integrity",
    description: "Keeping balances, quotes and proofs correct when operations fail or repeat.",
    skills: [
      { name: "Wallet & Mint State Machines", context: "Quotes, reservations and multi-step operations in CDK" },
      { name: "Recovery & Compensation", context: "Melt recovery, interrupted operations and released reservations" },
      { name: "Proof Selection & Fees", context: "Input fees, melt change and fee reporting" },
      { name: "Protocol Compliance", context: "Checking implementations against the Cashu NUT specifications" },
    ],
  },
  {
    domain: "Rust",
    description: "My primary programming language.",
    skills: [
      { name: "Rust & Cargo", context: "Multi-crate workspaces, Clippy, unit and integration tests" },
      { name: "Async Rust (Tokio)", context: "Shutdown and persistence in LDK Node; services in Rieko" },
      { name: "UniFFI", context: "Wallet binding export proposed in CDK #3144" },
    ],
  },
  {
    domain: "Bitcoin & Lightning",
    description: "Transaction lifecycle, chain monitoring and payment recovery.",
    skills: [
      { name: "Bitcoin Core (RPC, ZMQ & Regtest)", context: "Spend detection, missed notifications and regtest test stacks" },
      { name: "Lightning Swaps", context: "Refunds, preimage recovery and reorg handling in OpenSwap" },
      { name: "Electrum", context: "Subscription failures and reconnects in watchtower code" },
      { name: "PSBT, Timelocks & Taproot", context: "Regtest experiments in BitScope" },
    ],
  },
  {
    domain: "Correctness & Review",
    description: "Reproducing a problem before fixing it, and showing that the fix holds.",
    skills: [
      { name: "Regression & Integration Testing", context: "Tests that fail without the fix, including race and restart cases" },
      { name: "Independent Code Review", context: "Tracing execution paths and reproducing findings" },
      { name: "CI Reliability", context: "Skipped tests, missing reports and traceable test environments" },
      { name: "Technical Documentation", context: "API contracts, design records and issue reports" },
    ],
  },
  {
    domain: "Tooling & Infrastructure",
    description: "Tools I use to build, test and run software.",
    skills: [
      { name: "Git & GitHub Actions", context: "Signed commits, focused pull requests and CI workflows" },
      { name: "PostgreSQL & SQLite", context: "Transactions, race tests and migrations" },
      { name: "Docker & Linux", context: "Containerised test stacks and deployments" },
    ],
  },
  {
    domain: "Supporting Experience",
    description: "Used where a project needs it, rather than a current specialization.",
    skills: [
      { name: "TypeScript", context: "MazingiraOps, Bitsacco Jifunze and this website" },
      { name: "C#", context: "Fixes in BTCNutServer, DotNut and BTCPay Server" },
      { name: "Python", context: "BitScope backend" },
      { name: "Kiswahili Localization", context: "BTCPay Server and Mastering Bitcoin translations" },
    ],
  },
];
