"use client";

import { use, useState } from "react";
import { notFound } from "next/navigation";
import products from "@/lib/mock-products.json";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { Heart } from "lucide-react";
import { toast } from "sonner";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  size?: string;
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); // Unwrap the params Promise
  const product = (products as Product[]).find((p) => p.id === id);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const { addItem } = useCartStore();

  if (!product) return notFound();

  const sizes = ["S", "M", "L", "XL", "XXL"];

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.warning("Please select a size");
      return;
    }
    addItem({ ...product, size: selectedSize }); // If you're handling size in the cart, include it
    toast.success(`${product.name} (${selectedSize}) added to cart`);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <Image
        src={product.image}
        alt={product.name}
        width={400}
        height={400}
        className="rounded-lg mx-auto"
      />

      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-gray-600">{product.description}</p>
        <p className="text-xl font-semibold">₹{product.price}</p>
      </div>

      {/* Size Selection */}
      <div className="flex justify-center gap-3 mt-4">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => setSelectedSize(size)}
            className={`px-4 py-2 border rounded-full text-sm font-medium ${
              selectedSize === size
                ? "bg-[#E75480] text-white border-[#E75480]"
                : "border-gray-300 text-gray-700 hover:border-[#E75480]"
            }`}
          >
            {size}
          </button>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mt-6">
        <Button onClick={handleAddToCart}>Add to Cart</Button>

        <button
          className="p-2 rounded border border-black hover:text-[#E75480] transition-colors"
          aria-label="Add to Wishlist"
        >
          <Heart className="w-5 h-5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}







