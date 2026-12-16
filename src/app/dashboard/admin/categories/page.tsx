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

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const load = async () => {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`);
    setCategories(res.data);
  };

  useEffect(() => { load(); }, []);

  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const headers = await getAuthHeaders();
    await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`, {
      name,
      description,
      image: image || "https://placehold.co/600x300"
    }, { headers });
    setName("");
    setDescription("");
    setImage("");
    toast.success("Category created!");
    load();
  };

  const deleteCategory = async (id: string) => {
    try {
      const headers = await getAuthHeaders();
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/categories/${id}`, { headers });
      toast.success("Category deleted");
      load();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Cannot delete category");
    }
  };

  return (
    <DashboardShell roleTitle="Admin Control Center" items={adminNav}>
      <div className="space-y-6">
        <form onSubmit={addCategory} className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-3 max-w-lg">
          <h2 className="text-xl font-extrabold text-[#14281D]">Add New Category</h2>
          <input required placeholder="Category Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
          <input required placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
          <input placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
          <button className="bg-[#0F172A] text-white px-6 py-3 rounded-full font-bold text-sm">Save Category</button>
        </form>

        <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-3">
          <h2 className="text-xl font-extrabold text-[#14281D]">All Categories</h2>
          {categories.map((c) => (
            <div key={c._id} className="border border-[#E5E7EB] p-4 rounded-2xl flex justify-between items-center">
              <div>
                <p className="font-bold text-[#14281D]">{c.name}</p>
                <p className="text-xs text-[#687770]">{c.description}</p>
              </div>
              <button onClick={() => deleteCategory(c._id)} className="bg-rose-50 text-rose-700 px-4 py-1.5 rounded-full text-xs font-bold">Delete</button>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
