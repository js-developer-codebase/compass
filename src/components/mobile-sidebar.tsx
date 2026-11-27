'use client';

import * as VisuallyHidden from '@radix-ui/react-visually-hidden';
import { MenuIcon } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

import { Sidebar } from './sidebar';

export const MobileSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen} modal={false}>
      <SheetTrigger asChild>
        <Button
          title="Open Menu"
          size="icon"
          variant="secondary"
          className="size-10 rounded-xl border-white/80 bg-white/65 shadow-sm backdrop-blur-md hover:bg-white/85 lg:hidden"
        >
          <MenuIcon className="size-5 text-slate-600" />
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="border-r border-white/80 bg-white/80 p-0 backdrop-blur-2xl">
        <SheetHeader>
          <VisuallyHidden.Root>
            <SheetTitle>Sidebar Menu</SheetTitle>
          </VisuallyHidden.Root>
          <VisuallyHidden.Root>
            <SheetDescription>Navigate throughout website using Sidebar Menu</SheetDescription>
          </VisuallyHidden.Root>
        </SheetHeader>

        <Sidebar />
      </SheetContent>
    </Sheet>
  );
};
