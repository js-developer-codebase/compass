import { TrendingDown, TrendingUp } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface AnalyticsCardProps {
  title: string;
  value: number;
  variant: 'up' | 'down';
  increaseValue: number;
  icon?: LucideIcon;
  iconBgClass?: string;
  iconColorClass?: string;
}

export const AnalyticsCard = ({
  title,
  value,
  variant,
  increaseValue,
  icon: Icon,
  iconBgClass = 'bg-blue-500/15',
  iconColorClass = 'text-[#185FA5]',
}: AnalyticsCardProps) => {
  const isUp = variant === 'up';
  const TrendIcon = isUp ? TrendingUp : TrendingDown;

  return (
    <Card className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/15 p-5 shadow-[0_8px_32px_0_rgba(15,23,42,0.05),inset_0_1px_0_0_rgba(255,255,255,0.85)] ring-1 ring-slate-900/[0.04] backdrop-blur-[2px] transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white/30 hover:shadow-xl">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-700">
            {title}
          </p>
          <p className="text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        {Icon && (
          <div
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-white/80',
              iconBgClass,
            )}
          >
            <Icon className={cn('size-5', iconColorClass)} />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold',
            isUp
              ? 'bg-emerald-500/15 text-emerald-800 ring-1 ring-emerald-600/25'
              : 'bg-rose-500/15 text-rose-800 ring-1 ring-rose-600/25',
          )}
        >
          <TrendIcon className="size-3" />
          {increaseValue > 0 ? `+${increaseValue}` : increaseValue}
        </span>
        <span className="text-xs text-slate-600">vs last month</span>
      </div>
    </Card>
  );
};
