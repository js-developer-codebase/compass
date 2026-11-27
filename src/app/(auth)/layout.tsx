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
    <main className="relative h-dvh w-full overflow-hidden bg-slate-50 selection:bg-blue-600 selection:text-white">
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f080_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f080_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      </div>

      <div className="relative mx-auto flex h-full max-w-screen-2xl flex-col px-4 sm:px-8">
        <nav className="flex h-16 shrink-0 items-center justify-between">
          <Logo />

          <div className="flex items-center gap-x-3">
            <span className="hidden text-sm text-slate-500 sm:inline">
              {isSignIn ? 'New to Compass?' : 'Already have an account?'}
            </span>
            <Button
              variant="secondary"
              size="sm"
              className="group h-9 rounded-full border-slate-200/90 bg-white/90 px-4 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur transition-all hover:border-slate-300 hover:bg-white"
              asChild
            >
              <Link href={isSignIn ? '/sign-up' : '/sign-in'}>
                {isSignIn ? 'Create account' : 'Sign in'}
                <ArrowRight className="ml-1 size-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700" />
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
