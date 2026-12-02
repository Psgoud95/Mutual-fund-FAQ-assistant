"use client";

import { useRef, useState } from "react";
import { AnswerCard } from "@/components/AnswerCard";
import {
  ArrowUpRightIcon,
  LockIcon,
  SearchIcon,
  SparklesIcon,
} from "@/components/Icons";
import { EXAMPLE_QUESTIONS } from "@/data/faqData";
import { searchFaq, type SearchResult } from "@/lib/search";

const MAX_QUESTION_LENGTH = 240;

export function QuestionBox() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [inputError, setInputError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  function runSearch(rawQuestion: string) {
    const trimmedQuestion = rawQuestion.trim();

    if (!trimmedQuestion) {
      setInputError("Enter a factual question to search.");
      setResult(null);
      return;
    }

    setInputError("");
    setQuestion(trimmedQuestion);

    const nextResult = searchFaq(trimmedQuestion);
    setResult(nextResult);

    if (nextResult.status === "sensitive") {
      setQuestion("");
    }

    window.requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runSearch(question);
  }

  return (
    <section
      aria-labelledby="assistant-heading"
      className="surface-card relative overflow-hidden rounded-[2rem] p-5 sm:p-7"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-mint-600 via-mint-400 to-amber-300" />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-mint-700">
            Ask the assistant
          </p>
          <h2
            id="assistant-heading"
            className="mt-1.5 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl"
          >
            What would you like to verify?
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-950/8 bg-white/70 px-2.5 py-1 text-[10px] font-semibold text-ink-500">
          <span className="size-1.5 rounded-full bg-mint-500 shadow-[0_0_0_3px_rgba(43,167,127,0.12)]" />
          Local search
        </span>
      </div>

      <div className="mt-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500">
          Try an example
        </p>
        <div className="mt-2.5 grid gap-2">
          {EXAMPLE_QUESTIONS.map((example, index) => (
            <button
              key={example}
              type="button"
              onClick={() => runSearch(example)}
              className="example-chip group"
            >
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint-50 text-[10px] font-bold text-mint-700 ring-1 ring-mint-600/10">
                {index + 1}
              </span>
              <span className="flex-1">{example}</span>
              <ArrowUpRightIcon className="mt-0.5 size-4 shrink-0 text-ink-500/50 transition group-hover:text-mint-700" />
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6" noValidate>
        <label htmlFor="faq-question" className="sr-only">
          Ask a factual mutual fund question
        </label>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-500" />
            <input
              id="faq-question"
              name="question"
              type="text"
              value={question}
              onChange={(event) => {
                setQuestion(event.target.value);
                if (inputError) {
                  setInputError("");
                }
              }}
              maxLength={MAX_QUESTION_LENGTH}
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              aria-invalid={inputError ? true : undefined}
              aria-describedby={
                inputError ? "question-error question-privacy" : "question-privacy"
              }
              placeholder="e.g. What is the exit load for SBI Bluechip Fund?"
              className="h-12 w-full rounded-xl border border-ink-950/10 bg-white/85 pl-10 pr-14 text-sm text-ink-950 shadow-sm transition placeholder:text-ink-500/65 focus:border-mint-600/45 focus:bg-white focus:outline-none focus:ring-4 focus:ring-mint-600/10"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-medium tabular-nums text-ink-500/60">
              {question.length}/{MAX_QUESTION_LENGTH}
            </span>
          </div>

          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-ink-950 px-5 text-sm font-semibold text-white shadow-[0_12px_28px_-16px_rgba(9,43,36,0.9)] transition hover:-translate-y-0.5 hover:bg-ink-900 hover:shadow-[0_16px_32px_-16px_rgba(9,43,36,0.75)] active:translate-y-0"
          >
            Ask
            <ArrowUpRightIcon className="size-4" />
          </button>
        </div>

        {inputError ? (
          <p
            id="question-error"
            role="alert"
            className="mt-2 text-xs font-medium text-rose-700"
          >
            {inputError}
          </p>
        ) : null}

        <div
          id="question-privacy"
          className="mt-3 flex items-start gap-1.5 text-[11px] leading-5 text-ink-500"
        >
          <LockIcon className="mt-0.5 size-3.5 shrink-0 text-mint-700" />
          <span>
            No PAN, Aadhaar, OTPs, account numbers, email addresses, or phone
            numbers. Searches stay in your browser.
          </span>
        </div>
      </form>

      <div ref={resultRef} aria-live="polite" className="mt-6 scroll-mt-28">
        {result ? (
          <AnswerCard result={result} />
        ) : (
          <div className="rounded-2xl border border-dashed border-ink-950/15 bg-[#f8faf5]/70 p-6 text-center">
            <span className="mx-auto grid size-11 place-items-center rounded-2xl bg-mint-50 text-mint-700 ring-1 ring-mint-600/10">
              <SparklesIcon className="size-5" />
            </span>
            <p className="mt-3 text-sm font-semibold text-ink-950">
              Your answer will appear here
            </p>
            <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-ink-500">
              Ask about lock-in periods, minimum SIPs, expense ratios, exit
              loads, benchmarks, riskometers, or statements.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
