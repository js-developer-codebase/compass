'use client';

import { Settings, UsersIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GoCheckCircle, GoCheckCircleFill, GoHome, GoHomeFill } from 'react-icons/go';

import { useWorkspaceId } from '@/features/workspaces/hooks/use-workspace-id';
import { cn } from '@/lib/utils';

const routes = [
  {
    label: 'Home',
    href: '',
    icon: GoHome,
    activeIcon: GoHomeFill,
  },
  {
    label: 'My Tasks',
    href: '/tasks',
    icon: GoCheckCircle,
    activeIcon: GoCheckCircleFill,
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: Settings,
    activeIcon: Settings,
  },
  {
    label: 'Members',
    href: '/members',
    icon: UsersIcon,
    activeIcon: UsersIcon,
  },
];

export const Navigation = () => {
  const pathname = usePathname();
  const workspaceId = useWorkspaceId();

  return (
    <ul className="flex flex-col gap-y-1">
      {routes.map((route) => {
        const fullHref = `/workspaces/${workspaceId}${route.href}`;
        const isActive = pathname === fullHref;
        const Icon = isActive ? route.activeIcon : route.icon;

        return (
          <li key={fullHref}>
            <Link
              href={fullHref}
              className={cn(
                'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-all hover:bg-white/60 hover:text-slate-900',
                isActive &&
                  'bg-white/85 font-semibold text-[#185FA5] shadow-sm ring-1 ring-[#185FA5]/20 backdrop-blur-md hover:bg-white/90 hover:text-[#185FA5]',
              )}
            >
              <Icon
                className={cn(
                  'size-[18px] shrink-0 text-slate-400 transition-colors group-hover:text-slate-600',
                  isActive && 'text-[#185FA5] group-hover:text-[#185FA5]',
                )}
              />
              <span>{route.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};
