"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import DashboardShell from "@/components/DashboardShell";
import toast from "react-hot-toast";

const userNav = [
  { label: "Overview & Orders", href: "/dashboard/user" },
  { label: "My Wishlist", href: "/dashboard/user/wishlist" },
  { label: "My Reviews", href: "/dashboard/user/reviews" },
  { label: "Profile Settings", href: "/dashboard/user/profile" },
];

export default function UserProfilePage() {
  const [form, setForm] = useState({ name: "", profileImage: "", phone: "", address: "" });

  useEffect(() => {
    getAuthHeaders().then((headers) =>
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/users/me`, { headers }).then((res) => setForm(res.data))
    ).catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const headers = await getAuthHeaders();
    await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/me`, form, { headers });
    toast.success("Profile updated!");
  };

  return (
    <DashboardShell roleTitle="Buyer Dashboard" items={userNav}>
      <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4 max-w-xl">
        <h1 className="text-2xl font-extrabold text-[#14281D]">Profile Settings</h1>
        <input placeholder="Full Name" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input placeholder="Profile Image URL" value={form.profileImage || ""} onChange={(e) => setForm({ ...form, profileImage: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input placeholder="Phone Number" value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input placeholder="Shipping Address" value={form.address || ""} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <button className="bg-[#0F172A] text-white px-6 py-3 rounded-full font-bold text-sm">Save Changes</button>
      </form>
    </DashboardShell>
  );
}
