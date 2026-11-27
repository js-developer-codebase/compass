'use client';

import { usePathname } from 'next/navigation';

import { UserButton } from '@/features/auth/components/user-button';

import { MobileSidebar } from './mobile-sidebar';

const pathnameMap = {
  tasks: {
    title: 'My Tasks',
    description: 'Track, filter, and manage all your assigned work.',
  },
  projects: {
    title: 'Project Overview',
    description: 'Manage project tasks, board progress, and timelines.',
  },
};

const defaultMap = {
  title: 'Workspace Overview',
  description: 'Monitor your projects, tasks, and team activity at a glance.',
};

export const Navbar = () => {
  const pathname = usePathname();
  const pathnameParts = pathname.split('/');
  const pathnameKey = pathnameParts[3] as keyof typeof pathnameMap;

  const { title, description } = pathnameMap[pathnameKey] || defaultMap;

  return (
    <header className="sticky top-0 z-20 border-b border-white/80 bg-white/15 shadow-sm shadow-slate-900/[0.02] backdrop-blur-[2px]">
      <nav className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-6 sm:px-8">
        <div className="hidden flex-col lg:flex">
          <h1 className="text-lg font-bold tracking-tight text-slate-900">{title}</h1>
          <p className="text-xs text-slate-600">{description}</p>
        </div>

        <MobileSidebar />

        <div className="flex items-center gap-x-3">
          <UserButton />
        </div>
      </nav>
    </header>
  );
};
