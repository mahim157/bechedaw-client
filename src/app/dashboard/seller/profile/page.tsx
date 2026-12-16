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

export default function SellerProfilePage() {
  const [form, setForm] = useState({ name: "", businessName: "", businessDescription: "", phone: "", profileImage: "" });

  useEffect(() => {
    getAuthHeaders().then((headers) =>
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/users/me`, { headers }).then((res) => setForm(res.data))
    ).catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const headers = await getAuthHeaders();
    await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/me`, form, { headers });
    toast.success("Seller business profile updated!");
  };

  return (
    <DashboardShell roleTitle="Seller Dashboard" items={sellerNav}>
      <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4 max-w-xl">
        <h1 className="text-2xl font-extrabold text-[#14281D]">Seller Business Profile</h1>
        <input placeholder="Owner Name" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input placeholder="Business Name" value={form.businessName || ""} onChange={(e) => setForm({ ...form, businessName: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <textarea placeholder="Business Description" value={form.businessDescription || ""} onChange={(e) => setForm({ ...form, businessDescription: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input placeholder="Contact Phone" value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <button className="bg-[#0F172A] text-white px-6 py-3 rounded-full font-bold text-sm">Update Business Info</button>
      </form>
    </DashboardShell>
  );
}
