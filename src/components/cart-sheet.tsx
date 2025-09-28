'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { menuItems } from '@/lib/placeholder-data';
import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { Badge } from './ui/badge';

// For demonstration, let's pretend the cart has some items
const initialCartItems = [
  { ...menuItems[0], quantity: 1, customizations: [{name: 'Size', value: 'Medium'}] },
  { ...menuItems[2], quantity: 2, customizations: [{name: 'Add-ons', value: 'Bacon, Cheese'}] },
];

export function CartSheet() {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cartItems.reduce((acc, item) => {
    // Note: This doesn't account for customization prices for simplicity
    return acc + item.price * item.quantity;
  }, 0);
  
  const fee = 2.50;
  const total = subtotal + fee;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          {cartItemCount > 0 && (
            <Badge variant="default" className="absolute -right-2 -top-2 h-6 w-6 rounded-full p-0 flex items-center justify-center">
              {cartItemCount}
            </Badge>
          )}
          <ShoppingCart className="h-5 w-5" />
          <span className="sr-only">Open shopping cart</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Your Cart ({cartItemCount})</SheetTitle>
          <SheetDescription>
            Review your items and proceed to checkout.
          </SheetDescription>
        </SheetHeader>
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow pr-4 -mr-6">
              <div className="flex flex-col gap-4 py-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-start gap-4">
                    <Image
                      src={item.image.imageUrl}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="rounded-md"
                      data-ai-hint={item.image.imageHint}
                    />
                    <div className="flex-grow">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                       {item.customizations?.map((cust, index) => (
                         <p key={index} className="text-xs text-muted-foreground">{cust.value}</p>
                       ))}
                      <div className="flex items-center gap-2 mt-2">
                        <Button variant="outline" size="icon" className="h-7 w-7"><Minus className="h-4 w-4" /></Button>
                        <span className="w-6 text-center">{item.quantity}</span>
                        <Button variant="outline" size="icon" className="h-7 w-7"><Plus className="h-4 w-4" /></Button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                      <Button variant="ghost" size="icon" className="text-muted-foreground h-7 w-7 mt-2"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <SheetFooter className="mt-auto">
              <div className="w-full space-y-4">
                <Separator />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>${fee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                <Button asChild size="lg" className="w-full">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              </div>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">Your cart is empty</h3>
            <p className="mt-2 text-sm text-muted-foreground">Add some delicious food to get started!</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
