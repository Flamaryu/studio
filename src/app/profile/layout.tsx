'use client'

import { AppHeader } from "@/components/app-header";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { History, Heart, MapPin } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Determine active tab from path
  const activeTab = pathname.split('/').pop() || 'orders';

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="container py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tighter font-headline mb-8">
          My Account
        </h1>
        <Tabs defaultValue={activeTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="orders" asChild>
                <Link href="/profile/orders"><History className="mr-2 h-4 w-4"/>Orders</Link>
            </TabsTrigger>
            <TabsTrigger value="favorites" asChild>
                <Link href="/profile/favorites"><Heart className="mr-2 h-4 w-4"/>Favorites</Link>
            </TabsTrigger>
            <TabsTrigger value="addresses" asChild>
                <Link href="/profile/addresses"><MapPin className="mr-2 h-4 w-4"/>Addresses</Link>
            </TabsTrigger>
          </TabsList>
          <div className="mt-6">
            {children}
          </div>
        </Tabs>
      </main>
    </div>
  );
}
