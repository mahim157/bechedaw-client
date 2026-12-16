"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { getAuthHeaders } from "@/lib/auth-client";
import DashboardShell from "@/components/DashboardShell";

const userNav = [
  { label: "Overview & Orders", href: "/dashboard/user" },
  { label: "My Wishlist", href: "/dashboard/user/wishlist" },
  { label: "My Reviews", href: "/dashboard/user/reviews" },
  { label: "Profile Settings", href: "/dashboard/user/profile" },
  { label: "Become a Seller", href: "/become-seller" },
];

export default function UserDashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const [me, setMe] = useState<any>(null);

  useEffect(() => {
    getAuthHeaders().then(async (headers) => {
      const [oRes, uRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/my-purchases`, { headers }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/users/me`, { headers })
      ]);
      setOrders(oRes.data);
      setMe(uRes.data);
    }).catch(() => {});
  }, []);

  const totalSpent = orders.filter((o) => o.paymentStatus === "paid").reduce((sum, o) => sum + o.amount, 0);

  return (
    <DashboardShell roleTitle="Buyer Dashboard" items={userNav}>
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] font-bold uppercase">Total Orders</p>
            <p className="text-3xl font-extrabold text-[#14281D] mt-1">{orders.length}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] font-bold uppercase">Total Spent</p>
            <p className="text-3xl font-extrabold text-[#0F172A] mt-1">৳{totalSpent.toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] font-bold uppercase">Wishlist Count</p>
            <p className="text-3xl font-extrabold text-[#14281D] mt-1">{me?.wishlist?.length || 0}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
          <h2 className="text-xl font-extrabold text-[#14281D]">My Orders</h2>
          {orders.length === 0 ? (
            <p className="text-sm text-[#687770]">No orders placed yet.</p>
          ) : (
            orders.map((o) => (
              <div key={o._id} className="border border-[#E5E7EB] p-4 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                <div>
                  <p className="font-bold text-[#14281D]">{o.listingId?.title}</p>
                  <p className="text-xs text-[#687770]">
                    Order ID: {o._id} | Amount: ৳{o.amount} | Payment: <span className="uppercase font-semibold">{o.paymentStatus}</span> | Status: <span className="uppercase font-semibold text-[#0F172A]">{o.status}</span>
                  </p>
                </div>
                <Link href={`/dashboard/user/orders/${o._id}`} className="bg-[#0F172A] text-white px-4 py-2 rounded-full text-xs font-bold text-center">
                  Order Details
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
