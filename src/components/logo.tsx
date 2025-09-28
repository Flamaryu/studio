import { Utensils } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-lg font-bold text-primary", className)}>
      <div className="p-1.5 bg-primary text-primary-foreground rounded-lg">
        <Utensils className="h-5 w-5" />
      </div>
      <span className="font-headline">QuickBite</span>
    </div>
  );
}
