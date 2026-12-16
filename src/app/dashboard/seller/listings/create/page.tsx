"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { getAuthHeaders } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function CreateListingPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [form, setForm] = useState({ title: "", description: "", price: "", categoryId: "", condition: "used", location: "", image: "" });
  const router = useRouter();

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`).then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const headers = await getAuthHeaders();
    await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/listings`, {
      ...form,
      price: Number(form.price),
      images: [form.image || "https://placehold.co/600x400"]
    }, { headers });
    toast.success("Listing created and sent for Admin approval!");
    router.push("/dashboard/seller");
  };

  return (
    <div className="max-w-2xl mx-auto p-8 my-8 bg-white rounded-3xl border border-[#E5E7EB]">
      <h1 className="text-2xl font-extrabold text-[#14281D] mb-6">Create New Product Listing</h1>
      <form onSubmit={handleCreate} className="space-y-4">
        <input required placeholder="Product Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input required type="number" placeholder="Price (BDT)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <select required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl">
          <option value="">Select Category</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <select value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl">
          <option value="new">New</option>
          <option value="like-new">Like-New</option>
          <option value="used">Used</option>
          <option value="refurbished">Refurbished</option>
        </select>
        <input required placeholder="Location (e.g., Uttara, Dhaka)" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input required placeholder="Product Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <textarea required rows={4} placeholder="Detailed Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <button className="w-full bg-[#0F172A] text-white py-3.5 rounded-full font-bold">Submit for Admin Approval</button>
      </form>
    </div>
  );
}
