"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";

export default function BrowseListingsPage() {
  const [data, setData] = useState({ listings: [], totalPages: 1, currentPage: 1, total: 0 });
  const [categories, setCategories] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [location, setLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const fetchListings = async () => {
    const params = new URLSearchParams({
      search,
      category,
      condition,
      location,
      minPrice,
      maxPrice,
      sort,
      page: String(page),
      limit: "6",
    });
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/listings?${params.toString()}`);
    setData(res.data);
  };

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`).then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    fetchListings();
  }, [page, sort, condition, category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#C59B27]">Verified Catalog</p>
          <h1 className="text-3xl font-extrabold text-[#14281D] mt-1">Browse Pre-Owned Listings</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-[#687770]">{data.total || 0} items available</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-[#E5E7EB] px-4 py-2.5 rounded-full bg-white text-sm font-semibold text-[#111827]"
          >
            <option value="newest">Newest Arrivals</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="popular">Most Viewed</option>
          </select>
        </div>
      </div>

      <div className="bg-white p-5 rounded-3xl border border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
        <div className="lg:col-span-2 flex items-center bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl px-3.5">
          <Search className="w-4 h-4 text-[#6B7280] mr-2 shrink-0" />
          <input
            placeholder="Keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent py-2.5 text-sm w-full focus:outline-none"
          />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="bg-[#F9FAFB] border border-[#E5E7EB] px-3.5 py-2.5 rounded-2xl text-sm">
          <option value="">All Categories</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <select value={condition} onChange={(e) => setCondition(e.target.value)} className="bg-[#F9FAFB] border border-[#E5E7EB] px-3.5 py-2.5 rounded-2xl text-sm">
          <option value="">Condition</option>
          <option value="new">New</option>
          <option value="like-new">Like-New</option>
          <option value="used">Used</option>
          <option value="refurbished">Refurbished</option>
        </select>
        <input
          placeholder="City / Area"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="bg-[#F9FAFB] border border-[#E5E7EB] px-3.5 py-2.5 rounded-2xl text-sm"
        />
        <div className="flex gap-1.5">
          <input type="number" placeholder="Min ৳" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="bg-[#F9FAFB] border border-[#E5E7EB] px-3 py-2.5 rounded-2xl text-sm w-1/2" />
          <input type="number" placeholder="Max ৳" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="bg-[#F9FAFB] border border-[#E5E7EB] px-3 py-2.5 rounded-2xl text-sm w-1/2" />
        </div>
        <button
          onClick={() => { setPage(1); fetchListings(); }}
          className="bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-2xl font-bold text-sm py-2.5 px-4 flex items-center justify-center gap-2 transition"
        >
          <SlidersHorizontal className="w-4 h-4" /> Apply
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {data.listings.map((item: any) => (
          <div key={item._id} className="group bg-white border border-[#E5E7EB] rounded-3xl overflow-hidden hover:shadow-lg transition-all flex flex-col">
            <div className="relative h-52 bg-[#F4F2EC] overflow-hidden">
              <img src={item.images?.[0] || "https://placehold.co/600x400"} alt={item.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <span className="absolute top-3 left-3 bg-white/95 text-[#0F172A] px-3 py-1 rounded-full text-[11px] uppercase font-bold">
                {item.condition}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs text-[#6B7280] flex items-center gap-1 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C59B27]" /> {item.location}
                </p>
                <h3 className="font-bold text-lg text-[#14281D] line-clamp-1">{item.title}</h3>
              </div>
              <div className="pt-3 border-t border-[#F0EDE6] flex justify-between items-center">
                <p className="text-[#0F172A] font-extrabold text-xl">৳{item.price.toLocaleString()}</p>
                <Link href={`/listings/${item._id}`} className="bg-[#0F172A] hover:bg-[#1E293B] text-white px-4 py-2 rounded-full text-xs font-bold transition">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 pt-6">
        {Array.from({ length: data.totalPages || 1 }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`w-10 h-10 rounded-full text-sm font-bold border transition ${
              page === p
                ? "bg-[#0F172A] text-white border-[#0F172A]"
                : "bg-white text-[#111827] border-[#E5E7EB] hover:border-[#0F172A]"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
