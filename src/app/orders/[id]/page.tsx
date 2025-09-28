import { AppHeader } from "@/components/app-header";
import { OrderStatusStepper } from "@/components/order-status-stepper";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";

export default function OrderStatusPage({ params }: { params: { id: string } }) {
    const order = {
        id: params.id,
        date: "2024-05-20",
        status: "Preparing",
        total: 35.47,
        items: [
            { id: 1, name: "Margherita Pizza", quantity: 1, price: 15.99, image: "https://picsum.photos/seed/pizza-1/100/100", imageHint: "margherita pizza" },
            { id: 2, name: "Classic Burger", quantity: 2, price: 9.99, image: "https://picsum.photos/seed/burger-1/100/100", imageHint: "cheeseburger" },
        ],
        deliveryAddress: "1234 Main St, Anytown, CA 12345"
    };

    return (
        <div className="flex flex-col min-h-screen">
            <AppHeader />
            <main className="container py-12 md:py-16">
                <Card>
                    <CardHeader>
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                            <div>
                                <CardTitle className="text-2xl font-headline">Order #{order.id}</CardTitle>
                                <CardDescription>Placed on {new Date(order.date).toLocaleDateString()}</CardDescription>
                            </div>
                            <div className="mt-4 md:mt-0">
                                <span className="text-muted-foreground mr-2">Status:</span>
                                <Badge variant={order.status === "Delivered" ? "default" : "secondary"}>{order.status}</Badge>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="mb-8">
                            <OrderStatusStepper currentStatus={order.status} />
                        </div>
                        <Separator className="my-6"/>
                        <h3 className="text-lg font-semibold mb-4">Items Ordered</h3>
                        <div className="space-y-4">
                            {order.items.map(item => (
                                <div key={item.id} className="flex justify-between items-center">
                                    <div className="flex items-center gap-4">
                                        <Image src={item.image} alt={item.name} width={60} height={60} className="rounded-md" data-ai-hint={item.imageHint}/>
                                        <div>
                                            <p className="font-semibold">{item.name}</p>
                                            <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                         <Separator className="my-6"/>
                         <div className="flex flex-col md:flex-row justify-between text-sm">
                            <div className="mb-4 md:mb-0">
                                <h4 className="font-semibold mb-2">Delivery Address</h4>
                                <p className="text-muted-foreground">{order.deliveryAddress}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2 text-md:right">Total</h4>
                                <p className="text-2xl font-bold font-headline">${order.total.toFixed(2)}</p>
                            </div>
                         </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
