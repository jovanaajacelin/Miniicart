"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    pincode: "",
    paymentMethod: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    address: "",
    pincode: "",
    paymentMethod: "",
  });

  const validateForm = () => {
    const newErrors = {
      name: form.name ? "" : "Name is required",
      email: /\S+@\S+\.\S+/.test(form.email) ? "" : "Valid email is required",
      address: form.address ? "" : "Address is required",
      pincode: /^\d{6}$/.test(form.pincode) ? "" : "Valid 6-digit pincode is required",
      paymentMethod: form.paymentMethod ? "" : "Payment method is required",
    };

    setErrors(newErrors);
    return Object.values(newErrors).every((err) => err === "");
  };

  const handleSubmit = () => {
    if (validateForm()) {
      toast.success("Order placed successfully!");
      clearCart();
      setForm({ name: "", email: "", address: "", pincode: "", paymentMethod: "" });

      router.push("/order-confirmed");
    } else {
      toast.error("Please fill all required fields correctly.");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      <Input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}

      <Input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}

      <Input
        placeholder="Address"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />
      {errors.address && <p className="text-sm text-red-500">{errors.address}</p>}

      <Input
        placeholder="Pincode"
        value={form.pincode}
        onChange={(e) => setForm({ ...form, pincode: e.target.value })}
      />
      {errors.pincode && <p className="text-sm text-red-500">{errors.pincode}</p>}

      {/* Payment Options */}
      <div className="space-y-2">
        <p className="font-medium">Payment Method:</p>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="payment"
              value="cod"
              checked={form.paymentMethod === "cod"}
              onChange={() => setForm({ ...form, paymentMethod: "cod" })}
            />
            Cash on Delivery
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="payment"
              value="upi"
              checked={form.paymentMethod === "upi"}
              onChange={() => setForm({ ...form, paymentMethod: "upi" })}
            />
            UPI / QR Code
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="payment"
              value="card"
              checked={form.paymentMethod === "card"}
              onChange={() => setForm({ ...form, paymentMethod: "card" })}
            />
            Credit/Debit Card
          </label>
        </div>
        {errors.paymentMethod && (
          <p className="text-sm text-red-500">{errors.paymentMethod}</p>
        )}
      </div>

      <Button onClick={handleSubmit} className="mt-4 w-full">
        Confirm Order
      </Button>
    </div>
  );
}





