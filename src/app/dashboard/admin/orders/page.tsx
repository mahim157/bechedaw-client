"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import DashboardShell from "@/components/DashboardShell";
import toast from "react-hot-toast";

const adminNav = [
  { label: "Analytics Overview", href: "/dashboard/admin" },
  { label: "Manage Users", href: "/dashboard/admin/users" },
  { label: "Manage Sellers", href: "/dashboard/admin/sellers" },
  { label: "Manage Listings", href: "/dashboard/admin/listings" },
  { label: "Manage Categories", href: "/dashboard/admin/categories" },
  { label: "Manage Orders", href: "/dashboard/admin/orders" },
  { label: "Transactions", href: "/dashboard/admin/transactions" },
  { label: "Manage Reviews", href: "/dashboard/admin/reviews" },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  const load = async () => {
    const headers = await getAuthHeaders();
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/overview-data`, { headers });
    setOrders(res.data.orders);
  };

  useEffect(() => { load(); }, []);

  const refundOrder = async (id: string) => {
    const headers = await getAuthHeaders();
    await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/orders/${id}/refund`, {}, { headers });
    toast.success("Order refunded");
    load();
  };

  return (
    <DashboardShell roleTitle="Admin Control Center" items={adminNav}>
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
        <h1 className="text-2xl font-extrabold text-[#14281D]">All Platform Orders ({orders.length})</h1>
        {orders.map((o) => (
          <div key={o._id} className="border border-[#E5E7EB] p-4 rounded-2xl flex justify-between items-center">
            <div>
              <p className="font-bold text-[#14281D]">{o.listingId?.title} — ৳{o.amount}</p>
              <p className="text-xs text-[#687770]">Buyer: {o.buyerId?.name} | Status: {o.status} | Payment: {o.paymentStatus}</p>
            </div>
            {o.paymentStatus === "paid" && o.status !== "refunded" && (
              <button onClick={() => refundOrder(o._id)} className="bg-amber-700 text-white px-4 py-1.5 rounded-full text-xs font-bold">Refund</button>
            )}
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
