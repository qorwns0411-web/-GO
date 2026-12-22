import { AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import { StockStatus } from '../types/market';

interface StockBadgeProps {
  status: StockStatus;
  label?: string;
  size?: 'sm' | 'md';
}

export function StockBadge({ status, label, size = 'sm' }: StockBadgeProps) {
  const defaultLabel =
    status === 'in_stock' ? '재고 있음' : status === 'low_stock' ? '품절 임박' : '품절';

  const styleMap: Record<StockStatus, string> = {
    in_stock: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    low_stock: 'bg-amber-50 text-amber-800 border-amber-200/90',
    sold_out: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  const Icon =
    status === 'in_stock' ? CheckCircle2 : status === 'low_stock' ? AlertCircle : XCircle;

  const sizeClass =
    size === 'sm' ? 'px-2 py-0.5 text-[11px] gap-1' : 'px-2.5 py-1 text-xs gap-1.5';

  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md border font-semibold ${sizeClass} ${styleMap[status]}`}
    >
      <Icon className={size === 'sm' ? 'h-3 w-3 shrink-0' : 'h-3.5 w-3.5 shrink-0'} />
      <span>{label ?? defaultLabel}</span>
    </span>
  );
}
