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

export default function AdminListingsPage() {
  const [listings, setListings] = useState<any[]>([]);

  const load = async () => {
    const headers = await getAuthHeaders();
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/overview-data`, { headers });
    setListings(res.data.listings || []);
  };

  useEffect(() => { load(); }, []);

  const updateListing = async (id: string, body: any) => {
    const headers = await getAuthHeaders();
    const res = await axios.patch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/admin/listings/${id}`,
      body,
      { headers }
    );

    const updated = res.data?.listing || res.data;
    setListings((prev) =>
      prev.map((item) =>
        item._id === id
          ? {
              ...item,
              ...body,
              ...(updated && typeof updated === "object" ? updated : {}),
            }
          : item
      )
    );

    toast.success("Listing updated");
    load();
  };

  return (
    <DashboardShell roleTitle="Admin Control Center" items={adminNav}>
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
        <h1 className="text-2xl font-extrabold text-[#14281D]">Moderate Listings ({listings.length})</h1>
        <div className="space-y-3">
          {listings.map((item: any) => (
            <div
              key={item._id}
              className={`flex items-center justify-between gap-4 flex-wrap border p-4 rounded-2xl transition ${
                item.isFeatured
                  ? "border-[#C59B27] bg-[#FEF9EC]/60"
                  : "border-[#E5E7EB] bg-white"
              }`}
            >
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-bold text-[#14281D]">
                    {item.title} — ৳{item.price}
                  </h2>
                  {item.isFeatured && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#0F172A] text-[#C59B27] border border-[#C59B27]">
                      Featured
                    </span>
                  )}
                </div>
                <div className="text-xs text-[#687770] flex items-center gap-2 mt-1 flex-wrap">
                  <span>Status:</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-bold capitalize ${
                      item.status === "approved"
                        ? "bg-emerald-100 text-emerald-700"
                        : item.status === "rejected"
                        ? "bg-rose-100 text-rose-700"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {item.status}
                  </span>
                  <span>| Featured: {item.isFeatured ? "Yes" : "No"}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={item.status === "approved"}
                  onClick={() => updateListing(item._id, { status: "approved" })}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                    item.status === "approved"
                      ? "bg-emerald-600 text-white cursor-default"
                      : "bg-[#0F172A] text-white hover:opacity-90"
                  }`}
                >
                  {item.status === "approved" ? "Approved" : "Approve"}
                </button>

                <button
                  type="button"
                  disabled={item.status === "rejected"}
                  onClick={() => updateListing(item._id, { status: "rejected" })}
                  className="bg-rose-700 text-white px-4 py-1.5 rounded-full text-xs font-bold disabled:opacity-50"
                >
                  {item.status === "rejected" ? "Rejected" : "Reject"}
                </button>

                <button
                  type="button"
                  onClick={() => updateListing(item._id, { isFeatured: !item.isFeatured })}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold border transition ${
                    item.isFeatured
                      ? "bg-[#FEF9EC] text-[#926F14] border-[#C59B27] hover:bg-[#F3E2B3]/50"
                      : "bg-white text-[#0F172A] border-[#E5E7EB] hover:border-[#C59B27]"
                  }`}
                >
                  {item.isFeatured ? "Unfeature" : "Feature"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
