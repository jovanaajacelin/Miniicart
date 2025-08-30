import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart, User } from "lucide-react";

export const metadata = {
  title: "MiniCart",
  description: "E-commerce micro frontend",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        {/* HEADER */}
        <header className="w-full px-6 py-4 border-b flex items-center justify-between">
          {/* LEFT: LOGO + SITE NAME */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logoo.png"
              alt="MiniCart Logo"
              width={32}
              height={32}
              className="rounded-md"
            />
            <span className="text-2xl font-serif font-bold tracking-wider italic text-[#E75480]">
              MiniCart
            </span>
          </Link>

          {/* RIGHT: ICONS */}
          <div className="flex items-center gap-6">
            <Link href="/login" aria-label="Login">
              <User className="w-5 h-5 text-black hover:text-[#E75480]" />
            </Link>
            <Link href="/wishlist" aria-label="Wishlist">
              <Heart className="w-5 h-5 text-black hover:text-[#E75480]" />
            </Link>
            <Link href="/cart" aria-label="Cart">
              <ShoppingCart className="w-5 h-5 text-black hover:text-[#E75480]" />
            </Link>
          </div>
        </header>

        {/* MAIN */}
        <main>{children}</main>
      </body>
    </html>
  );
}


















