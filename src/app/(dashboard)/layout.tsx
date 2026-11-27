import type { PropsWithChildren } from 'react';

import { ModalProvider } from '@/components/modal-provider';
import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';

const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="relative min-h-screen bg-slate-50 selection:bg-blue-600 selection:text-white">
      {/* Ambient background matching the login screen */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -left-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-blue-500/15 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-[30rem] w-[30rem] rounded-full bg-orange-500/15 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e166_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e166_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_20%,#000_70%,transparent_110%)]" />
      </div>

      <ModalProvider />

      <div className="relative z-10 flex size-full">
        <div className="fixed left-0 top-0 z-30 hidden h-full overflow-y-auto border-r border-white/70 bg-white/55 shadow-[4px_0_24px_-12px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:block lg:w-[268px]">
          <Sidebar />
        </div>

        <div className="w-full lg:pl-[268px]">
          <Navbar />

          <div className="mx-auto h-full max-w-screen-2xl">
            <main className="flex h-full flex-col px-6 py-6 sm:px-8">{children}</main>
          </div>
        </div>
      </div>
    </div>
  );
};
export default DashboardLayout;
