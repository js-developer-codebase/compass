'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { PropsWithChildren } from 'react';

import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';

const AuthLayout = ({ children }: PropsWithChildren) => {
  const pathname = usePathname();
  const isSignIn = pathname === '/sign-in';

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-slate-100/80 selection:bg-blue-600 selection:text-white">
      {/* Ambient background with visible color orbs behind the center card and full grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#185FA5]/20 blur-3xl" />
        <div className="absolute left-1/3 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 h-80 w-80 translate-x-1/2 rounded-full bg-[#D85A30]/15 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b833_1px,transparent_1px),linear-gradient(to_bottom,#94a3b833_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]" />
      </div>

      <div className="relative mx-auto flex h-full max-w-screen-2xl flex-col px-4 sm:px-8">
        <nav className="flex h-16 shrink-0 items-center justify-between">
          <Logo />

          <div className="flex items-center gap-x-3">
            <span className="hidden text-sm text-slate-600 sm:inline">
              {isSignIn ? 'New to Compass?' : 'Already have an account?'}
            </span>
            <Button
              variant="secondary"
              size="sm"
              className="group h-9 rounded-full border-white/80 bg-white/40 px-4 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-all hover:border-white hover:bg-white/70"
              asChild
            >
              <Link href={isSignIn ? '/sign-up' : '/sign-in'}>
                {isSignIn ? 'Create account' : 'Sign in'}
                <ArrowRight className="ml-1 size-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-800" />
              </Link>
            </Button>
          </div>
        </nav>

        <div className="flex flex-1 items-center justify-center pb-4">
          {children}
        </div>
      </div>
    </main>
  );
};

export default AuthLayout;
