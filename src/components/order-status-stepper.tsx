'use client';

import { cn } from '@/lib/utils';
import { Check, Package, ChefHat, Bike, House } from 'lucide-react';

const statuses = [
  { name: 'Received', icon: Package },
  { name: 'Preparing', icon: ChefHat },
  { name: 'Out for Delivery', icon: Bike },
  { name: 'Delivered', icon: House },
];

export function OrderStatusStepper({ currentStatus }: { currentStatus: string }) {
  const currentStatusIndex = statuses.findIndex(s => s.name === currentStatus);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center">
        {statuses.map((status, index) => {
          const isCompleted = index < currentStatusIndex;
          const isCurrent = index === currentStatusIndex;

          return (
            <div key={status.name} className="flex-1 flex flex-col items-center relative">
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-300',
                  (isCompleted || isCurrent) ? 'bg-primary border-primary text-primary-foreground' : 'bg-secondary border-border text-muted-foreground'
                )}
              >
                {isCompleted ? <Check className="h-6 w-6" /> : <status.icon className="h-6 w-6" />}
              </div>
              <p className={cn(
                'mt-2 text-xs text-center font-medium',
                (isCompleted || isCurrent) ? 'text-foreground' : 'text-muted-foreground'
              )}>
                {status.name}
              </p>
              {index < statuses.length - 1 && (
                <div className="absolute top-5 left-1/2 w-full h-0.5 -z-10">
                   <div className={cn(
                       "h-full w-full",
                       isCompleted ? "bg-primary" : "bg-border"
                   )}></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
