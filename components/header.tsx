"use client";

import Link from "next/link";
import { ShoppingCart, Heart, User } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { useWishlistStore } from "@/lib/wishlist-store";
import { Button } from "@/components/ui/button";

export default function Header() {
  const cart = useCartStore((state) => state.items);
  const wishlist = useWishlistStore((state) => state.wishlist);

  return (
    <header className="w-full bg-white shadow-md py-4 px-6 flex items-center justify-between">
      {/* Left: Website Logo or Name */}
      <Link href="/">
        <span className="text-3xl font-serif font-bold tracking-tight text-pink-500 hover:text-pink-500 transition-colors">
          MiniCart
        </span>
      </Link>

      {/* Right: Icons */}
      <div className="flex items-center gap-4">
        {/* Login */}
        <Link href="/login">
          <Button variant="ghost" size="icon">
            <User className="w-5 h-5 text-gray-800" />
          </Button>
        </Link>

        {/* Wishlist */}
        <Link href="/wishlist" className="relative">
          <Button variant="ghost" size="icon">
            <Heart className="w-5 h-5 text-gray-800" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            )}
          </Button>
        </Link>

        {/* Cart */}
        <Link href="/cart" className="relative">
          <Button variant="ghost" size="icon">
            <ShoppingCart className="w-5 h-5 text-gray-800" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Button>
        </Link>
      </div>
    </header>
  );
}







