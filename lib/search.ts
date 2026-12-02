import {
  ADVICE_ANSWER,
  ADVICE_SOURCE,
  faqData,
  LAST_UPDATED_LABEL,
  NO_MATCH_ANSWER,
  NO_MATCH_SOURCE,
  type FaqEntry,
} from "@/data/faqData";

export type SearchResult =
  | {
      status: "answer";
      question: string;
      answer: string;
      sourceUrl: string;
      sourceName: string;
      lastUpdated: string;
      topic: string;
      matchedKeyword: string;
    }
  | {
      status: "advice" | "not-found";
      question: string;
      answer: string;
      sourceUrl: string;
      sourceName: string;
      lastUpdated: string;
    }
  | {
      status: "sensitive";
      message: string;
    }
  | {
      status: "empty";
      message: string;
    };

const SENSITIVE_MESSAGE =
  "For your privacy, remove PAN, Aadhaar, account numbers, OTPs, phone numbers and email addresses before searching. This assistant does not store any input.";

const EMPTY_MESSAGE = "Enter a factual question to search the approved FAQ set.";

const SENSITIVE_PATTERNS: readonly RegExp[] = [
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
  /\b[A-Z]{5}[0-9]{4}[A-Z]\b/i,
  /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/,
  /(?:\+?91[\s-]?)?\b[6-9]\d{9}\b/,
  /\b\d{6,18}\b/,
];

const ADVICE_PATTERNS: readonly RegExp[] = [
  /\bbuy(?:s|ing|ed)?\b/,
  /\bsell(?:s|ing|sold)?\b/,
  /\binvest(?:s|ed|ing|ment|ments)?\b/,
  /\bgood\s+(?:mutual\s+)?funds?\b/,
  /\bbest\s+(?:mutual\s+)?funds?\b/,
  /\brecommend(?:s|ed|ation|ations|ing)?\b/,
  /\bsuggest(?:s|ed|ion|ions|ing)?\b/,
  /\breturns?\b/,
  /\bcompare\s+(?:the\s+)?returns?\b/,
  /\bportfolio\b/,
];

/**
 * Lowercases and reduces punctuation to spaces so that phrases such as
 * "lock-in" and "lock in" are treated consistently.
 */
export function normalizeText(value: string): string {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function containsSensitiveData(value: string): boolean {
  return SENSITIVE_PATTERNS.some((pattern) => pattern.test(value));
}

function requestsAdvice(normalizedQuestion: string): boolean {
  return ADVICE_PATTERNS.some((pattern) => pattern.test(normalizedQuestion));
}

function scoreKeyword(
  normalizedQuestion: string,
  keyword: string,
): number {
  const normalizedKeyword = normalizeText(keyword);

  if (!normalizedKeyword) {
    return 0;
  }

  const paddedQuestion = ` ${normalizedQuestion} `;

  if (paddedQuestion.includes(` ${normalizedKeyword} `)) {
    return 100 + normalizedKeyword.split(" ").length * 10;
  }

  const tokens = normalizedKeyword
    .split(" ")
    .filter((token) => token.length > 1 || /^\d+$/.test(token));

  if (tokens.length < 2) {
    return 0;
  }

  const allTokensPresent = tokens.every((token) =>
    paddedQuestion.includes(` ${token} `),
  );

  return allTokensPresent ? 90 + tokens.length * 10 : 0;
}

function findBestEntry(
  normalizedQuestion: string,
): { entry: FaqEntry; keyword: string } | null {
  let best: { entry: FaqEntry; keyword: string; score: number } | null = null;

  for (const entry of faqData) {
    for (const keyword of entry.keywords) {
      const score = scoreKeyword(normalizedQuestion, keyword);

      if (score > (best?.score ?? 0)) {
        best = { entry, keyword, score };
      }
    }
  }

  return best ? { entry: best.entry, keyword: best.keyword } : null;
}

export function searchFaq(rawQuestion: string): SearchResult {
  const question = rawQuestion.trim();

  if (!question) {
    return { status: "empty", message: EMPTY_MESSAGE };
  }

  if (containsSensitiveData(question)) {
    return { status: "sensitive", message: SENSITIVE_MESSAGE };
  }

  const normalizedQuestion = normalizeText(question);

  if (requestsAdvice(normalizedQuestion)) {
    return {
      status: "advice",
      question,
      answer: ADVICE_ANSWER,
      sourceUrl: ADVICE_SOURCE,
      sourceName: "AMFI",
      lastUpdated: LAST_UPDATED_LABEL,
    };
  }

  const match = findBestEntry(normalizedQuestion);

  if (!match) {
    return {
      status: "not-found",
      question,
      answer: NO_MATCH_ANSWER,
      sourceUrl: NO_MATCH_SOURCE,
      sourceName: "AMFI",
      lastUpdated: LAST_UPDATED_LABEL,
    };
  }

  return {
    status: "answer",
    question,
    answer: match.entry.answer,
    sourceUrl: match.entry.source,
    sourceName: match.entry.sourceName,
    lastUpdated: LAST_UPDATED_LABEL,
    topic: match.entry.topic,
    matchedKeyword: match.keyword,
  };
}
