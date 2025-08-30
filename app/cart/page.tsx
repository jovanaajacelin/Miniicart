"use client";

import { useCartStore } from "@/lib/cart-store";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const { items, removeItem, addItem } = useCartStore();

  const increment = (id: string) => {
    const item = items.find((item) => item.id === id);
    if (item) {
      addItem(item); // Zustand logic handles quantity++
    }
  };

  const decrement = (id: string) => {
    const item = items.find((item) => item.id === id);
    if (item && item.quantity > 1) {
      const updated = items.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      );
      useCartStore.setState({ items: updated });
    } else {
      removeItem(id);
    }
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">🛒 Your Cart</h1>

      {items.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="space-y-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 p-4 border rounded-xl shadow-sm"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={80}
                height={80}
                className="rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
                <p className="mt-1 font-bold">₹{item.price}</p>

                <div className="flex items-center gap-3 mt-2">
                  <Button size="sm" onClick={() => decrement(item.id)}>-</Button>
                  <span className="font-semibold">{item.quantity}</span>
                  <Button size="sm" onClick={() => increment(item.id)}>+</Button>
                </div>
              </div>
              <Button
                size="icon"
                variant="destructive"
                onClick={() => removeItem(item.id)}
              >
                <Trash2 size={18} />
              </Button>
            </div>
          ))}

          {/* Total Summary */}
          <div className="text-right border-t pt-4">
            <p className="text-md">Subtotal: ₹{subtotal.toFixed(2)}</p>
            <p className="text-md">Tax (5%): ₹{tax.toFixed(2)}</p>
            <p className="text-lg font-bold">Total: ₹{total.toFixed(2)}</p>

            {/* ✅ Proceed to Checkout Button */}
            <Link href="/checkout">
              <Button className="w-full mt-6">Proceed to Checkout</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}









