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
  iconBgClass = 'bg-blue-500/10',
  iconColorClass = 'text-[#185FA5]',
}: AnalyticsCardProps) => {
  const isUp = variant === 'up';
  const TrendIcon = isUp ? TrendingUp : TrendingDown;

  return (
    <Card className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/55 p-5 shadow-lg shadow-slate-900/[0.04] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white/75 hover:shadow-xl hover:shadow-slate-900/[0.06]">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>
          <p className="text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        {Icon && (
          <div
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-white/80 backdrop-blur-md',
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
            'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold backdrop-blur-sm',
            isUp
              ? 'bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-600/20'
              : 'bg-rose-500/10 text-rose-700 ring-1 ring-rose-600/20',
          )}
        >
          <TrendIcon className="size-3" />
          {increaseValue > 0 ? `+${increaseValue}` : increaseValue}
        </span>
        <span className="text-xs text-slate-500">vs last month</span>
      </div>
    </Card>
  );
};
