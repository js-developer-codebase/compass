import type { PropsWithChildren } from 'react';

import { ModalProvider } from '@/components/modal-provider';
import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';

const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="relative min-h-screen bg-slate-100/90 selection:bg-blue-600 selection:text-white">
      {/* Ambient background with rich color glows and crisp grid visible through glass cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -left-20 -top-20 h-[30rem] w-[30rem] rounded-full bg-[#185FA5]/25 blur-3xl" />
        <div className="absolute left-1/3 top-16 h-[26rem] w-[26rem] rounded-full bg-sky-400/25 blur-3xl" />
        <div className="absolute right-1/4 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[#D85A30]/20 blur-3xl" />
        <div className="absolute bottom-10 left-1/4 h-[26rem] w-[26rem] rounded-full bg-indigo-400/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-[30rem] w-[30rem] rounded-full bg-orange-500/25 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#64748b29_1px,transparent_1px),linear-gradient(to_bottom,#64748b29_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]" />
      </div>

      <ModalProvider />

      <div className="relative z-10 flex size-full">
        <div className="fixed left-0 top-0 z-30 hidden h-full overflow-y-auto border-r border-white/80 bg-white/15 shadow-[4px_0_24px_-12px_rgba(15,23,42,0.06)] backdrop-blur-[2px] lg:block lg:w-[268px]">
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
