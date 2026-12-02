import type { SearchResult } from "@/lib/search";
import {
  AlertTriangleIcon,
  BookOpenIcon,
  CheckCircleIcon,
  CircleHelpIcon,
  ClockIcon,
  ExternalLinkIcon,
  InfoIcon,
  LockIcon,
  ScaleIcon,
} from "@/components/Icons";

type AnswerCardProps = {
  result: SearchResult;
};

function getStatusMeta(result: SearchResult) {
  switch (result.status) {
    case "answer":
      return {
        label: "Factual answer",
        Icon: CheckCircleIcon,
        badgeClass:
          "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-600/15",
        cardClass: "border-emerald-900/10 bg-white/90",
      };
    case "advice":
      return {
        label: "Advice request blocked",
        Icon: AlertTriangleIcon,
        badgeClass: "bg-amber-100 text-amber-900 ring-1 ring-amber-500/20",
        cardClass: "border-amber-300/70 bg-amber-50/85",
      };
    case "not-found":
      return {
        label: "No approved match",
        Icon: CircleHelpIcon,
        badgeClass: "bg-slate-100 text-slate-700 ring-1 ring-slate-400/20",
        cardClass: "border-slate-300/70 bg-slate-50/85",
      };
    case "sensitive":
      return {
        label: "Privacy check",
        Icon: LockIcon,
        badgeClass: "bg-rose-100 text-rose-800 ring-1 ring-rose-500/15",
        cardClass: "border-rose-200 bg-rose-50/85",
      };
    case "empty":
      return {
        label: "Start here",
        Icon: InfoIcon,
        badgeClass: "bg-sky-100 text-sky-800 ring-1 ring-sky-500/15",
        cardClass: "border-sky-200 bg-sky-50/85",
      };
  }
}

export function AnswerCard({ result }: AnswerCardProps) {
  const meta = getStatusMeta(result);
  const StatusIcon = meta.Icon;

  if (result.status === "sensitive" || result.status === "empty") {
    return (
      <div className="animate-fade-up">
        <article className={`rounded-2xl border p-5 ${meta.cardClass}`}>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${meta.badgeClass}`}
          >
            <StatusIcon className="size-3.5" />
            {meta.label}
          </span>
          <p className="mt-3 text-sm leading-6 text-ink-900">{result.message}</p>
          {result.status === "sensitive" ? (
            <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-rose-800/80">
              <LockIcon className="size-3.5" />
              Nothing was sent or stored.
            </p>
          ) : null}
        </article>
      </div>
    );
  }

  return (
    <div className="animate-fade-up space-y-3">
      <article className={`rounded-2xl border p-5 ${meta.cardClass}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${meta.badgeClass}`}
          >
            <StatusIcon className="size-3.5" />
            {meta.label}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-500">
            3 sentences max
          </span>
        </div>

        <p className="mt-3 text-[15px] leading-7 text-ink-900">
          {result.answer}
        </p>

        {result.status === "answer" ? (
          <div className="mt-4 flex items-center gap-2 border-t border-ink-950/8 pt-3 text-xs text-ink-500">
            <BookOpenIcon className="size-3.5" />
            <span>Topic: {result.topic}</span>
          </div>
        ) : null}

        {result.status === "advice" ? (
          <p className="mt-4 border-t border-amber-900/10 pt-3 text-xs leading-5 text-amber-900/75">
            This assistant only retrieves approved factual entries. It does not
            evaluate, rank, or recommend schemes.
          </p>
        ) : null}

        {result.status === "not-found" ? (
          <p className="mt-4 border-t border-slate-900/10 pt-3 text-xs leading-5 text-slate-600">
            Try an example question or rephrase using terms such as lock-in,
            exit load, benchmark, riskometer, expense ratio, or statement.
          </p>
        ) : null}
      </article>

      <aside className="overflow-hidden rounded-2xl bg-ink-950 p-5 text-white shadow-[0_18px_45px_-28px_rgba(9,43,36,0.9)]">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-mint-200">
          <ScaleIcon className="size-3.5" />
          Source
        </div>

        <a
          href={result.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-3 block rounded-xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">
                {result.sourceName}
              </p>
              <p className="mt-1 break-all font-mono text-[11px] leading-5 text-white/65 transition group-hover:text-mint-200">
                {result.sourceUrl}
              </p>
            </div>
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/10 text-mint-200 transition group-hover:bg-white/15 group-hover:text-white">
              <ExternalLinkIcon className="size-4" />
            </span>
          </div>
        </a>

        <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-[11px] text-white/60">
          <ClockIcon className="size-3.5" />
          <span>{result.lastUpdated}</span>
        </div>
      </aside>
    </div>
  );
}
