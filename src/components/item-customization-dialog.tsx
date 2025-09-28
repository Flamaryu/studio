'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { MenuItem } from '@/lib/placeholder-data';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { Separator } from './ui/separator';
import { ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ItemCustomizationDialogProps {
  item: MenuItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ItemCustomizationDialog({ item, open, onOpenChange }: ItemCustomizationDialogProps) {
  const { toast } = useToast();

  if (!item) return null;

  const handleAddToCart = () => {
    onOpenChange(false);
    toast({
      title: 'Added to cart!',
      description: `${item.name} is now in your shopping cart.`,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0">
        <div className="relative h-48 w-full">
          <Image
            src={item.image.imageUrl}
            alt={item.name}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
            data-ai-hint={item.image.imageHint}
          />
        </div>
        <DialogHeader className="px-6 pt-6">
          <DialogTitle className="text-2xl font-headline">{item.name}</DialogTitle>
          <DialogDescription>{item.description}</DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[calc(100vh-25rem)]">
          <div className="px-6 flex flex-col gap-4">
            {item.customizations?.map((customization, index) => (
              <div key={customization.id}>
                {index > 0 && <Separator className="my-4" />}
                <h3 className="font-semibold mb-2">{customization.name}</h3>
                {customization.type === 'radio' && (
                  <RadioGroup defaultValue={customization.options[0]?.id}>
                    {customization.options.map((option) => (
                      <div key={option.id} className="flex items-center justify-between">
                        <Label htmlFor={`${customization.id}-${option.id}`} className="font-normal">{option.name}</Label>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            {option.price > 0 ? `+$${option.price.toFixed(2)}` : 'Free'}
                          </span>
                          <RadioGroupItem value={option.id} id={`${customization.id}-${option.id}`} />
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                )}
                {customization.type === 'checkbox' && (
                  <div className="flex flex-col gap-2">
                    {customization.options.map((option) => (
                      <div key={option.id} className="flex items-center justify-between">
                        <Label htmlFor={`${customization.id}-${option.id}`} className="font-normal flex items-center gap-2">
                           <Checkbox id={`${customization.id}-${option.id}`} />
                           {option.name}
                        </Label>
                         <span className="text-sm text-muted-foreground">
                            {option.price > 0 ? `+$${option.price.toFixed(2)}` : 'Free'}
                          </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
        <DialogFooter className="p-6 bg-secondary/50 rounded-b-lg">
          <div className="w-full flex justify-between items-center">
             <p className="text-2xl font-bold font-headline">${item.price.toFixed(2)}</p>
             <Button size="lg" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
             </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
