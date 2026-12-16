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

export default function AdminSellersPage() {
  const [applications, setApplications] = useState<any[]>([]);
  const [pendingSellersWithoutApp, setPendingSellersWithoutApp] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const headers = await getAuthHeaders();
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/overview-data`, { headers });
      const apps = res.data.applications || [];
      const users = res.data.users || [];

      setApplications(apps);

      const appUserIds = new Set(apps.map((a: any) => (typeof a.userId === "string" ? a.userId : a.userId?._id)));
      const fallbackPending = users.filter(
        (u: any) => u.role === "seller" && u.sellerStatus === "pending" && !appUserIds.has(u._id)
      );
      setPendingSellersWithoutApp(fallbackPending);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to load seller applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDecision = async (id: string, status: "approved" | "rejected") => {
    try {
      const headers = await getAuthHeaders();
      await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/seller-applications/${id}`,
        { status },
        { headers }
      );
      toast.success(`Application ${status}`);
      load();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to update application");
    }
  };

  const handleDirectUserSellerStatus = async (userId: string, status: "approved" | "rejected") => {
    try {
      const headers = await getAuthHeaders();
      await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users/${userId}`,
        {
          role: status === "approved" ? "seller" : "user",
          sellerStatus: status
        },
        { headers }
      );
      toast.success(`Seller ${status}`);
      load();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to update seller status");
    }
  };

  return (
    <DashboardShell roleTitle="Admin Control Center" items={adminNav}>
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
        <h1 className="text-2xl font-extrabold text-[#14281D]">Seller Verification Applications</h1>

        {loading && <p className="text-sm text-[#687770]">Loading applications...</p>}

        {!loading && applications.length === 0 && pendingSellersWithoutApp.length === 0 && (
          <p className="text-sm text-[#687770]">No seller verification applications found.</p>
        )}

        {applications.map((app) => (
          <div key={app._id} className="border border-[#E5E7EB] p-4 rounded-2xl flex justify-between items-center gap-4">
            <div>
              <p className="font-bold text-[#14281D]">
                {app.businessName} — {app.userId?.email || "Unknown User"}
              </p>
              <p className="text-xs text-[#687770]">
                NID/Doc: {app.nidOrDocument} | Status: <span className="font-semibold">{app.status}</span>
              </p>
            </div>
            {app.status === "pending" && (
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => handleDecision(app._id, "approved")}
                  className="bg-[#0F172A] text-white px-4 py-1.5 rounded-full text-xs font-bold"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleDecision(app._id, "rejected")}
                  className="bg-rose-700 text-white px-4 py-1.5 rounded-full text-xs font-bold"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}

        {pendingSellersWithoutApp.map((u) => (
          <div key={u._id} className="border border-[#E5E7EB] p-4 rounded-2xl flex justify-between items-center gap-4">
            <div>
              <p className="font-bold text-[#14281D]">
                {u.name} — {u.email}
              </p>
              <p className="text-xs text-[#687770]">
                Direct Seller Registration | Status: <span className="font-semibold">{u.sellerStatus}</span>
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => handleDirectUserSellerStatus(u._id, "approved")}
                className="bg-[#0F172A] text-white px-4 py-1.5 rounded-full text-xs font-bold"
              >
                Approve
              </button>
              <button
                onClick={() => handleDirectUserSellerStatus(u._id, "rejected")}
                className="bg-rose-700 text-white px-4 py-1.5 rounded-full text-xs font-bold"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}