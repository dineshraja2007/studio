"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/cart-context";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart();
  const router = useRouter();

  const handleCheckout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you'd process payment here
    clearCart();
    router.push("/order-confirmation");
  };

  return (
    <div className="container mx-auto py-12">
      <h1 className="text-4xl font-headline font-bold text-center mb-12">Checkout</h1>
      {items.length === 0 ? (
        <p className="text-center text-muted-foreground">Your cart is empty.</p>
      ) : (
        <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-headline mb-6">Contact Information</h2>
              <div className="space-y-4">
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="email">Email Address</Label>
                  <Input type="email" id="email" placeholder="you@example.com" required />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-headline mb-6">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="first-name">First Name</Label>
                  <Input type="text" id="first-name" required />
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input type="text" id="last-name" required />
                </div>
                <div className="grid w-full items-center gap-1.5 sm:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input type="text" id="address" required />
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="city">City</Label>
                  <Input type="text" id="city" required />
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="country">Country</Label>
                  <Input type="text" id="country" required />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 rounded-lg shadow-sm border">
            <h2 className="text-2xl font-headline mb-6">Order Summary</h2>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="rounded-md object-cover"
                    />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <Separator className="my-6" />
            <div className="space-y-2">
              <div className="flex justify-between">
                <p>Subtotal</p>
                <p>${cartTotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between">
                <p>Shipping</p>
                <p>Free</p>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between font-bold text-lg">
                <p>Total</p>
                <p>${cartTotal.toFixed(2)}</p>
              </div>
            </div>
            <Button type="submit" size="lg" className="w-full mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
              Place Order
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
