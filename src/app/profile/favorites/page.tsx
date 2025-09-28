import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { menuItems } from '@/lib/placeholder-data';
import { Heart } from 'lucide-react';

const favoriteItems = [menuItems[0], menuItems[2], menuItems[6]];

export default function FavoritesPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Your Favorites</CardTitle>
                <CardDescription>Quickly reorder the items you love.</CardDescription>
            </CardHeader>
            <CardContent>
                {favoriteItems.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {favoriteItems.map((item) => (
                            <Card key={item.id} className="flex flex-col overflow-hidden">
                                <div className="relative h-40 w-full">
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
                                    >
                                        <Heart className="h-5 w-5 text-primary fill-current" />
                                    </Button>
                                </div>
                                <CardHeader className="pb-2">
                                    <CardTitle className="font-headline text-lg">{item.name}</CardTitle>
                                </CardHeader>
                                <CardFooter className="mt-auto">
                                    <div className="flex justify-between items-center w-full">
                                        <p className="text-md font-bold text-primary">${item.price.toFixed(2)}</p>
                                        <Button>Reorder</Button>
                                    </div>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-medium">No Favorites Yet</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Click the heart icon on any item to save it here.
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
