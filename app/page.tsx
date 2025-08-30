"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/cart-store";
import { useWishlistStore } from "@/lib/wishlist-store";
import { Heart } from "lucide-react";

const products = [
  {
    id: "1",
    name: "white full sleeve dress",
    price: 1500,
    image: "/products/white-dress.jpg",
    description:
      "Square Neck Flare Sleeve Ruched Bust Dress in White is the kind of soft glam that feels fresh and timeless. With puffed flare sleeves and a gently ruched bust, it brings a dreamy silhouette with vintage energy.",
  },
  {
    id: "2",
    name: "Halter neck bodycon ",
    price: 1499,
    image: "/products/black-halterneck.jpg",
    description:
      "This black mermaid dress is your sleek and confident moment. With a halter neckline, open back, and curve-hugging fit, it’s made to turn heads.",
  },
  {
    id: "3",
    name: "Satin slip dress",
    price: 2299,
    image: "/products/satin-dress.jpg",
    description:
      "Fitted maxi dress with a V-shaped neckline, spaghetti shoulder straps and pleats at one side to create a draped effect. Concealed zip at the back. Lined.",
  },
  {
    id: "4",
    name: "Floral midi dress",
    price: 1999,
    image: "/products/midi-dress.jpg",
    description:
      "Calf-length dress in an airy weave. Fitted bodice with shaping seams at the front, wide smocking at the back, adjustable shoulder straps. Gathered seam at the waist and a flared skirt. Cotton voile lining.",
  },
  {
    id: "5",
    name: "Back bandeau dress",
    price: 1499,
    image: "/products/back bandeau dress.jpg",
    description:
      "This black mermaid dress is your sleek and confident moment. With a halter neckline, open back, and curve-hugging fit, it’s made to turn heads.",
  },
  {
    id: "6",
    name: "A line long sleeveless chiffon dress",
    price: 2299,
    image: "/products/lemon-yellow.jpg",
    description:
      "This lemon yellow bridesmaid dress exudes sensuality and elegance. The chiffon fabric drapes gracefully, while the keyhole and backless design add a touch of allure.",
  },
  {
    id: "7",
    name: "Brown strapless mini dress",
    price: 1199,
    image: "/products/strapless-minidress.jpg",
    description:
      "Introducing our Strapless Chocolate Mini Dress With Cinched Waist. This strapless mini dress brings soft drama to your wardrobe with It’s cute, bold, and totally dance-floor ready",
  },
  {
    id: "8",
    name: "V-Neck Waist Cinching A-Line Dress",
    price: 1499,
    image: "/products/waist-clinching-dress.jpg",
    description:
      "Pink Casual,Sexy Collar Sleeveless Woven Fabric Plain A Line Embellished Non-Stretch Women Clothing",
  },
  {
    id: "9",
    name: "Black square neck mini dress",
    price: 2499,
    image: "/products/black square neck.jpg",
    description:
      "Introducing our Ruched Square Neck Mini Dress in Black. This square neck mini dress combines clean structure with soft detail featuring a ruched bust and body-hugging fit that makes it feel polished without being extra.",
  },
  {
    id: "10",
    name: "Women flare sheer dress",
    price: 2199,
    image: "/products/flare sheer dress.jpg",
    description:
      " lace dress perfect for a party or any occasion where you want to feel like a woman, complemented by a delicate tassel finish on the long sleeve",
  },
  {
    id: "11",
    name: "Loose strap V-Neck dress ",
    price: 1499,
    image: "/products/blue dress.jpg",
    description:
      "Women's New Arrivals Spring Summer Resort/Beach Inspired Loose Strap V-Neck Contrast Lace Open Front Bowknot Waist A-Line Mini Dress Blue Casual Sleeveless Knitted Fabric Colorblock,Plain Cami Medium Stretch Women Clothing",
  },
  {
    id: "12",
    name: "Lace top",
    price: 999,
    image: "/products/lace top.jpg",
    description:
      "Women's Y2K Top Contrast Lace Ruched Tie Back V Neck Cami Halter Top",
  },
  {
    id: "13",
    name: "Casual Floral Print Pleated Camisole Top",
    price: 999,
    image: "/products/blue top.jpg",
    description:
      "Blue Sexy Collar Flocking Plain Halter Embellished Medium Stretch Women Clothing",
  },
  {
    id: "14",
    name: "Lace holiday strapless top ",
    price: 1499,
    image: "/products/strapless top.jpg",
    description:
      "Pink Casual Collar Sleeveless Knitted Fabric Colorblock,Floral,Plants Embellished Medium Stretch Women Clothing",
  },
  {
    id: "15",
    name: "Floral top",
    price: 1399,
    image: "/products/floral top.jpg",
    description:
      "Women's Tie Front Bell Sleeve T-Shirt,Vintage Outfit",
  },
];

export default function HomePage() {
  const addToCart = useCartStore((state) => state.addItem);
  const addToWishlist = useWishlistStore((state) => state.addToWishlist);
  const removeFromWishlist = useWishlistStore((state) => state.removeFromWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist);

  const toggleWishlist = (product: any) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {products.map((product) => (
        <div
          key={product.id}
          className="border p-6 rounded-2xl shadow-sm flex flex-col items-center text-center hover:shadow-md transition duration-200"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={250}
            height={250}
            className="rounded-xl object-cover"
          />

          <h2 className="text-lg font-bold mt-4">{product.name}</h2>
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">{product.description}</p>
          <p className="font-semibold mt-2 text-black">₹{product.price}</p>

          <div className="flex gap-3 mt-4 flex-wrap justify-center">
            <button
              onClick={() => addToCart(product)}
              className="px-4 py-2 bg-black text-white rounded hover:bg-[#E75480] transition-colors"
            >
              Add to Cart
            </button>

            <Link href={`/product/${product.id}`}>
              <button className="px-4 py-2 border border-gray-400 rounded hover:border-[#E75480] hover:text-[#E75480] transition-colors">
                View Product
              </button>
            </Link>

            <button
              onClick={() => toggleWishlist(product)}
              className={`p-2 rounded border border-black hover:text-[#E75480] transition-colors ${
                isInWishlist(product.id) ? "text-[#E75480]" : ""
              }`}
              aria-label="Toggle Wishlist"
            >
              <Heart
                className="w-5 h-5"
                strokeWidth={1.5}
                fill={isInWishlist(product.id) ? "#E75480" : "none"}
              />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}






























