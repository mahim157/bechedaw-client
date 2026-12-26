"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

const getCategoryVisual = (name = "") => {
  const key = name.toLowerCase();
  if (key.includes("mobile") || key.includes("phone")) {
    return { gradient: "from-[#0F172A] via-[#1E293B] to-[#334155]", badge: "📱" };
  }
  if (key.includes("electro") || key.includes("laptop") || key.includes("tech")) {
    return { gradient: "from-[#14281D] via-[#1F3D2B] to-[#2F5D42]", badge: "💻" };
  }
  if (key.includes("home") || key.includes("living") || key.includes("furniture")) {
    return { gradient: "from-[#3B2F2F] via-[#5C4738] to-[#8C6D46]", badge: "🛋️" };
  }
  if (key.includes("fashion") || key.includes("cloth")) {
    return { gradient: "from-[#2A1B3D] via-[#44318D] to-[#6B5B95]", badge: "👗" };
  }
  if (key.includes("vehicle") || key.includes("car") || key.includes("bike")) {
    return { gradient: "from-[#1D2D44] via-[#3E5C76] to-[#748CAB]", badge: "🚗" };
  }
  return { gradient: "from-[#14281D] via-[#264635] to-[#C59B27]", badge: "🛍️" };
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  useEffect(() => {
    axios
      .get(`${apiUrl}/api/categories`)
      .then((res) => setCategories(Array.isArray(res.data) ? res.data : []))
      .catch(() => setCategories([]))
      .finally(() => setLoading(false));
  }, [apiUrl]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#C59B27]">Departments</p>
        <h1 className="text-3xl font-extrabold text-[#14281D] mt-1">Browse by Category</h1>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white rounded-3xl border border-[#E5E7EB] overflow-hidden animate-pulse">
              <div className="h-48 w-full bg-[#E5E7EB]" />
              <div className="p-6 space-y-2">
                <div className="h-5 w-2/3 bg-[#E5E7EB] rounded" />
                <div className="h-4 w-full bg-[#F3F4F6] rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
          {categories.map((cat) => {
            const visual = getCategoryVisual(cat.name);
            const showImage = Boolean(cat.image) && !brokenImages[cat._id];

            return (
              <Link
                key={cat._id}
                href={`/listings?category=${cat._id}`}
                className="bg-white rounded-3xl border border-[#E5E7EB] overflow-hidden hover:shadow-lg transition group"
              >
                {showImage ? (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [cat._id]: true }))
                    }
                    className="h-48 w-full object-cover group-hover:scale-105 transition duration-300"
                  />
                ) : (
                  <div
                    className={`h-48 w-full bg-gradient-to-br ${visual.gradient} flex flex-col items-center justify-center text-white px-4`}
                  >
                    <span className="text-4xl mb-2">{visual.badge}</span>
                    <span className="text-xs uppercase tracking-widest text-white/80 font-semibold">
                      {cat.name}
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <h3 className="font-bold text-xl text-[#14281D]">{cat.name}</h3>
                  <p className="text-sm text-[#687770] mt-1">
                    {cat.description || `Explore ${cat.name} listings`}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}