'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  MapPin, 
  Users, 
  CreditCard, 
  Settings, 
  ShieldCheck,
  Share2,
  CalendarDays
} from 'lucide-react';

interface SidebarProps {
  className?: string;
}

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: MapPin, label: 'Routes', href: '/dashboard/routes' },
  { icon: Users, label: 'Students', href: '/dashboard/students' },
  { icon: CalendarDays, label: 'Trips', href: '/dashboard/trips' },
  { icon: CreditCard, label: 'Earnings', href: '/dashboard/earnings' },
  { icon: Share2, label: 'Referrals', href: '/dashboard/referrals' },
  { icon: ShieldCheck, label: 'Reputation', href: '/dashboard/reputation' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

export default function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className={cn("bg-card", className)}>
      <div className="flex flex-col gap-2 p-4 w-full">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              pathname === item.href 
                ? "bg-primary text-primary-foreground" 
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </Link>
        ))}
      </div>
      
      <div className="mt-auto p-4 border-t">
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-4">
          <h4 className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">DropLink Pro</h4>
          <p className="text-[10px] text-muted-foreground leading-tight mb-3">
            Upgrade for advanced route optimization and priority support.
          </p>
          <button className="w-full bg-primary text-primary-foreground text-[10px] py-1.5 rounded-lg font-medium hover:opacity-90 transition-opacity">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
}
