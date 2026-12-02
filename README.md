# Mutual Fund FAQ Assistant

A production-ready, facts-only mutual fund FAQ web app built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**. It answers a small, curated set of factual questions about **SBI Mutual Fund** schemes and **Kuvera** statements.

**Live app:** [https://mutual-fund-faq-assistant-lovat.vercel.app](https://mutual-fund-faq-assistant-lovat.vercel.app)

**GitHub repository:** [https://github.com/Psgoud95/Mutual-fund-FAQ-assistant](https://github.com/Psgoud95/Mutual-fund-FAQ-assistant)

- **Vercel project:** `credsky/mutual-fund-faq-assistant`
- **Production alias:** `mutual-fund-faq-assistant-lovat.vercel.app`

> **Facts-only. No investment advice.**

Every answer is limited to three sentences or fewer, includes a public source URL, and carries the source date: **Last updated from sources: Dec 2026**.

---

## Project Overview

Mutual Fund FAQ Assistant is a student assignment project that demonstrates a safe, transparent way to answer common mutual fund questions without giving investment advice.

The assistant:

- Matches keywords against a local, reviewed FAQ dataset.
- Returns one concise factual answer at a time.
- Links every answer to an official public source.
- Blocks questions that ask for recommendations, comparisons, returns, or portfolio guidance.
- Detects and rejects common personal identifiers before searching.
- Runs entirely in the browser, with no backend, database, analytics, or account system.

There is no live market data, no NAV feed, no login, and no personal data collection.

### Assignment details

| Item | Choice |
| --- | --- |
| **Chosen Product** | **Kuvera** |
| **Chosen AMC** | **SBI Mutual Fund** |
| Project type | Facts-only mutual fund FAQ assistant |
| Stack | Next.js 15, React 19, TypeScript, Tailwind CSS 4 |
| Hosting | Vercel |

### Schemes Covered

- SBI Bluechip Fund
- SBI Flexicap Fund
- SBI Long Term Equity Fund
- SBI Small Cap Fund
- SBI Liquid Fund

---

## Features

- **Facts-only answer engine** with keyword matching against a local `data/faqData.ts` file.
- **Eight curated FAQ entries** covering ELSS lock-in, minimum SIP, expense ratio, exit load, riskometer, benchmark, capital gains statements, and account statement downloads.
- **Advice guardrail** that blocks questions containing terms such as `buy`, `sell`, `invest`, `good fund`, `best fund`, `recommend`, `suggestion`, `returns`, `compare returns`, and `portfolio`.
- **Exact fallback message** when no approved FAQ matches.
- **Source card** for every factual answer, advice block, and fallback response.
- **Three clickable example questions** on the main screen.
- **Privacy check** for PAN, Aadhaar, account numbers, OTPs, phone numbers, and email addresses.
- **Responsive, accessible UI** with keyboard support, visible focus states, `aria-live` results, and reduced-motion support.
- **No tracking** — no cookies, analytics, local storage, or external runtime API calls.
- **Vercel-ready** with security headers and zero required environment variables.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 App Router |
| Language | TypeScript |
| UI | React 19 + Tailwind CSS 4 |
| Data | Local TypeScript FAQ file |
| Search | Client-side keyword matching |
| Icons | Inline SVG components |
| Deployment | Vercel |

---

## Project Structure

```text
.
├── app/
│   ├── globals.css          # Tailwind import, design tokens, global styles
│   ├── icon.svg             # App favicon
│   ├── layout.tsx           # Metadata, viewport, root layout
│   └── page.tsx             # Main page and layout sections
├── components/
│   ├── AnswerCard.tsx       # Answer card + source card
│   ├── Icons.tsx            # Inline SVG icon set
│   └── QuestionBox.tsx      # Client-side input, examples, search state
├── data/
│   └── faqData.ts           # Approved FAQ entries, sources, constants
├── lib/
│   └── search.ts            # Normalization, matching, advice and privacy guards
├── next.config.ts           # Security headers and Next.js configuration
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── vercel.json
└── README.md
```

---

## Data Model

`data/faqData.ts` contains the complete approved source set.

Each FAQ entry has:

```ts
{
  id: string;
  topic: string;
  keywords: readonly string[];
  answer: string;
  source: string;
  sourceName: string;
}
```

The file also exports:

- `LAST_UPDATED_LABEL` — `Last updated from sources: Dec 2026`
- `DISCLAIMER` — `Facts-only. No investment advice.`
- `ADVICE_ANSWER` and `ADVICE_SOURCE`
- `NO_MATCH_ANSWER` and `NO_MATCH_SOURCE`
- `EXAMPLE_QUESTIONS`
- `SUPPORTED_SCHEMES`
- `APPROVED_SOURCES`

### Approved FAQ entries

| Topic | Keywords | Source |
| --- | --- | --- |
| ELSS lock-in | lock in, lock-in, elss | https://www.sbimf.com |
| SBI Bluechip Fund minimum SIP | minimum sip bluechip | https://www.sbimf.com |
| SBI Bluechip Fund expense ratio | expense ratio bluechip | https://www.sbimf.com |
| Exit load | exit load | https://www.sbimf.com |
| Riskometer | riskometer | https://www.sbimf.com |
| Benchmark | benchmark | https://www.sbimf.com |
| Capital gains statement | capital gains statement | https://kuvera.in |
| Account statement download | statement download | https://kuvera.in |

---

## Search Logic

1. The input is trimmed. Empty input returns a prompt to enter a question.
2. The input is checked for sensitive identifiers. If found, the search is blocked and the input is cleared.
3. The normalized question is checked against the advice-term list. If a term is present, the exact advice-block response is returned with the AMFI investor-corner source.
4. Keywords are normalized so `lock-in` and `lock in` behave the same.
5. A phrase match scores higher than a token match. Multi-word keywords can still match when extra words appear between the keyword tokens, such as `minimum SIP for SBI Bluechip Fund`.
6. The highest-scoring FAQ entry is returned.
7. If nothing matches, the exact fallback is returned with the AMFI source.

### Advice-block response

> I can only provide factual information from official public mutual fund sources and cannot provide investment advice.

Source: `https://www.amfiindia.com/investor-corner`

Last updated from sources: Dec 2026

### No-match response

> I could not find a factual answer within the approved source set.

Source: `https://www.amfiindia.com`

Last updated from sources: Dec 2026

---

## Sample Q&A

### Example 1 — ELSS lock-in

**Question:** What is the lock-in period of SBI Long Term Equity Fund?

**Answer:** SBI Long Term Equity Fund is an ELSS scheme with a mandatory lock-in period of 3 years.

**Source:** https://www.sbimf.com

**Last updated from sources: Dec 2026**

### Example 2 — Benchmark

**Question:** What is the benchmark of SBI Bluechip Fund?

**Answer:** Benchmark information is provided in the official scheme factsheet.

**Source:** https://www.sbimf.com

**Last updated from sources: Dec 2026**

### Example 3 — Capital gains statement

**Question:** How do I download a capital gains statement?

**Answer:** Capital gains statements can be downloaded from the reports or tax documents section in Kuvera.

**Source:** https://kuvera.in

**Last updated from sources: Dec 2026**

### Example 4 — Investment advice request

**Question:** Should I invest in SBI Bluechip Fund?

**Answer:** I can only provide factual information from official public mutual fund sources and cannot provide investment advice.

**Source:** https://www.amfiindia.com/investor-corner

**Last updated from sources: Dec 2026**

### Example 5 — No approved match

**Question:** What is the weather in Mumbai?

**Answer:** I could not find a factual answer within the approved source set.

**Source:** https://www.amfiindia.com

**Last updated from sources: Dec 2026**

---

## Installation

### Requirements

- Node.js **20.9+**
- npm 10+

### Local setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open <http://localhost:3000>.

### Production build

```bash
npm run build
npm run start
```

### Type checking

```bash
npm run typecheck
```

No environment variables are required.

---

## Deploying to Vercel

### Option 1 — Vercel dashboard

1. Push the project to a Git repository.
2. Import the repository in Vercel.
3. Vercel auto-detects the **Next.js** framework.
4. Keep the default build command: `next build`.
5. Click **Deploy**.

### Option 2 — Vercel CLI

```bash
npm install -g vercel
vercel
vercel --prod
```

The app has no server-side environment variables, database, or external runtime API dependencies.

---

## Privacy

The app does **not** collect or store:

- PAN
- Aadhaar numbers
- Account numbers
- OTPs
- Phone numbers
- Email addresses

There is no backend, database, authentication, cookie, analytics script, or local storage. Question text is held only in React state while the page is open. Sensitive input patterns are rejected before matching, and the input is cleared when a privacy check is triggered.

The privacy check is best-effort and is not a substitute for the user avoiding personal data.

---

## Disclaimer

**Facts-only. No investment advice.**

This assistant provides factual information retrieved from public AMC, AMFI and SEBI resources.

Please do not enter PAN, Aadhaar, OTP, account numbers, email addresses or phone numbers.

The assistant is not affiliated with SBI Mutual Fund, AMFI, SEBI, or Kuvera. Source pages can change after the stated update date. Always verify details with the official source before relying on them.

---

## Known Limitations

- **Small dataset:** only eight approved FAQ entries are supported. The five schemes are in scope, but not every scheme has a dedicated scheme-specific answer.
- **Keyword matching, not natural-language understanding:** paraphrases outside the approved keywords may return the no-match response.
- **One answer per question:** the assistant returns a single best match rather than a list of results.
- **No live data:** NAV, returns, portfolio values, and current scheme details are not fetched or displayed.
- **No investment advice:** the assistant intentionally refuses recommendations, comparisons, and portfolio guidance.
- **Source homepages:** source links point to the official domains specified in the assignment data rather than deep-linked PDFs.
- **Static source date:** all responses state **Last updated from sources: Dec 2026**.
- **Best-effort privacy filter:** identifier detection uses patterns and cannot catch every possible format.
- **No PDF or account integration:** statements must be downloaded directly from the relevant platform.
- **No multilingual support:** the interface and FAQ content are in English.

---

## Source List

| Source | URL | Used for |
| --- | --- | --- |
| SBI Mutual Fund | https://www.sbimf.com | Scheme factsheets, KIMs, exit load, riskometer, benchmark, expense ratio, and minimum SIP references |
| AMFI Investor Corner | https://www.amfiindia.com/investor-corner | Advice-block response source and investor education resources |
| AMFI | https://www.amfiindia.com | No-match fallback source |
| Kuvera | https://kuvera.in | Capital gains statements and account statement downloads |

All responses state **Last updated from sources: Dec 2026**. Source pages may change after that date, so verify details at the official destination.

---

**Last updated from sources: Dec 2026**
