import { ShieldCheck } from 'lucide-react';

type HeaderProps = {
  title: string;
  description: string;
};

export function Header({ title, description }: HeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-brand-800">
          TechAssist Workspace
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
          {title}
        </h1>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>

      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-accent-500/20 bg-accent-400/15 px-3 py-2 text-sm font-semibold text-brand-900">
        <ShieldCheck aria-hidden="true" size={16} />
        Simulation mode
      </div>
    </header>
  );
}