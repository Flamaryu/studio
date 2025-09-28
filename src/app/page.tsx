'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { categories, menuItems, type MenuItem } from '@/lib/placeholder-data';
import { ItemCustomizationDialog } from '@/components/item-customization-dialog';
import { cn } from '@/lib/utils';

export default function HomePage() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCardClick = (item: MenuItem) => {
    setSelectedItem(item);
    setIsDialogOpen(true);
  };
  
  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1">
        <section className="container py-12 md:py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter font-headline">
            Craving something delicious?
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Get your favorite meals delivered to your door, faster than ever.
          </p>
        </section>

        <section className="container pb-12 md:pb-24">
          <Tabs defaultValue={categories[0].id} className="w-full">
            <div className="flex justify-center">
              <TabsList className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8">
                {categories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id}>
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            {categories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {menuItems
                    .filter((item) => item.categoryId === category.id)
                    .map((item) => (
                      <Card 
                        key={item.id} 
                        className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                        onClick={() => handleCardClick(item)}
                      >
                        <div className="relative h-48 w-full">
                          <Image
                            src={item.image.imageUrl}
                            alt={item.name}
                            layout="fill"
                            objectFit="cover"
                            data-ai-hint={item.image.imageHint}
                          />
                           <Button
                            variant="secondary"
                            size="icon"
                            className="absolute top-3 right-3 rounded-full bg-background/70 hover:bg-background"
                            onClick={(e) => { e.stopPropagation(); /* Handle favorite toggle */ }}
                          >
                            <Heart className="h-5 w-5 text-primary/80" />
                          </Button>
                        </div>
                        <CardHeader>
                          <CardTitle className="font-headline">{item.name}</CardTitle>
                          <CardDescription className="line-clamp-2">{item.description}</CardDescription>
                        </CardHeader>
                        <CardFooter className="mt-auto">
                           <div className="flex justify-between items-center w-full">
                             <p className="text-lg font-bold text-primary">${item.price.toFixed(2)}</p>
                             <Button variant="outline" disabled>Customize</Button>
                           </div>
                        </CardFooter>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>
      </main>
      <ItemCustomizationDialog 
        item={selectedItem}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </div>
  );
}
