export interface GlossaryTerm {
  english: string;
  swahili: string;
  explanation: string;
}

export interface EducationalInitiative {
  title: string;
  role: string;
  organization: string;
  description: string;
  impact: string;
  status: "Ongoing" | "Completed";
  links: { label: string; url: string }[];
}

export const educationalInitiatives: EducationalInitiative[] = [
  {
    title: "Mastering Bitcoin (3rd Edition) Swahili Translation",
    role: "Translator",
    organization: "Open Source",
    description:
      "A full Kiswahili draft of 'Mastering Bitcoin (3rd Edition)' by Andreas M. Antonopoulos and David A. Harding, awaiting quality review. Chapters 1 to 8 have been proposed to the upstream repository.",
    impact:
      "Gives Kiswahili-speaking developers and students a technical Bitcoin text in their own language.",
    status: "Ongoing",
    links: [
      {
        label: "Translation Repository",
        url: "https://github.com/comwanga/bitcoinbook-swahili",
      },
      {
        label: "Upstream PR #1217 (open)",
        url: "https://github.com/bitcoinbook/bitcoinbook/pull/1217",
      },
      {
        label: "Mastering Bitcoin Proposal (Issue #1221)",
        url: "https://github.com/bitcoinbook/bitcoinbook/issues/1221",
      },
    ],
  },
  {
    title: "BTCPay Server Kiswahili Localization",
    role: "Contributor",
    organization: "BTCPay Server Ecosystem",
    description:
      "Contributed the Kiswahili language pack for BTCPay Server, then filled gaps in Point of Sale and refund screens and corrected financial terms.",
    impact:
      "Lets merchants run self-hosted Bitcoin payments with a Kiswahili interface.",
    status: "Completed",
    links: [
      {
        label: "Language Pack PR #76",
        url: "https://github.com/btcpayserver/btcpayserver-translator/pull/76",
      },
      {
        label: "Terminology Corrections PR #97",
        url: "https://github.com/btcpayserver/btcpayserver-translator/pull/97",
      },
    ],
  },
  {
    title: "Bitsacco Jifunze",
    role: "Developer",
    organization: "Learning Platform",
    description:
      "A bilingual platform for learning about Bitcoin and building with it, available in English and Kiswahili.",
    impact:
      "Connects Bitcoin lessons with practical development and open-source contribution.",
    status: "Ongoing",
    links: [
      {
        label: "Visit Bitsacco Jifunze",
        url: "https://bitsaccojifunze.xyz/sw/",
      },
      {
        label: "Source Repository",
        url: "https://github.com/comwanga/bitsacco-jifunze",
      },
    ],
  },
];

export const swahiliGlossary: GlossaryTerm[] = [
  {
    english: "Unspent Transaction Output (UTXO)",
    swahili: "Matokeo ya Muamala Yasiyotumika (UTXO)",
    explanation: "Sehemu ya sarafu ya Bitcoin inayoweza kutumiwa kama pembejeo katika muamala mpya.",
  },
  {
    english: "Lightning Channel",
    swahili: "Njia ya Malipo ya Umeme (Lightning Channel)",
    explanation: "Makubaliano ya kifedha kati ya pande mbili yanayowezesha malipo ya papo hapo nje ya mnyororo.",
  },
  {
    english: "Mempool",
    swahili: "Kikapu cha Miamala (Mempool)",
    explanation: "Hifadhi ya muda ya miamala iliyothibitishwa na nodi lakini bado haijaingizwa kwenye kitalu.",
  },
  {
    english: "Multisig (Multi-signature)",
    swahili: "Sahihi Nyingi (Multisig)",
    explanation: "Mfumo wa usalama unaohitaji idhini ya funguo zaidi ya moja ili kuruhusu matumizi ya sarafu.",
  },
  {
    english: "Timelock",
    swahili: "Kufunga kwa Muda (Timelock)",
    explanation: "Masharti ya kikanuni yanayozuia matumizi ya Bitcoin hadi muda au kitalu maalum kitakapofika.",
  },
  {
    english: "Self-Custody / Sovereignty",
    swahili: "Ulinzi Binafsi wa Funguo (Self-Custody)",
    explanation: "Umiliki kamili wa sarafu zako kupitia uhifadhi wa funguo za siri bila kutegemea mtu wa tatu.",
  },
];
