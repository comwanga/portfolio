export type ContributionGroupId =
  | "cdk"
  | "btcnutserver"
  | "dotnut"
  | "reviews"
  | "openswap"
  | "payments"
  | "localization";

export interface ContributionItem {
  id: string;
  group: ContributionGroupId;
  repo: string;
  repoUrl: string;
  number: number;
  title: string;
  /** "Code Review" and "Issue Investigation" mark work on items opened by someone else. */
  type: "Pull Request" | "Code Review" | "Issue Investigation";
  /** GitHub state of the linked item, not of the review or investigation. */
  status: "Merged" | "Open" | "Closed, not merged";
  url: string;
  /** Pull requests: merge or close date, or the date opened. Reviews and investigations: date posted. */
  date: string;
  description: string;
  impact: string;
  tags: string[];
  featured?: boolean;
}

export interface ContributionGroup {
  id: ContributionGroupId;
  label: string;
  title: string;
  description: string;
}

/** Date on which every status below was last checked against GitHub. */
export const contributionsVerifiedOn = "2026-12-16";

export const contributionGroups: ContributionGroup[] = [
  {
    id: "cdk",
    label: "Current focus",
    title: "Cashu Development Kit (CDK)",
    description:
      "Rust wallet and mint implementation of the Cashu ecash protocol. My work covers quote accounting, proof selection, fees and recovery from failed operations.",
  },
  {
    id: "btcnutserver",
    label: "Current focus",
    title: "BTCNutServer",
    description:
      "Cashu plugin for BTCPay Server. I contribute to its maintenance, correctness and interoperability, including its integration with CDK mints.",
  },
  {
    id: "dotnut",
    label: "Protocol compliance",
    title: "DotNut",
    description: "The Cashu library used by BTCNutServer.",
  },
  {
    id: "reviews",
    label: "Code review",
    title: "Independent CDK Reviews",
    description:
      "Reviews of pull requests written by others. The status shown is that of the reviewed pull request.",
  },
  {
    id: "openswap",
    label: "Rust & Lightning",
    title: "OpenSwap",
    description:
      "Rust implementation of a peer-to-peer coinswap protocol. I contribute to its watchtower, Lightning swap recovery, refund handling and wallet.",
  },
  {
    id: "payments",
    label: "Infrastructure",
    title: "Lightning & Payment Infrastructure",
    description: "Contributions to LDK Node and BTCPay Server.",
  },
  {
    id: "localization",
    label: "Education",
    title: "Kiswahili Localization",
    description:
      "Translation of Bitcoin software and literature for Kiswahili speakers.",
  },
];

const cdk = { repo: "cashubtc/cdk", repoUrl: "https://github.com/cashubtc/cdk" };
const btcnutserver = {
  repo: "cashubtc/BTCNutServer",
  repoUrl: "https://github.com/cashubtc/BTCNutServer",
};
const openswap = {
  repo: "citadel-foss/openswap",
  repoUrl: "https://github.com/citadel-foss/openswap",
};
const btcpayserver = {
  repo: "btcpayserver/btcpayserver",
  repoUrl: "https://github.com/btcpayserver/btcpayserver",
};
const translator = {
  repo: "btcpayserver/btcpayserver-translator",
  repoUrl: "https://github.com/btcpayserver/btcpayserver-translator",
};

export const openSourceContributions: ContributionItem[] = [
  // Cashu Development Kit
  {
    id: "cdk-2699",
    group: "cdk",
    ...cdk,
    number: 2699,
    title: "fix(mint-rpc): prevent mint quote over-credit on force-paid",
    type: "Pull Request",
    status: "Closed, not merged",
    url: "https://github.com/cashubtc/cdk/pull/2699",
    date: "2026-11-02",
    description:
      "Stopped an operator override from crediting a mint quote twice, whether the override or the backend payment arrived first. Covered by PostgreSQL race tests and revised over several review rounds.",
    impact:
      "Approved by one CDK collaborator, then closed the same day by another, who proposed a simpler design in #2797.",
    tags: ["Rust", "Mint accounting", "Idempotency"],
    featured: true,
  },
  {
    id: "cdk-2585",
    group: "cdk",
    ...cdk,
    number: 2585,
    title: "fix: preserve quoted fake custom payment amounts",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/cashubtc/cdk/pull/2585",
    date: "2026-09-24",
    description:
      "CDK's fake payment backend could pay a different amount from the one it had quoted. Execution now uses the amount stored with the melt quote, so it also holds after a restart.",
    impact:
      "Quoted and executed amounts agree, with a regression test from quote to payment.",
    tags: ["Rust", "Quote accounting", "Testing"],
    featured: true,
  },
  {
    id: "cdk-3153",
    group: "cdk",
    ...cdk,
    number: 3153,
    title: "fix(wallet): consider fees when selecting equivalent inactive proofs",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/cashubtc/cdk/pull/3153",
    date: "2026-12-15",
    description:
      "When inactive proofs of equal value could cover a spend, the wallet could pick the ones with higher input fees. This prefers the cheaper proofs and keeps the original choice if the new one would cost more.",
    impact:
      "Lower input fees for equal-value selections. It partly addresses issue #2598.",
    tags: ["Rust", "Proof selection", "Fees"],
    featured: true,
  },
  {
    id: "cdk-3144",
    group: "cdk",
    ...cdk,
    number: 3144,
    title:
      "feat(wallet): add get_operation_reservations and clarify operation proof lookups",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/cashubtc/cdk/pull/3144",
    date: "2026-12-12",
    description:
      "Proposes a wallet query, also exported through UniFFI, that returns only the proofs an operation still holds and leaves out spent history.",
    impact:
      "Lets applications check whether a failed payment has released its local reservations. The API shape is still under discussion.",
    tags: ["Rust", "UniFFI", "Wallet state"],
  },
  {
    id: "cdk-2719",
    group: "cdk",
    ...cdk,
    number: 2719,
    title:
      "wallet: clarify proof reservation queries and expose clearer melt recovery outcomes",
    type: "Issue Investigation",
    status: "Open",
    url: "https://github.com/cashubtc/cdk/issues/2719",
    date: "2026-12-04",
    description:
      "Investigated this issue, opened by a CDK collaborator. Reproduced a melt that fails after a preliminary swap, recorded the wallet balances at each stage and audited the callers of the existing query.",
    impact:
      "Showed why the existing lookup should keep its meaning, which led to the additive query in #3144.",
    tags: ["Rust", "Compensation", "Recovery"],
  },

  // BTCNutServer
  {
    id: "btcnutserver-48",
    group: "btcnutserver",
    ...btcnutserver,
    number: 48,
    title: "fix: return melt change and report the true fee on outbound payments",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/cashubtc/BTCNutServer/pull/48",
    date: "2026-12-08",
    description:
      "Outbound Lightning payments could leave change with the mint and misreport the fee. This requests all excess back as change and reports what the wallet actually spent beyond the invoice.",
    impact: "Merchants keep their change and see the real cost of each payment.",
    tags: ["Melt change", "Fee accounting", "NUT-08"],
    featured: true,
  },
  {
    id: "btcnutserver-51",
    group: "btcnutserver",
    ...btcnutserver,
    number: 51,
    title: "Fix proof-state checks for failed Lightning payments",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/cashubtc/BTCNutServer/pull/51",
    date: "2026-12-10",
    description:
      "After a failed payment, the background checker asked the mint about the wrong proof identifier, so it could not detect spent proofs. This sends the value NUT-07 specifies.",
    impact: "Spent proofs are recognised when a Lightning payment fails.",
    tags: ["NUT-07", "Proof state", "Recovery"],
  },
  {
    id: "btcnutserver-49",
    group: "btcnutserver",
    ...btcnutserver,
    number: 49,
    title: "fix: store the keysets of restored proofs",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/cashubtc/BTCNutServer/pull/49",
    date: "2026-12-08",
    description:
      "Restoring a wallet saved its proofs but not their keysets, so recovered funds showed a zero balance on an instance that had never used the mint.",
    impact:
      "Restored funds are counted straight away, with a test against both CDK and Nutshell mints.",
    tags: ["Wallet restore", "Keysets"],
  },
  {
    id: "btcnutserver-50",
    group: "btcnutserver",
    ...btcnutserver,
    number: 50,
    title:
      "Fix Auto Convert checkout availability when Lightning is disabled or removed",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/cashubtc/BTCNutServer/pull/50",
    date: "2026-12-09",
    description:
      "Checkout still offered Cashu in Auto Convert mode when the Lightning node it depends on was disabled or removed.",
    impact: "Checkout offers Cashu only when the store can convert the payment.",
    tags: ["Checkout", "Integration tests"],
  },
  {
    id: "btcnutserver-52",
    group: "btcnutserver",
    ...btcnutserver,
    number: 52,
    title: "Keep trusted mints and payment mode when re-enabling Cashu",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/cashubtc/BTCNutServer/pull/52",
    date: "2026-12-10",
    description:
      "Turning Cashu off and on again in the store settings cleared the trusted mints and reset the payment mode.",
    impact: "A store's mint trust settings survive being disabled and re-enabled.",
    tags: ["Configuration", "Integration tests"],
  },
  {
    id: "btcnutserver-43",
    group: "btcnutserver",
    ...btcnutserver,
    number: 43,
    title: "ci: log mint image identities and versions in integration tests",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/cashubtc/BTCNutServer/pull/43",
    date: "2026-12-04",
    description:
      "Integration tests run against the latest CDK and Nutshell images. This logs the exact image digest and the version each mint reports.",
    impact: "A CI failure can be traced to the mint build that was tested.",
    tags: ["CI", "Docker", "Reproducibility"],
  },
  {
    id: "btcnutserver-42",
    group: "btcnutserver",
    ...btcnutserver,
    number: 42,
    title: "fix(ci): restore XPlat code coverage collection",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/cashubtc/BTCNutServer/pull/42",
    date: "2026-12-03",
    description:
      "CI requested a coverage report, but the collector package was missing, so no report was produced.",
    impact: "Restores coverage output from the existing unit-test job.",
    tags: ["CI", "Coverage"],
  },
  {
    id: "btcnutserver-44",
    group: "btcnutserver",
    ...btcnutserver,
    number: 44,
    title: "fix(ci): generate JUnit XML for Codecov test reporting",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/cashubtc/BTCNutServer/pull/44",
    date: "2026-12-04",
    description:
      "The test-results upload had nothing to send, because Codecov accepts JUnit XML and CI only produced a TRX file.",
    impact: "Gives Codecov a test report from the same test run.",
    tags: ["CI", "Test reporting"],
  },

  // DotNut
  {
    id: "dotnut-49",
    group: "dotnut",
    repo: "Kukks/DotNut",
    repoUrl: "https://github.com/Kukks/DotNut",
    number: 49,
    title: "Fix NUT-08 blank change output amounts",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/Kukks/DotNut/pull/49",
    date: "2026-12-15",
    description:
      "NUT-08 requires wallets to set the amount of blank change outputs to 0, while DotNut sends 1. This sets the amount before signing, so signatures that cover the outputs stay valid.",
    impact: "Brings the library in line with a mandatory protocol rule.",
    tags: ["NUT-08", "Protocol compliance"],
    featured: true,
  },

  // Independent reviews of other contributors' CDK pull requests
  {
    id: "cdk-review-2566",
    group: "reviews",
    ...cdk,
    number: 2566,
    title: "fix(wallet): recover melt change from quote signatures",
    type: "Code Review",
    status: "Merged",
    url: "https://github.com/cashubtc/cdk/pull/2566#issuecomment-5744339224",
    date: "2026-09-19",
    description:
      "Reproduced a case where recovery accepted an incomplete change response, left the wallet short and deleted the record needed to retry.",
    impact:
      "The author fixed it and added the case as a regression test before the pull request was merged.",
    tags: ["Rust", "Wallet recovery", "Review"],
    featured: true,
  },
  {
    id: "cdk-review-3084",
    group: "reviews",
    ...cdk,
    number: 3084,
    title: "fix: recover outputs when a repeated mint request finds its quote issued",
    type: "Code Review",
    status: "Open",
    url: "https://github.com/cashubtc/cdk/pull/3084#pullrequestreview-6281528009",
    date: "2026-12-10",
    description:
      "Pointed out that a signature returned by a mint's restore endpoint does not show the proof is still unspent, so recovery could credit ecash the mint will reject.",
    impact:
      "Suggested checking proof state first, as the wallet's restore path already does.",
    tags: ["Rust", "Wallet recovery", "Review"],
  },
  {
    id: "cdk-review-3115",
    group: "reviews",
    ...cdk,
    number: 3115,
    title: "fix(cashu): ignore unknown fields in mint and melt method options",
    type: "Code Review",
    status: "Merged",
    url: "https://github.com/cashubtc/cdk/pull/3115#pullrequestreview-6281651067",
    date: "2026-12-10",
    description:
      "Confirmed a parsing regression already raised in review by comparing two commits: five option objects parsed before the change and failed after it.",
    impact: "Suggested a small parsing change and additional test cases.",
    tags: ["Rust", "Compatibility", "Review"],
  },
  {
    id: "cdk-review-3106",
    group: "reviews",
    ...cdk,
    number: 3106,
    title: "fix(wallet): avoid stranding reserved proofs when swap prepare fails",
    type: "Code Review",
    status: "Open",
    url: "https://github.com/cashubtc/cdk/pull/3106#pullrequestreview-6258113201",
    date: "2026-12-09",
    description:
      "Traced preparation, execution and recovery for standalone and nested swaps, and ran the new tests against the unpatched code.",
    impact: "Confirmed that five of the new tests fail without the fix.",
    tags: ["Rust", "Proof reservations", "Review"],
  },

  // OpenSwap
  {
    id: "openswap-1235",
    group: "openswap",
    ...openswap,
    number: 1235,
    title: "fix(lightning): retain swap-out refunds until finality",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/citadel-foss/openswap/pull/1235",
    date: "2026-11-16",
    description:
      "A maker deleted its swap record after one refund confirmation, so a reorg could let the other side claim instead. The record and the held payment are now kept until the refund is six blocks deep.",
    impact: "Closes a path where a reorg could cost the maker the swap amount.",
    tags: ["Rust", "Lightning", "Reorg safety"],
    featured: true,
  },
  {
    id: "openswap-1152",
    group: "openswap",
    ...openswap,
    number: 1152,
    title: "fix(watchtower): recover spends after detected ZMQ notification loss",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/citadel-foss/openswap/pull/1152",
    date: "2026-10-18",
    description:
      "Bitcoin Core's ZMQ feed can drop messages without an error. The watchtower now reads sequence numbers to detect gaps and recovers the spends it missed.",
    impact: "A detected gap no longer hides a spend until the next restart.",
    tags: ["Rust", "Bitcoin Core", "Watchtower"],
    featured: true,
  },
  {
    id: "openswap-1128",
    group: "openswap",
    ...openswap,
    number: 1128,
    title: "fix(blocklist): screen intermediate hops and Lightning funding",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/citadel-foss/openswap/pull/1128",
    date: "2026-10-11",
    description:
      "The optional blocklist checked only the last hop of a multi-maker swap and skipped Lightning swaps. It now covers funding at every hop and on the Lightning paths.",
    impact: "The check covers the funding paths it previously missed.",
    tags: ["Rust", "Bitcoin", "Lightning"],
  },
  {
    id: "openswap-1172",
    group: "openswap",
    ...openswap,
    number: 1172,
    title:
      "fix(watchtower): stop Electrum watches answering unspent when they may have missed a spend",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/citadel-foss/openswap/pull/1172",
    date: "2026-10-21",
    description:
      "Four failure paths let an Electrum watch report an output as unspent when it could no longer tell. It now asks the server, or returns an error.",
    impact: "Those paths no longer give callers a false \"unspent\" answer.",
    tags: ["Rust", "Electrum", "Watchtower"],
  },
  {
    id: "openswap-1173",
    group: "openswap",
    ...openswap,
    number: 1173,
    title:
      "fix(lightning): refund unclaimed swap-outs and keep the refund recoverable",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/citadel-foss/openswap/pull/1173",
    date: "2026-11-07",
    description:
      "Made an unreachable refund path work, and kept the refund recoverable after mempool eviction or a crash during broadcast.",
    impact: "Makers can reclaim funds from swaps the other side never claimed.",
    tags: ["Rust", "Lightning", "Refunds"],
  },
  {
    id: "openswap-1222",
    group: "openswap",
    ...openswap,
    number: 1222,
    title: "fix(lightning): recover swap-out preimage when watcher misses claim",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/citadel-foss/openswap/pull/1222",
    date: "2026-12-02",
    description:
      "If the watchtower missed an on-chain claim, the matching Lightning payment could stay unsettled. The maker now looks for the claim on chain and recovers the preimage from it.",
    impact: "Held payments can settle after a missed claim, including after a restart.",
    tags: ["Rust", "Lightning", "Recovery"],
  },

  {
    id: "openswap-1281",
    group: "openswap",
    ...openswap,
    number: 1281,
    title: "fix(wallet): release the wallet lock during Core rescans",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/citadel-foss/openswap/pull/1281",
    date: "2026-12-07",
    description:
      "Wallet sync held its write lock while Bitcoin Core imported descriptors and rescanned. This releases the lock during the scan and takes it back only to apply the results.",
    impact: "Other wallet work can continue during a long rescan.",
    tags: ["Rust", "Wallet", "Concurrency"],
  },
  {
    id: "openswap-1246",
    group: "openswap",
    ...openswap,
    number: 1246,
    title: "fix(lightning): keep taker swap-out records until the claim confirms",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/citadel-foss/openswap/pull/1246",
    date: "2026-11-19",
    description:
      "Keeps the taker's swap record until its claim confirms, and resumes a paid swap whose funding reply was lost.",
    impact: "A taker can still recover a swap after an interrupted claim or reply.",
    tags: ["Rust", "Lightning", "Recovery"],
  },

  // Lightning and payment infrastructure
  {
    id: "ldk-node-1229",
    group: "payments",
    repo: "lightningdevkit/ldk-node",
    repoUrl: "https://github.com/lightningdevkit/ldk-node",
    number: 1229,
    title: "Prevent ChannelMonitor persistence cancellation during shutdown",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/lightningdevkit/ldk-node/pull/1229",
    date: "2026-11-10",
    description:
      "Stopping a node could cancel channel-monitor writes before their completion was reported, leaving a channel waiting after restart.",
    impact: "Channels resume after the same node is stopped and started.",
    tags: ["Rust", "Tokio", "Persistence"],
  },
  {
    id: "btcpay-7540",
    group: "payments",
    ...btcpayserver,
    number: 7540,
    title: "Fix POS checkout when products share the same title",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/btcpayserver/btcpayserver/pull/7540",
    date: "2026-09-04",
    description:
      "Point of Sale checkout failed when two products in the cart had the same title, because their receipt labels collided.",
    impact: "Distinct products with the same title can be bought together.",
    tags: ["Checkout", "Bugfix"],
  },
  {
    id: "btcpay-7711",
    group: "payments",
    ...btcpayserver,
    number: 7711,
    title: "test: restore CI coverage for FastTest-tagged tests",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/btcpayserver/btcpayserver/pull/7711",
    date: "2026-10-21",
    description:
      "Seven tests carried a tag that no CI job selected, so they were skipped by every job.",
    impact: "Those tests, including PSBT and webhook checks, run in CI.",
    tags: ["CI", "Testing"],
  },
  {
    id: "btcpay-7718",
    group: "payments",
    ...btcpayserver,
    number: 7718,
    title: "fix(email): handle empty recipients and bracket notation",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/btcpayserver/btcpayserver/pull/7718",
    date: "2026-10-23",
    description:
      "An invoice without a buyer email could interrupt later email rules, and some placeholders dropped recipients.",
    impact: "One empty recipient no longer blocks other notifications.",
    tags: ["Bugfix", "Notifications"],
  },

  // Kiswahili localization
  {
    id: "btcpay-trans-76",
    group: "localization",
    ...translator,
    number: 76,
    title: "feat(translations): add Swahili (sw) language pack",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/btcpayserver/btcpayserver-translator/pull/76",
    date: "2026-06-17",
    description: "Added the Kiswahili language pack for BTCPay Server.",
    impact: "Made BTCPay Server's interface available in Kiswahili.",
    tags: ["Localization", "Kiswahili"],
  },
  {
    id: "btcpay-trans-93",
    group: "localization",
    ...translator,
    number: 93,
    title: "Complete Swahili POS localization coverage",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/btcpayserver/btcpayserver-translator/pull/93",
    date: "2026-09-20",
    description:
      "Filled gaps found in the Point of Sale and refund screens, and standardized payment terms.",
    impact: "Fewer merchant screens fall back to English.",
    tags: ["Localization", "Point of Sale"],
  },
  {
    id: "btcpay-trans-97",
    group: "localization",
    ...translator,
    number: 97,
    title: "fix(sw): correct financial and Bitcoin terminology",
    type: "Pull Request",
    status: "Merged",
    url: "https://github.com/btcpayserver/btcpayserver-translator/pull/97",
    date: "2026-10-24",
    description:
      "Corrected wording that could mislead users about charges, credits, payouts and payment status.",
    impact: "Payment actions and states are described accurately in Kiswahili.",
    tags: ["Localization", "Terminology"],
  },
  {
    id: "bitcoinbook-1217",
    group: "localization",
    repo: "bitcoinbook/bitcoinbook",
    repoUrl: "https://github.com/bitcoinbook/bitcoinbook",
    number: 1217,
    title: "feat(sw): Add Swahili translation for chapters 1–8",
    type: "Pull Request",
    status: "Open",
    url: "https://github.com/bitcoinbook/bitcoinbook/pull/1217",
    date: "2026-04-26",
    description:
      "Proposes the first eight translated chapters of Mastering Bitcoin to the upstream repository.",
    impact: "Makes the translation available alongside the original book.",
    tags: ["Education", "Mastering Bitcoin"],
  },
];

/** Own merged pull requests first, then merged work reviewed, then open and closed items. */
export function mergedFirst(items: ContributionItem[]): ContributionItem[] {
  const rank = (item: ContributionItem) => {
    if (item.status === "Merged") return item.type === "Pull Request" ? 0 : 1;
    return item.status === "Open" ? 2 : 3;
  };
  return [...items].sort((a, b) => rank(a) - rank(b));
}

export const featuredContributions = mergedFirst(
  openSourceContributions.filter((item) => item.featured)
);
