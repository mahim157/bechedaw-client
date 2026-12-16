"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import DashboardShell from "@/components/DashboardShell";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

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

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    getAuthHeaders().then((headers) =>
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/analytics/admin`, { headers }).then((res) => setAnalytics(res.data))
    ).catch(() => {});
  }, []);

  return (
    <DashboardShell roleTitle="Admin Control Center" items={adminNav}>
      <div className="space-y-8">
        <h1 className="text-3xl font-extrabold text-[#14281D]">Platform Analytics (MongoDB Aggregation)</h1>

        {analytics && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
                <p className="text-xs text-[#6B7280] font-bold uppercase">Total Revenue</p>
                <p className="text-2xl font-extrabold text-[#0F172A] mt-1">৳{(analytics.totals?.revenue || 0).toLocaleString()}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
                <p className="text-xs text-[#6B7280] font-bold uppercase">Paid Orders</p>
                <p className="text-2xl font-extrabold text-[#14281D] mt-1">{analytics.totals?.orders || 0}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
                <p className="text-xs text-[#6B7280] font-bold uppercase">Users Breakdown</p>
                {analytics.userStats?.map((u: any) => <p key={u._id} className="text-sm font-bold capitalize mt-1">{u._id}: {u.count}</p>)}
              </div>
              <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
                <p className="text-xs text-[#6B7280] font-bold uppercase">Listing Breakdown</p>
                {analytics.listingStats?.map((l: any) => <p key={l._id} className="text-sm font-bold capitalize mt-1">{l._id}: {l.count}</p>)}
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
              <h3 className="font-bold text-lg text-[#14281D] mb-4">Listings by Top Categories</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.topCategories || []}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#0F172A" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardShell>
  );
}
