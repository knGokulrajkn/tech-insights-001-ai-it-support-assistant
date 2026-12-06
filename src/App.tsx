import { useState } from 'react';
import { Header } from './components/layout/Header';
import { OverviewPage } from './pages/OverviewPage';
import { MobileNav } from './components/layout/MobileNav';
import {
  Sidebar,
  type DashboardPage,
} from './components/layout/Sidebar';

const pageCopy: Record<
  DashboardPage,
  { title: string; description: string; message: string }
> = {
  overview: {
    title: 'Overview',
    description: 'Monitor simulated support activity and review recommendations.',
    message: 'Session metrics, sample scenarios, and recent activity will appear here.',
  },
  'new-issue': {
    title: 'New issue',
    description: 'Create an example support request for the local simulation.',
    message: 'The issue form will be added after the workspace layout is in place.',
  },
  'knowledge-base': {
    title: 'Knowledge base',
    description: 'Check troubleshooting guidance against reliable sources.',
    message: 'Verified educational guides will appear here.',
  },
  about: {
    title: 'About',
    description: 'Learn how this demonstration works and what it does not do.',
    message: 'The project overview and simulation details will appear here.',
  },
};

function App() {
  const [activePage, setActivePage] = useState<DashboardPage>('overview');
  const currentPage = pageCopy[activePage];

  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
          <MobileNav activePage={activePage} onNavigate={setActivePage} />
          <Header
            title={currentPage.title}
            description={currentPage.description}
          />

          {activePage === 'overview' ? (
  <OverviewPage onStartIssue={() => setActivePage('new-issue')} />
) : (
  <section
    aria-labelledby="workspace-preview-title"
    className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
  >
    <p className="text-sm font-semibold text-brand-800">Workspace preview</p>
    <h2
      id="workspace-preview-title"
      className="mt-2 text-xl font-semibold text-ink"
    >
      {currentPage.title} is taking shape
    </h2>
    <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
      {currentPage.message}
    </p>
  </section>
)}
        </div>
      </main>
    </div>
  );
}

export default App;