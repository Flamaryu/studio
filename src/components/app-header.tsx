'use client';

import Link from 'next/link';
import { ShoppingCart, User, LogOut, LayoutDashboard, History, Heart, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CartSheet } from './cart-sheet';
import { Logo } from './logo';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <div className="flex flex-1 items-center justify-end space-x-2">
          <CartSheet />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <User className="h-5 w-5" />
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile/orders"><History className="mr-2 h-4 w-4" /><span>Order History</span></Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/profile/favorites"><Heart className="mr-2 h-4 w-4" /><span>Favorites</span></Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/profile/addresses"><MapPin className="mr-2 h-4 w-4" /><span>Addresses</span></Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/admin"><LayoutDashboard className="mr-2 h-4 w-4" /><span>Admin Dashboard</span></Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/login"><LogOut className="mr-2 h-4 w-4" /><span>Log In</span></Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
