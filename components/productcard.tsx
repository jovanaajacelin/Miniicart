import { Product } from "@/types";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Heart, HeartOff } from "lucide-react";

interface Props {
  product: Product;
  addToCart: () => void;
  onToggleWishlist: () => void;
  isWishlisted: boolean;
}

export default function ProductCard({
  product,
  addToCart,
  onToggleWishlist,
  isWishlisted,
}: Props) {
  return (
    <div className="border rounded-2xl shadow-md p-4 relative">
      <Image
        src={product.image}
        alt={product.name}
        width={300}
        height={300}
        className="w-full h-64 object-cover rounded-lg"
      />
      <h2 className="text-lg font-semibold mt-2">{product.name}</h2>
      <p className="text-gray-500">₹{product.price}</p>
      <div className="flex justify-between items-center mt-4">
        <Button onClick={addToCart}>Add to Cart</Button>
        <button onClick={onToggleWishlist}>
          {isWishlisted ? <HeartOff /> : <Heart />}
        </button>
      </div>
    </div>
  );
}










