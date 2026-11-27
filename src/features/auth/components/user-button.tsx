'use client';

import { ChevronDown, Loader2, LogOut } from 'lucide-react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useCurrent } from '@/features/auth/api/use-current';
import { useLogout } from '@/features/auth/api/use-logout';

export const UserButton = () => {
  const { data: user, isLoading } = useCurrent();
  const { mutate: logout, isPending } = useLogout();

  if (isLoading) {
    return (
      <div className="flex size-9 items-center justify-center rounded-full border border-white/80 bg-white/60 backdrop-blur-md">
        <Loader2 className="size-4 animate-spin text-slate-400" />
      </div>
    );
  }

  if (!user) return null;

  const { name, email } = user;

  const avatarFallback = name ? name.charAt(0).toUpperCase() : (email.charAt(0).toUpperCase() ?? '?');

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        disabled={isPending}
        className="group flex items-center gap-x-2.5 rounded-full border border-white/80 bg-white/65 p-1 pr-3 shadow-sm backdrop-blur-md outline-none transition-all hover:border-white hover:bg-white/85 focus-visible:ring-2 focus-visible:ring-blue-600/20"
      >
        <Avatar className="size-8 border border-blue-600/10">
          <AvatarFallback className="flex items-center justify-center bg-gradient-to-br from-[#185FA5] to-blue-600 text-xs font-semibold text-white">
            {avatarFallback}
          </AvatarFallback>
        </Avatar>
        <span className="hidden max-w-[130px] truncate text-xs font-semibold text-slate-700 sm:inline">
          {name || email}
        </span>
        <ChevronDown className="size-3.5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        side="bottom"
        className="w-64 rounded-2xl border-white/80 bg-white/85 p-2 shadow-xl shadow-slate-900/10 backdrop-blur-xl"
        sideOffset={8}
      >
        <div className="flex items-center gap-3 rounded-xl bg-white/60 p-3 ring-1 ring-slate-200/50">
          <Avatar className="size-10 border border-blue-600/10 shadow-sm">
            <AvatarFallback className="flex items-center justify-center bg-gradient-to-br from-[#185FA5] to-blue-600 text-sm font-semibold text-white">
              {avatarFallback}
            </AvatarFallback>
          </Avatar>

          <div className="flex flex-col overflow-hidden">
            <p className="truncate text-sm font-semibold text-slate-900">{name}</p>
            <p className="truncate text-xs text-slate-500">{email}</p>
          </div>
        </div>

        <div className="my-1.5 h-px bg-slate-200/60" />

        <DropdownMenuItem
          disabled={isPending}
          onClick={() => logout()}
          className="flex h-9 cursor-pointer items-center gap-2 rounded-xl px-3 text-xs font-semibold text-rose-600 transition-colors focus:bg-rose-500/10 focus:text-rose-700"
        >
          <LogOut className="size-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
