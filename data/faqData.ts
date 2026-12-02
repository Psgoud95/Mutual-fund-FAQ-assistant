export type FaqEntry = {
  id: string;
  topic: string;
  keywords: readonly string[];
  answer: string;
  source: string;
  sourceName: string;
};

export const LAST_UPDATED = "Dec 2026";
export const LAST_UPDATED_LABEL = `Last updated from sources: ${LAST_UPDATED}`;
export const DISCLAIMER = "Facts-only. No investment advice.";

export const ADVICE_ANSWER =
  "I can only provide factual information from official public mutual fund sources and cannot provide investment advice.";
export const ADVICE_SOURCE = "https://www.amfiindia.com/investor-corner";

export const NO_MATCH_ANSWER =
  "I could not find a factual answer within the approved source set.";
export const NO_MATCH_SOURCE = "https://www.amfiindia.com";

export const EXAMPLE_QUESTIONS = [
  "What is the lock-in period of SBI Long Term Equity Fund?",
  "What is the benchmark of SBI Bluechip Fund?",
  "How do I download a capital gains statement?",
] as const;

export const SUPPORTED_SCHEMES = [
  "SBI Bluechip Fund",
  "SBI Flexicap Fund",
  "SBI Long Term Equity Fund",
  "SBI Small Cap Fund",
  "SBI Liquid Fund",
] as const;

export const APPROVED_SOURCES = [
  {
    name: "SBI Mutual Fund",
    href: "https://www.sbimf.com",
    description:
      "Official scheme factsheets, Key Information Memorandums and statutory disclosures.",
  },
  {
    name: "AMFI",
    href: "https://www.amfiindia.com/investor-corner",
    description:
      "Investor education and industry-level mutual fund resources.",
  },
  {
    name: "Kuvera",
    href: "https://kuvera.in",
    description:
      "Account statements and capital gains reports for mutual fund investors.",
  },
] as const;

export const faqData = [
  {
    id: "elss-lock-in",
    topic: "ELSS lock-in period",
    keywords: ["lock in", "lock-in", "elss"],
    answer:
      "SBI Long Term Equity Fund is an ELSS scheme with a mandatory lock-in period of 3 years.",
    source: "https://www.sbimf.com",
    sourceName: "SBI Mutual Fund",
  },
  {
    id: "bluechip-minimum-sip",
    topic: "SBI Bluechip Fund minimum SIP",
    keywords: ["minimum sip bluechip"],
    answer:
      "Refer to the latest SBI Bluechip Fund factsheet for the current minimum SIP requirements.",
    source: "https://www.sbimf.com",
    sourceName: "SBI Mutual Fund",
  },
  {
    id: "bluechip-expense-ratio",
    topic: "SBI Bluechip Fund expense ratio",
    keywords: ["expense ratio bluechip"],
    answer:
      "The latest expense ratio is available in the official SBI Bluechip Fund factsheet.",
    source: "https://www.sbimf.com",
    sourceName: "SBI Mutual Fund",
  },
  {
    id: "exit-load",
    topic: "Exit load",
    keywords: ["exit load"],
    answer:
      "Exit load provisions are available in the respective scheme factsheet and Scheme Information Document.",
    source: "https://www.sbimf.com",
    sourceName: "SBI Mutual Fund",
  },
  {
    id: "riskometer",
    topic: "Riskometer",
    keywords: ["riskometer"],
    answer:
      "Riskometer information is published in official scheme factsheets and KIM documents.",
    source: "https://www.sbimf.com",
    sourceName: "SBI Mutual Fund",
  },
  {
    id: "benchmark",
    topic: "Scheme benchmark",
    keywords: ["benchmark"],
    answer:
      "Benchmark information is provided in the official scheme factsheet.",
    source: "https://www.sbimf.com",
    sourceName: "SBI Mutual Fund",
  },
  {
    id: "capital-gains-statement",
    topic: "Capital gains statement",
    keywords: ["capital gains statement"],
    answer:
      "Capital gains statements can be downloaded from the reports or tax documents section in Kuvera.",
    source: "https://kuvera.in",
    sourceName: "Kuvera",
  },
  {
    id: "statement-download",
    topic: "Account statement download",
    keywords: ["statement download"],
    answer:
      "Account statements can be downloaded through the mutual fund platform account section.",
    source: "https://kuvera.in",
    sourceName: "Kuvera",
  },
] satisfies readonly FaqEntry[];
