"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`).then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#C59B27]">Departments</p>
        <h1 className="text-3xl font-extrabold text-[#14281D] mt-1">Browse by Category</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
        {categories.map((cat) => (
          <Link key={cat._id} href={`/listings?category=${cat._id}`} className="bg-white rounded-3xl border border-[#E5E7EB] overflow-hidden hover:shadow-lg transition">
            <img src={cat.image || "https://placehold.co/600x300"} alt={cat.name} className="h-48 w-full object-cover" />
            <div className="p-6">
              <h3 className="font-bold text-xl text-[#14281D]">{cat.name}</h3>
              <p className="text-sm text-[#687770] mt-1">{cat.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
