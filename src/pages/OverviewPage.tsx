import {
  Activity,
  ArrowRight,
  ClipboardList,
  Clock,
  ShieldAlert,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

type MetricCardProps = {
  label: string;
  value: number;
  note: string;
  icon: LucideIcon;
};

type OverviewPageProps = {
  onStartIssue: () => void;
};

const metrics: MetricCardProps[] = [
  {
    label: 'Issues analyzed',
    value: 0,
    note: 'This browser session',
    icon: ClipboardList,
  },
  {
    label: 'Awaiting review',
    value: 0,
    note: 'Human verification required',
    icon: Clock,
  },
  {
    label: 'Privacy alerts',
    value: 0,
    note: 'Sensitive patterns flagged',
    icon: ShieldAlert,
  },
];

function MetricCard({ label, value, note, icon: Icon }: MetricCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-4 text-3xl font-semibold tracking-tight text-ink">
            {value}
          </p>
        </div>
        <span className="grid size-10 place-items-center rounded-xl bg-accent-400/15 text-brand-800">
          <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
        </span>
      </div>
      <p className="mt-3 text-xs text-muted">{note}</p>
    </article>
  );
}

export function OverviewPage({ onStartIssue }: OverviewPageProps) {
  return (
    <div className="space-y-6">
      <section
        aria-label="Session metrics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="relative overflow-hidden rounded-3xl bg-brand-950 p-7 text-white shadow-sm sm:p-8 lg:col-span-2">
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-10 size-48 rounded-full bg-accent-400/10 blur-2xl"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-accent-400">
              <Sparkles aria-hidden="true" size={14} />
              Interactive learning demo
            </span>

            <h2 className="mt-5 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
              AI can recommend. Humans must verify.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
              Explore how a simulated assistant turns an IT issue into a
              structured troubleshooting draft for a person to review.
            </p>

            <button
              type="button"
              onClick={onStartIssue}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent-400 px-4 py-2.5 text-sm font-semibold text-brand-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
            >
              Start a sample issue
              <ArrowRight aria-hidden="true" size={16} />
            </button>
          </div>
        </section>

        <section className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
          <div className="grid size-10 place-items-center rounded-xl bg-brand-900/5 text-brand-800">
            <ShieldAlert aria-hidden="true" size={19} />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-ink">
            Human review
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Recommendations stay pending until a person checks the evidence and
            possible impact.
          </p>

          <ol className="mt-5 space-y-3 text-sm text-ink">
            <li className="flex gap-3">
              <span className="font-semibold text-accent-500">01</span>
              Check the evidence
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-accent-500">02</span>
              Understand possible impact
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-accent-500">03</span>
              Decide whether to approve
            </li>
          </ol>
        </section>
      </div>

      <section className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-ink">Recent activity</h2>
            <p className="mt-1 text-sm text-muted">
              Demo activity for this browser session
            </p>
          </div>
          <span className="rounded-full bg-brand-900/5 px-3 py-1 text-xs font-medium text-brand-800">
            Session only
          </span>
        </div>

        <div className="mt-5 flex flex-col items-center rounded-2xl border border-dashed border-border px-6 py-9 text-center">
          <Activity aria-hidden="true" className="text-muted" size={22} />
          <p className="mt-3 text-sm font-medium text-ink">
            No issues analyzed yet
          </p>
          <p className="mt-1 max-w-md text-sm leading-6 text-muted">
            Start a sample issue to see the simulated analysis and review flow
            here.
          </p>
        </div>
      </section>
    </div>
  );
}