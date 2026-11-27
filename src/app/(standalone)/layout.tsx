import type { PropsWithChildren } from 'react';

import { Logo } from '@/components/logo';
import { UserButton } from '@/features/auth/components/user-button';

const StandaloneLayout = ({ children }: PropsWithChildren) => {
  return (
    <main className="relative min-h-screen bg-slate-100/80 selection:bg-blue-600 selection:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#185FA5]/20 blur-3xl" />
        <div className="absolute left-1/3 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 h-80 w-80 translate-x-1/2 rounded-full bg-[#D85A30]/15 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b833_1px,transparent_1px),linear-gradient(to_bottom,#94a3b833_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]" />
      </div>

      <div className="relative z-10 mx-auto max-w-screen-2xl px-4 sm:px-8">
        <nav className="flex h-16 items-center justify-between">
          <Logo />

          <div className="flex items-center gap-x-2.5">
            <UserButton />
          </div>
        </nav>

        <div className="flex flex-col items-center justify-center py-6">{children}</div>
      </div>
    </main>
  );
};
export default StandaloneLayout;
