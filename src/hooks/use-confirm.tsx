import { AlertTriangle } from 'lucide-react';
import { useState } from 'react';

import { ResponsiveModal } from '@/components/responsive-modal';
import { Button, type ButtonProps } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export const useConfirm = (
  title: string,
  message: string,
  variant: ButtonProps['variant'] = 'primary',
): [() => JSX.Element, () => Promise<unknown>] => {
  const [promise, setPromise] = useState<{ resolve: (value: boolean) => void } | null>(null);

  const confirm = () => {
    return new Promise((resolve) => {
      setPromise({ resolve });
    });
  };

  const handleClose = () => {
    setPromise(null);
  };

  const handleConfirm = () => {
    promise?.resolve(true);
    handleClose();
  };

  const handleCancel = () => {
    promise?.resolve(false);
    handleClose();
  };

  const isDestructive = variant === 'destructive';

  const ConfirmationDialog = () => (
    <ResponsiveModal title={title} description={message} open={promise !== null} onOpenChange={handleClose}>
      <Card className="size-full overflow-hidden border-none bg-transparent shadow-none backdrop-blur-none">
        <div
          className={cn(
            'h-1.5 w-full bg-gradient-to-r',
            isDestructive ? 'from-[#D85A30] via-amber-500 to-rose-500' : 'from-[#185FA5] via-blue-500 to-[#D85A30]',
          )}
        />

        <CardContent className="p-7">
          <div className="flex items-start gap-4">
            <div
              className={cn(
                'flex size-11 shrink-0 items-center justify-center rounded-2xl ring-1 ring-white/80',
                isDestructive ? 'bg-orange-500/15 text-[#D85A30]' : 'bg-blue-500/15 text-[#185FA5]',
              )}
            >
              <AlertTriangle className="size-5" />
            </div>

            <CardHeader className="space-y-1.5 p-0 pr-6">
              <CardTitle className="text-lg font-bold tracking-tight text-slate-900">{title}</CardTitle>
              <CardDescription className="text-sm leading-relaxed text-slate-600">{message}</CardDescription>
            </CardHeader>
          </div>

          <div className="mt-6 flex w-full flex-col-reverse items-center justify-end gap-2.5 border-t border-slate-200/60 pt-5 sm:flex-row">
            <Button
              onClick={handleCancel}
              variant="secondary"
              className="h-10 w-full rounded-xl border-white/80 bg-white/60 px-5 text-xs font-semibold text-slate-700 shadow-sm hover:border-white hover:bg-white/90 sm:w-auto"
            >
              Cancel
            </Button>

            <Button
              onClick={handleConfirm}
              variant={variant}
              className={cn(
                'h-10 w-full rounded-xl border-none px-5 text-xs font-semibold text-white shadow-md sm:w-auto',
                isDestructive
                  ? 'bg-gradient-to-r from-[#D85A30] to-amber-600 shadow-orange-600/20 hover:from-orange-700 hover:to-amber-700'
                  : 'bg-gradient-to-r from-[#185FA5] to-blue-600 shadow-blue-600/20 hover:from-blue-700 hover:to-blue-600',
              )}
            >
              Confirm
            </Button>
          </div>
        </CardContent>
      </Card>
    </ResponsiveModal>
  );

  return [ConfirmationDialog, confirm];
};
