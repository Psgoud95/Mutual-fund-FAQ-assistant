import { QuestionBox } from "@/components/QuestionBox";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  ExternalLinkIcon,
  FingerprintIcon,
  LandmarkIcon,
  LockIcon,
  ScaleIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "@/components/Icons";
import {
  APPROVED_SOURCES,
  DISCLAIMER,
  LAST_UPDATED_LABEL,
  SUPPORTED_SCHEMES,
} from "@/data/faqData";

const stats = [
  { value: "8", label: "approved FAQs" },
  { value: "3", label: "source sites" },
  { value: "0", label: "personal data stored" },
];

const steps = [
  {
    number: "01",
    title: "Ask",
    description: "Type a factual question or choose one of the examples.",
  },
  {
    number: "02",
    title: "Match",
    description:
      "Keywords are checked against the local FAQ file in your browser.",
  },
  {
    number: "03",
    title: "Verify",
    description:
      "Every answer includes a public source URL and the source date.",
  },
];

export default function Home() {
  return (
    <div id="top" className="relative flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-44 top-20 size-[34rem] rounded-full bg-mint-300/20 blur-3xl" />
        <div className="absolute -right-40 top-0 size-[30rem] rounded-full bg-amber-200/30 blur-3xl" />
        <div className="dot-grid absolute inset-0 opacity-45" />
      </div>

      <header className="sticky top-0 z-40 border-b border-ink-950/5 bg-[#f8faf5]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <a href="#top" className="flex w-fit items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-ink-950 text-mint-200 shadow-[0_10px_25px_-15px_rgba(9,43,36,0.9)]">
              <ShieldCheckIcon className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-tight text-ink-950 sm:text-base">
                Mutual Fund FAQ Assistant
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500">
                SBI Mutual Fund · Kuvera
              </span>
            </span>
          </a>

          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50 px-3 py-1.5 text-[11px] font-bold text-amber-900 shadow-sm">
            <ShieldCheckIcon className="size-3.5" />
            Facts-only. No investment advice.
          </span>
        </div>
      </header>

      <main
        id="main"
        className="relative mx-auto w-full max-w-6xl flex-1 px-5 pb-20 pt-10 lg:px-8 lg:pt-16"
      >
        <section className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">
              <SparklesIcon className="size-3.5 text-mint-700" />
              Official sources, plain language
            </span>

            <h2 className="mt-5 max-w-xl font-display text-5xl leading-[0.98] tracking-[-0.035em] text-ink-950 sm:text-6xl">
              Facts you can verify.
              <span className="mt-1 block italic text-mint-700">
                Advice you won&apos;t get.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-ink-700 sm:text-base">
              A facts-only FAQ assistant for SBI Mutual Fund schemes and Kuvera
              statements. Every response is short, source-linked, and drawn from
              the approved public source set.
            </p>

            <div className="mt-7 grid grid-cols-3 gap-2.5">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-ink-950/8 bg-white/60 p-3.5 shadow-sm"
                >
                  <p className="text-2xl font-semibold tracking-tight text-ink-950">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase leading-4 tracking-[0.12em] text-ink-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500">
                <LandmarkIcon className="size-4 text-mint-700" />
                Schemes in scope
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUPPORTED_SCHEMES.map((scheme) => (
                  <span key={scheme} className="scheme-pill">
                    {scheme}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex gap-3 rounded-2xl border border-mint-700/10 bg-mint-50/60 p-4">
              <LockIcon className="mt-0.5 size-5 shrink-0 text-mint-700" />
              <div>
                <p className="text-sm font-semibold text-ink-950">
                  Private by default
                </p>
                <p className="mt-1 text-xs leading-5 text-ink-700">
                  No login, analytics, cookies, or stored questions. Please do
                  not enter PAN, Aadhaar, OTPs, account numbers, email
                  addresses, or phone numbers.
                </p>
              </div>
            </div>
          </div>

          <QuestionBox />
        </section>

        <section className="mt-16 lg:mt-24">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">
                <ScaleIcon className="size-3.5 text-mint-700" />
                The source set
              </span>
              <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-950 sm:text-4xl">
                Public sources only.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-ink-700">
              Every factual answer is tied to one of these public destinations.
              Open the source to verify the latest details.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {APPROVED_SOURCES.map((source) => (
              <a
                key={source.name}
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-ink-950/8 bg-white/65 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-mint-700/20 hover:bg-white/90 hover:shadow-[0_18px_40px_-30px_rgba(9,43,36,0.5)]"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-mint-50 text-mint-700 ring-1 ring-mint-600/10">
                    <LandmarkIcon className="size-4.5" />
                  </span>
                  <ExternalLinkIcon className="size-4 text-ink-500/45 transition group-hover:text-mint-700" />
                </div>
                <p className="mt-4 text-sm font-semibold text-ink-950">
                  {source.name}
                </p>
                <p className="mt-1 text-xs leading-5 text-ink-700">
                  {source.description}
                </p>
                <p className="mt-4 break-all text-[11px] font-semibold text-mint-700">
                  {source.href.replace("https://", "")}
                </p>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-14 overflow-hidden rounded-[2rem] bg-ink-950 p-6 text-white shadow-[0_35px_80px_-45px_rgba(9,43,36,0.8)] sm:p-8">
          <div className="grid gap-7 md:grid-cols-[0.78fr_1.22fr] md:items-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-mint-200">
                How it works
              </p>
              <h2 className="mt-2 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                Small answers.
                <br />
                Clear boundaries.
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-white/60">
                The assistant never browses the live web, never stores your
                question, and never crosses into advice.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-white/10 bg-white/[0.045] p-4"
                >
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-mint-300">
                    {step.number}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-white">
                    {step.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="flex gap-3 rounded-2xl border border-ink-950/8 bg-white/60 p-4">
            <BookOpenIcon className="mt-0.5 size-5 shrink-0 text-mint-700" />
            <div>
              <p className="text-sm font-semibold text-ink-950">
                Curated, not generated
              </p>
              <p className="mt-1 text-xs leading-5 text-ink-700">
                Answers come from eight fixed FAQ entries, so the assistant
                cannot invent a source or a figure.
              </p>
            </div>
          </div>
          <div className="flex gap-3 rounded-2xl border border-ink-950/8 bg-white/60 p-4">
            <FingerprintIcon className="mt-0.5 size-5 shrink-0 text-mint-700" />
            <div>
              <p className="text-sm font-semibold text-ink-950">
                No personal data
              </p>
              <p className="mt-1 text-xs leading-5 text-ink-700">
                There are no accounts, forms, cookies, or analytics. Inputs are
                checked for sensitive identifiers before a search.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink-950/8 bg-white/55">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 md:flex-row md:items-start md:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink-950">
              <ShieldCheckIcon className="size-4 text-mint-700" />
              {DISCLAIMER}
            </p>
            <p className="mt-2 text-sm leading-6 text-ink-700">
              This assistant provides factual information retrieved from public
              AMC, AMFI and SEBI resources.
            </p>
            <p className="mt-1 text-sm leading-6 text-ink-700">
              Please do not enter PAN, Aadhaar, OTP, account numbers, email
              addresses or phone numbers.
            </p>
            <p className="mt-3 text-[11px] leading-5 text-ink-500">
              Not affiliated with SBI Mutual Fund, AMFI, SEBI, or Kuvera.
              Verify details with the official source before relying on them.
            </p>
          </div>

          <div className="shrink-0 text-[11px] leading-5 text-ink-500">
            <p className="flex items-center gap-1.5 font-medium text-ink-700">
              <SearchIcon className="size-3.5" />
              {LAST_UPDATED_LABEL}
            </p>
            <p className="mt-1">Built for a student assignment.</p>
            <a
              href="#top"
              className="mt-3 inline-flex items-center gap-1 font-semibold text-mint-700 transition hover:text-mint-600"
            >
              Back to top
              <ArrowUpRightIcon className="size-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
