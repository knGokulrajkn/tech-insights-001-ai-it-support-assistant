import {
  BookOpen,
  Info,
  LayoutDashboard,
  Plus,
  type LucideIcon,
} from 'lucide-react';
import type { DashboardPage } from './Sidebar';

type NavItem = {
  page: DashboardPage;
  label: string;
  icon: LucideIcon;
};

type MobileNavProps = {
  activePage: DashboardPage;
  onNavigate: (page: DashboardPage) => void;
};

const navItems: NavItem[] = [
  { page: 'overview', label: 'Overview', icon: LayoutDashboard },
  { page: 'new-issue', label: 'New issue', icon: Plus },
  { page: 'knowledge-base', label: 'Knowledge base', icon: BookOpen },
  { page: 'about', label: 'About', icon: Info },
];

export function MobileNav({ activePage, onNavigate }: MobileNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="mb-6 flex gap-2 overflow-x-auto pb-1 lg:hidden"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = activePage === item.page;

        return (
          <button
            key={item.page}
            type="button"
            aria-current={active ? 'page' : undefined}
            onClick={() => onNavigate(item.page)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-colors ${
              active
                ? 'border-brand-950 bg-brand-950 text-white'
                : 'border-border bg-surface text-muted hover:text-ink'
            }`}
          >
            <Icon aria-hidden="true" size={16} />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}