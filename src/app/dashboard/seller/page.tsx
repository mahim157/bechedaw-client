"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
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

export default function SellerDashboard() {
  const [listings, setListings] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [me, setMe] = useState<any>(null);

  const loadData = async () => {
    try {
      const headers = await getAuthHeaders();
      const uRes = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/users/me`, { headers });
      setMe(uRes.data);
      if (uRes.data.sellerStatus === "approved") {
        const [lRes, sRes] = await Promise.all([
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/seller/listings`, { headers }),
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/analytics/seller`, { headers })
        ]);
        setListings(lRes.data || []);
        setStats(sRes.data);
      }
    } catch {}
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteListing = async (id: string) => {
    if (!confirm("Are you sure you want to delete this listing?")) return;
    const headers = await getAuthHeaders();
    await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/listings/${id}`, { headers });
    toast.success("Listing deleted");
    loadData();
  };

  if (me && me.sellerStatus !== "approved") {
    return (
      <div className="max-w-xl mx-auto my-20 bg-white p-8 rounded-3xl border border-[#E5E7EB] text-center space-y-3">
        <h1 className="text-2xl font-extrabold text-amber-700">Seller Account Status: {me.sellerStatus || "Pending"}</h1>
        <p className="text-[#687770]">Your seller account is awaiting Admin approval before you can create or manage listings.</p>
      </div>
    );
  }

  return (
    <DashboardShell roleTitle="Seller Dashboard" items={sellerNav}>
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] font-bold uppercase">Total Listings</p>
            <p className="text-3xl font-extrabold text-[#14281D] mt-1">{listings.length}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] font-bold uppercase">Orders Received</p>
            <p className="text-3xl font-extrabold text-[#14281D] mt-1">{stats?.sales?.totalOrders || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] font-bold uppercase">Total Sales Revenue</p>
            <p className="text-3xl font-extrabold text-[#0F172A] mt-1">৳{(stats?.sales?.totalRevenue || 0).toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-extrabold text-[#14281D]">My Listings</h2>
            <Link href="/dashboard/seller/listings/create" className="bg-[#0F172A] text-white px-5 py-2.5 rounded-full text-xs font-bold">
              + Create Listing
            </Link>
          </div>
          {listings.map((l) => (
            <div key={l._id} className="border border-[#E5E7EB] p-4 rounded-2xl flex justify-between items-center">
              <div>
                <p className="font-bold text-[#14281D]">{l.title} — ৳{l.price}</p>
                <p className="text-xs text-[#687770]">Status: <span className="uppercase font-bold text-[#0F172A]">{l.status}</span> | Views: {l.views}</p>
              </div>
              <div className="flex gap-2">
                <Link href={`/dashboard/seller/listings/${l._id}/edit`} className="border border-[#E5E7EB] px-3.5 py-1.5 rounded-full text-xs font-bold">Edit</Link>
                <button onClick={() => deleteListing(l._id)} className="bg-rose-50 text-rose-700 px-3.5 py-1.5 rounded-full text-xs font-bold">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}