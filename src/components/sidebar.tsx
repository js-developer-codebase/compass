import { Suspense } from 'react';

import { Logo } from './logo';
import { Navigation } from './navigation';
import { Projects } from './projects';
import { WorkspaceSwitcher } from './workspaces-switcher';

export const Sidebar = () => {
  return (
    <aside className="flex size-full flex-col bg-transparent px-4 py-5">
      <div className="flex items-center px-2 pb-4">
        <Logo />
      </div>

      <div className="border-t border-slate-200/60 pt-4">
        <Suspense>
          <WorkspaceSwitcher />
        </Suspense>
      </div>

      <div className="mt-6 border-t border-slate-200/60 pt-5">
        <p className="mb-2 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Menu
        </p>
        <Navigation />
      </div>

      <div className="mt-6 flex-1 border-t border-slate-200/60 pt-5">
        <Suspense>
          <Projects />
        </Suspense>
      </div>
    </aside>
  );
};
