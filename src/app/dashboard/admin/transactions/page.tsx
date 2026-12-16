"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import DashboardShell from "@/components/DashboardShell";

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

export default function AdminTransactionsPage() {
  const [payments, setPayments] = useState<any[]>([]);

  useEffect(() => {
    getAuthHeaders().then((headers) =>
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/overview-data`, { headers }).then((res) => setPayments(res.data.payments))
    ).catch(() => {});
  }, []);

  return (
    <DashboardShell roleTitle="Admin Control Center" items={adminNav}>
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
        <h1 className="text-2xl font-extrabold text-[#14281D]">Payment Transactions ({payments.length})</h1>
        {payments.map((p) => (
          <div key={p._id} className="border border-[#E5E7EB] p-4 rounded-2xl flex justify-between items-center text-sm">
            <div>
              <p className="font-bold text-[#14281D]">TXN: {p.transactionId}</p>
              <p className="text-xs text-[#687770]">Method: {p.method} | Status: {p.status}</p>
            </div>
            <span className="font-extrabold text-[#0F172A]">৳{p.amount}</span>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
