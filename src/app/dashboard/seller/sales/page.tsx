"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import DashboardShell from "@/components/DashboardShell";
import toast from "react-hot-toast";

const sellerNav = [
  { label: "Overview & My Listings", href: "/dashboard/seller" },
  { label: "Create Listing", href: "/dashboard/seller/listings/create" },
  { label: "My Sales (Orders)", href: "/dashboard/seller/sales" },
  { label: "My Purchases", href: "/dashboard/seller/purchases" },
  { label: "Business Profile", href: "/dashboard/seller/profile" },
];

export default function SellerSalesPage() {
  const [sales, setSales] = useState<any[]>([]);

  const loadSales = async () => {
    const headers = await getAuthHeaders();
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/my-sales`, { headers });
    setSales(res.data);
  };

  useEffect(() => { loadSales(); }, []);

  const updateOrderStatus = async (orderId: string, status: string) => {
    const headers = await getAuthHeaders();
    await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/${orderId}/status`, { status }, { headers });
    toast.success(`Order marked as ${status}`);
    loadSales();
  };

  return (
    <DashboardShell roleTitle="Seller Dashboard" items={sellerNav}>
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
        <h1 className="text-2xl font-extrabold text-[#14281D]">My Sales ({sales.length})</h1>
        {sales.map((s) => (
          <div key={s._id} className="border border-[#E5E7EB] p-4 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div>
              <p className="font-bold text-[#14281D]">{s.listingId?.title} — ৳{s.amount}</p>
              <p className="text-xs text-[#687770]">Buyer: {s.buyerId?.name} ({s.shippingAddress})</p>
              <p className="text-xs text-[#0F172A] font-bold uppercase mt-1">Payment: {s.paymentStatus} | Order: {s.status}</p>
            </div>
            <div className="flex gap-2">
              {s.status === "confirmed" && (
                <button onClick={() => updateOrderStatus(s._id, "shipped")} className="bg-[#0F172A] text-white px-4 py-2 rounded-full text-xs font-bold">
                  Mark Shipped
                </button>
              )}
              {s.status === "shipped" && (
                <button onClick={() => updateOrderStatus(s._id, "delivered")} className="bg-[#1E293B] text-white px-4 py-2 rounded-full text-xs font-bold">
                  Mark Delivered
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
