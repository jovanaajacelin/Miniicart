"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function OrderConfirmedPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center space-y-6">
      <CheckCircle2 className="h-20 w-20 text-green-600 animate-bounce" />
      <h1 className="text-3xl font-bold text-green-700">Order Confirmed! 🎉</h1>
      <p className="text-gray-600 text-lg">
        Thank you for your purchase. Your items are on their way!
      </p>

      <div className="bg-green-50 border border-green-200 rounded-xl p-6 shadow-md max-w-md w-full">
        <p className="text-green-800 text-base font-medium mb-2">What happens next?</p>
        <ul className="text-sm text-green-700 space-y-1">
          <li>📦 Your items are being packed.</li>
          <li>🚚 Delivery partner will contact you soon.</li>
          <li>🧾 An invoice has been sent to your email.</li>
        </ul>
      </div>

      <Button
        onClick={() => router.push("/")}
        className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full"
      >
        Go Back to Home 🏠
      </Button>
    </div>
  );
}
