"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import DashboardShell from "@/components/DashboardShell";

const sellerNav = [
  { label: "Overview & My Listings", href: "/dashboard/seller" },
  { label: "Create Listing", href: "/dashboard/seller/listings/create" },
  { label: "My Sales (Orders)", href: "/dashboard/seller/sales" },
  { label: "My Purchases", href: "/dashboard/seller/purchases" },
  { label: "Business Profile", href: "/dashboard/seller/profile" },
];

export default function SellerPurchasesPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    getAuthHeaders().then((headers) =>
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/my-purchases`, { headers }).then((res) => setOrders(res.data))
    ).catch(() => {});
  }, []);

  return (
    <DashboardShell roleTitle="Seller Dashboard" items={sellerNav}>
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
        <h1 className="text-2xl font-extrabold text-[#14281D]">My Purchases as Buyer ({orders.length})</h1>
        {orders.map((o) => (
          <div key={o._id} className="border border-[#E5E7EB] p-4 rounded-2xl">
            <p className="font-bold text-[#14281D]">{o.listingId?.title} — ৳{o.amount}</p>
            <p className="text-xs text-[#687770]">Status: {o.status} | Payment: {o.paymentStatus}</p>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
