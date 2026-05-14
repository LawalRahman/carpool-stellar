'use client';

import { Shield, ShieldCheck, ShieldAlert, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReputationBadgeProps {
  score: number;
  className?: string;
}

export function ReputationBadge({ score, className }: ReputationBadgeProps) {
  let Icon = Shield;
  let colorClass = "text-muted-foreground bg-secondary";
  let label = "Novice";

  if (score >= 90) {
    Icon = Award;
    colorClass = "text-yellow-600 bg-yellow-50 border-yellow-200";
    label = "Elite Driver";
  } else if (score >= 70) {
    Icon = ShieldCheck;
    colorClass = "text-green-600 bg-green-50 border-green-200";
    label = "Trusted";
  } else if (score < 40) {
    Icon = ShieldAlert;
    colorClass = "text-red-600 bg-red-50 border-red-200";
    label = "At Risk";
  }

  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider",
      colorClass,
      className
    )}>
      <Icon className="w-3 h-3" />
      {label} ({score})
    </div>
  );
}
