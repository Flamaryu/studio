import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { CreditCard, MapPin, Truck } from 'lucide-react';

export default function CheckoutPage() {
  const subtotal = 32.97;
  const fee = 2.50;
  const total = subtotal + fee;

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="container py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tighter font-headline mb-8">Checkout</h1>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><MapPin className="text-primary"/> Delivery Address</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="first-name">First Name</Label>
                        <Input id="first-name" placeholder="John" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="last-name">Last Name</Label>
                        <Input id="last-name" placeholder="Doe" />
                    </div>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" placeholder="1234 Main St" />
                </div>
                 <div className="grid grid-cols-3 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" placeholder="Anytown" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="state">State</Label>
                        <Input id="state" placeholder="CA" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="zip">Zip Code</Label>
                        <Input id="zip" placeholder="12345" />
                    </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><CreditCard className="text-primary"/> Payment Information</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="card-number">Card Number</Label>
                    <Input id="card-number" placeholder="**** **** **** 1234" />
                </div>
                 <div className="grid grid-cols-3 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="exp-date">Expiration</Label>
                        <Input id="exp-date" placeholder="MM/YY" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="cvc">CVC</Label>
                        <Input id="cvc" placeholder="123" />
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="zip-billing">Billing Zip</Label>
                        <Input id="zip-billing" placeholder="12345" />
                    </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-1">
             <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Truck className="text-primary"/> Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>${fee.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                <Button size="lg" className="w-full">
                    Place Order
                </Button>
              </CardContent>
             </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
