"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function EditListingPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({ title: "", description: "", price: "", location: "" });

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/listings/${id}`).then((res) => setForm(res.data)).catch(() => {});
  }, [id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const headers = await getAuthHeaders();
    await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/api/listings/${id}`, {
      title: form.title,
      description: form.description,
      price: Number(form.price),
      location: form.location
    }, { headers });
    toast.success("Listing updated!");
    router.push("/dashboard/seller");
  };

  return (
    <div className="max-w-2xl mx-auto p-8 my-8 bg-white rounded-3xl border border-[#E5E7EB]">
      <h1 className="text-2xl font-extrabold text-[#14281D] mb-6">Edit Listing</h1>
      <form onSubmit={handleUpdate} className="space-y-4">
        <input required value={form.title || ""} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input required type="number" value={form.price || ""} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input required value={form.location || ""} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <textarea required rows={4} value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <button className="w-full bg-[#0F172A] text-white py-3.5 rounded-full font-bold">Save Changes</button>
      </form>
    </div>
  );
}
