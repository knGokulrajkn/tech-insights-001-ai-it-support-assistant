import {
  BookOpen,
  Info,
  LayoutDashboard,
  Plus,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

export type DashboardPage =
  | 'overview'
  | 'new-issue'
  | 'knowledge-base'
  | 'about';

type NavItem = {
  page: DashboardPage;
  label: string;
  icon: LucideIcon;
};

type SidebarProps = {
  activePage: DashboardPage;
  onNavigate: (page: DashboardPage) => void;
};

const navItems: NavItem[] = [
  { page: 'overview', label: 'Overview', icon: LayoutDashboard },
  { page: 'new-issue', label: 'New issue', icon: Plus },
  { page: 'knowledge-base', label: 'Knowledge base', icon: BookOpen },
  { page: 'about', label: 'About', icon: Info },
];

function NavButton({
  item,
  active,
  onClick,
}: {
  item: NavItem;
  active: boolean;
  onClick: () => void;
}) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl border-0 px-3 py-2.5 text-left text-sm font-medium transition-colors ${
        active
          ? 'bg-white/10 text-white'
          : 'bg-transparent text-white/65 hover:bg-white/5 hover:text-white'
      }`}
    >
      <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
      <span>{item.label}</span>
      {active && (
        <span
          aria-hidden="true"
          className="ml-auto size-1.5 rounded-full bg-accent-400"
        />
      )}
    </button>
  );
}

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-white/10 bg-brand-950 px-4 py-5 text-white lg:flex">
      <div className="flex items-center gap-3 px-2">
        <div className="grid size-10 place-items-center rounded-xl bg-accent-400 text-brand-950">
          <ShieldCheck aria-hidden="true" size={22} />
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide">TechAssist</p>
          <p className="mt-0.5 text-xs text-white/60">AI Support Lab</p>
        </div>
      </div>

      <nav aria-label="Primary navigation" className="mt-10">
        <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">
          Workspace
        </p>
        <div className="mt-3 space-y-1">
          {navItems.map((item) => (
            <NavButton
              key={item.page}
              item={item}
              active={activePage === item.page}
              onClick={() => onNavigate(item.page)}
            />
          ))}
        </div>
      </nav>

      <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-accent-400">
          <ShieldCheck aria-hidden="true" size={15} />
          Simulation mode
        </div>
        <p className="mt-2 text-xs leading-5 text-white/60">
          Suggestions are examples. Verify them before taking action.
        </p>
      </div>

      <p className="mt-4 px-2 text-[11px] text-white/40">
        Tech Insights #001
      </p>
    </aside>
  );
}