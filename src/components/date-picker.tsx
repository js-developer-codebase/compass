'use client';

import { PopoverClose } from '@radix-ui/react-popover';
import { format } from 'date-fns';
import { CalendarIcon, OctagonMinus } from 'lucide-react';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface DatePickerProps {
  value: Date | undefined;
  onChange: (date: Date | null) => void;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
  showReset?: boolean;
}

export const DatePicker = ({
  value,
  onChange,
  disabled = false,
  className,
  placeholder = 'Select date',
  showReset = false,
}: DatePickerProps) => {
  return (
    <Popover>
      <PopoverTrigger disabled={disabled} asChild>
        <Button
          type="button"
          variant="outline"
          size="lg"
          className={cn(
            'h-10 w-full justify-start rounded-xl border-white/80 bg-white/55 px-3.5 text-left text-sm font-normal text-slate-900 shadow-sm backdrop-blur-sm transition-all hover:border-white hover:bg-white/80',
            !value && 'text-slate-400',
            className,
          )}
        >
          <CalendarIcon className="mr-2 size-4 text-slate-500" />
          {value ? format(value, 'PPP') : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-auto rounded-2xl border-white/80 bg-white/90 p-1 shadow-xl backdrop-blur-xl">
        <Calendar mode="single" selected={value} onSelect={(date) => onChange(date as Date)} initialFocus />

        {showReset && value && (
          <div className="p-2 pt-0">
            <PopoverClose asChild>
              <Button
                onClick={() => onChange(null)}
                variant="secondary"
                size="sm"
                className="w-full rounded-xl border-slate-200/80 bg-slate-100/80 text-xs font-semibold text-slate-700 hover:bg-slate-200/70"
              >
                <OctagonMinus className="mr-1.5 size-3.5" />
                Reset Filter
              </Button>
            </PopoverClose>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};
