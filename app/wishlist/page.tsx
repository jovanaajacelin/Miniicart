"use client"

import { useWishlistStore } from "@/lib/wishlist-store"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlistStore()

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">💖 Your Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <div className="grid gap-4">
          {wishlist.map((product) => (
            <div key={product.id} className="border p-4 rounded-lg flex gap-4 items-center">
              <Image
                src={product.image}
                alt={product.name}
                width={80}
                height={80}
                className="rounded-md object-cover"
              />
              <div className="flex-1">
                <h2 className="text-lg font-semibold">{product.name}</h2>
                <p className="text-sm text-gray-600">${product.price}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => removeFromWishlist(product.id)}>
                  Remove
                </Button>
                <Link href={`/product/${product.id}`}>
                  <Button>View Product</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
