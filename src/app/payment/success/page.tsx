"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import Link from "next/link";

function PaymentSuccessContent() {
  const params = useSearchParams();
  const [status, setStatus] = useState("Verifying payment with server...");

  useEffect(() => {
    const verify = async () => {
      const sessionId = params.get("session_id");
      const orderId = params.get("orderId");
      if (!sessionId || !orderId) return;
      try {
        const headers = await getAuthHeaders();
        await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/payments/verify`, { sessionId, orderId }, { headers });
        setStatus("Payment Confirmed! Your order is now active.");
      } catch {
        setStatus("Payment verification failed or already processed.");
      }
    };
    verify();
  }, [params]);

  return (
    <div className="max-w-lg mx-auto my-20 bg-white p-8 rounded-3xl border border-[#E5E7EB] text-center space-y-5">
      <h1 className="text-2xl font-extrabold text-[#0F172A]">{status}</h1>
      <Link href="/dashboard/user" className="inline-block bg-[#0F172A] text-white px-7 py-3.5 rounded-full font-bold text-sm">Go to My Orders</Link>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
