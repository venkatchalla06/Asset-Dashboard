import React from 'react';
import { cn } from '../../lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  trend,        // 'up' | 'down' | 'neutral'
  trendValue,
  color = 'brand',
  className,
}) {
  const colorMap = {
    brand:   { icon: 'bg-brand-50 text-brand-600',   value: 'text-brand-700' },
    success: { icon: 'bg-success-50 text-success-600', value: 'text-success-700' },
    warning: { icon: 'bg-warning-50 text-warning-600', value: 'text-warning-700' },
    danger:  { icon: 'bg-danger-50 text-danger-600',   value: 'text-danger-700' },
    neutral: { icon: 'bg-neutral-100 text-neutral-600', value: 'text-neutral-700' },
  };

  const colors = colorMap[color] || colorMap.brand;

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-success-600' : trend === 'down' ? 'text-danger-600' : 'text-neutral-500';

  return (
    <div className={cn(
      'bg-white rounded-xl border border-neutral-200 shadow-card p-5 flex items-start gap-4',
      className
    )}>
      {Icon && (
        <div className={cn('p-2.5 rounded-lg flex-shrink-0', colors.icon)}>
          <Icon size={20} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 truncate">{label}</p>
        <p className={cn('text-2xl font-bold mt-0.5 tabular-nums', colors.value)}>{value}</p>
        {(subtext || trendValue) && (
          <div className="flex items-center gap-2 mt-1">
            {trendValue && (
              <span className={cn('flex items-center gap-0.5 text-xs font-medium', trendColor)}>
                <TrendIcon size={12} />
                {trendValue}
              </span>
            )}
            {subtext && <span className="text-xs text-neutral-400">{subtext}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
