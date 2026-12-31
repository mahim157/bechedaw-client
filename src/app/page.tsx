"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import toast from "react-hot-toast";
import {
  ShoppingBag,
  ArrowRight,
  Monitor,
  Shirt,
  Home,
  BookOpen,
  Trophy,
  LayoutGrid,
  Heart,
  ShieldCheck,
  Truck,
  Users,
  Recycle,
  PackageOpen,
} from "lucide-react";

interface Listing {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  condition: string;
  isFeatured?: boolean;
  location: string;
  category?: { name: string; slug?: string };
  categoryId?: { name: string; slug?: string } | string;
}

const getApiBaseUrl = (): string => {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(
    /\/+$/,
    ""
  );
};

export default function HomePage() {
  const [products, setProducts] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      try {
        const apiUrl = getApiBaseUrl();
        const query =
          selectedCategory === "all"
            ? "limit=8"
            : `category=${encodeURIComponent(selectedCategory)}&limit=8`;

        const res = await fetch(`${apiUrl}/api/listings?${query}&_t=${Date.now()}`, {
          cache: "no-store",
          credentials: "include",
        });
        const data = await res.json();
        const items = data?.data || data?.listings || (Array.isArray(data) ? data : []);
        const sortedItems = [...items].sort(
          (a: Listing, b: Listing) =>
            Number(Boolean(b?.isFeatured)) - Number(Boolean(a?.isFeatured))
        );
        setProducts(sortedItems.slice(0, 8));
      } catch (error) {
        console.error("Failed to fetch listings from server:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, [selectedCategory]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const apiUrl = getApiBaseUrl();
        const headers = await getAuthHeaders();
        const res = await axios.get(`${apiUrl}/api/users/me?_t=${Date.now()}`, {
          headers,
          withCredentials: true,
        });
        const items = Array.isArray(res.data?.wishlist) ? res.data.wishlist : [];
        const ids = items
          .map((entry: any) => (typeof entry === "string" ? entry : entry?._id))
          .filter(Boolean)
          .map(String);
        if (active) setWishlist(ids);
      } catch {
        if (active) setWishlist([]);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const toggleWishlist = async (id: string) => {
    const alreadySaved = wishlist.includes(id);
    setWishlist((prev) =>
      alreadySaved ? prev.filter((item) => item !== id) : [...prev, id]
    );

    try {
      const apiUrl = getApiBaseUrl();
      const headers = await getAuthHeaders();
      const res = await axios.post(
        `${apiUrl}/api/users/wishlist/${id}`,
        {},
        { headers, withCredentials: true }
      );
      const isAdded = Boolean(res.data?.added);
      setWishlist((prev) =>
        isAdded
          ? Array.from(new Set([...prev, id]))
          : prev.filter((item) => item !== id)
      );
      toast.success(isAdded ? "Added to Wishlist" : "Removed from Wishlist");
    } catch (err: any) {
      setWishlist((prev) =>
        alreadySaved
          ? Array.from(new Set([...prev, id]))
          : prev.filter((item) => item !== id)
      );
      const status = err?.response?.status;
      const msg = err?.response?.data?.message;
      toast.error(
        status === 401 || status === 403
          ? msg || "Please login to save to wishlist"
          : msg || "Could not update wishlist"
      );
    }
  };

  const quickCategories = [
    { name: "All Items", slug: "all", icon: LayoutGrid },
    { name: "Electronics", slug: "electronics", icon: Monitor },
    { name: "Fashion", slug: "fashion", icon: Shirt },
    { name: "Home & Living", slug: "furniture", icon: Home },
    { name: "Books", slug: "books", icon: BookOpen },
    { name: "Sports", slug: "sports", icon: Trophy },
  ];

  return (
    <main className="min-h-screen bg-[#F9FAFB]">
      {/* Clean Modern Hero Section */}
      <section className="bg-gradient-to-br from-white via-[#F9FAFB] to-[#FEF9EC]/60 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & Buttons */}
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FEF9EC] text-[#926F14] border border-[#F3E2B3]">
                <Recycle className="w-3.5 h-3.5 text-[#C59B27]" />
                Second-Hand Marketplace
              </span>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.15] tracking-tight">
                Give Pre-Loved Products{" "}
                <span className="block text-[#C59B27] underline decoration-[#C59B27]/40 decoration-4 underline-offset-8 mt-1">
                  a New Home
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-md pt-1">
                Buy and sell quality used products easily, save money, and trade safely with verified local sellers.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/listings"
                  className="px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold border-b-2 border-[#C59B27] transition inline-flex items-center gap-2 shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C59B27]" />
                  Browse Products
                  <ArrowRight className="w-4 h-4 text-[#C59B27]" />
                </Link>
                <Link
                  href="/register"
                  className="px-6 py-3 rounded-xl bg-white hover:bg-[#FEF9EC]/60 text-[#0F172A] text-sm font-semibold border border-gray-300 hover:border-[#C59B27] transition"
                >
                  Start Selling
                </Link>
              </div>
            </div>

            {/* Right Clean Tech Showcase Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden bg-white border border-gray-200 shadow-lg p-3">
                <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden bg-[#0F172A]">
                  <img
                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"
                    alt="Pre-Owned Electronics and Gadgets"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0F172A]/40 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Live Category Filter Bar */}
          <div className="mt-10 bg-white rounded-2xl border border-gray-200 shadow-sm p-3 sm:p-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 items-center">
              {quickCategories.map((cat) => {
                const IconComponent = cat.icon;
                const isActive = selectedCategory === cat.slug;

                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`flex flex-col items-center justify-center py-3 px-2 rounded-xl transition cursor-pointer ${
                      isActive
                        ? "bg-[#0F172A] text-white shadow-sm border border-[#C59B27]"
                        : "hover:bg-[#FEF9EC] text-[#0F172A] hover:text-[#926F14]"
                    }`}
                  >
                    <IconComponent
                      className={`w-5 h-5 mb-1.5 transition ${
                        isActive ? "text-[#C59B27]" : "text-[#0F172A]"
                      }`}
                    />
                    <span className="text-xs font-semibold text-center">{cat.name}</span>
                  </button>
                );
              })}

              <Link
                href="/categories"
                className="col-span-2 sm:col-span-4 lg:col-span-1 flex items-center justify-center gap-1.5 py-3.5 px-4 rounded-xl bg-[#F9FAFB] hover:bg-[#0F172A] text-[#0F172A] hover:text-white border border-gray-200 text-xs font-bold transition"
              >
                All Categories <ArrowRight className="w-3.5 h-3.5 text-[#C59B27]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Popular Products Section (100% Server-Driven) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="flex items-end justify-between">
          <div className="flex items-start gap-3">
            <span className="w-1 h-10 rounded-full bg-[#C59B27] mt-0.5" />
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] capitalize">
                {selectedCategory === "all"
                  ? "Popular Products"
                  : `${selectedCategory.replace("-", " ")} Products`}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                Showing live approved items from our marketplace
              </p>
            </div>
          </div>
          <Link
            href="/listings"
            className="text-xs sm:text-sm font-bold text-[#926F14] hover:text-[#0F172A] transition"
          >
            View All Products →
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-white rounded-2xl border border-gray-200 p-4 animate-pulse space-y-3">
                <div className="h-44 bg-gray-200 rounded-xl w-full" />
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-9 bg-gray-200 rounded w-full" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <PackageOpen className="w-10 h-10 text-[#C59B27] mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#0F172A]">
              No Products Found in This Category
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-md mx-auto">
              Try another category tab above or check all available listings on the browse page.
            </p>
            {selectedCategory !== "all" ? (
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className="inline-block mt-4 px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-semibold border border-[#C59B27]"
              >
                Show All Products
              </button>
            ) : (
              <Link
                href="/listings"
                className="inline-block mt-4 px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-semibold border border-[#C59B27]"
              >
                Browse All Listings
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((item) => {
              const isLiked = wishlist.includes(item._id);

              return (
                <div
                  key={item._id}
                  className="bg-white rounded-2xl border border-gray-200 hover:border-[#C59B27] shadow-sm hover:shadow-md transition p-3.5 flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gray-100">
                      <img
                        src={
                          item.images?.[0] ||
                          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
                        }
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      {item.isFeatured && (
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md text-[11px] font-extrabold bg-[#0F172A] text-[#C59B27] border border-[#C59B27]">
                          Featured
                        </span>
                      )}
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-md text-[11px] font-bold capitalize bg-[#FEF9EC] text-[#926F14] border border-[#F3E2B3]">
                        {item.condition || "Used"}
                      </span>
                    </div>

                    <div className="pt-3.5">
                      <Link href={`/listings/${item._id}`}>
                        <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#C59B27] transition line-clamp-1">
                          {item.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                        {item.location}
                      </p>
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-base font-extrabold text-[#0F172A]">
                          ৳ {item.price?.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-4 pt-2 border-t border-gray-100">
                    <Link
                      href={`/listings/${item._id}`}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold text-center border border-[#C59B27]/60 transition"
                    >
                      View Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item._id)}
                      aria-label="Save item"
                      className={`p-2.5 rounded-xl border transition ${
                        isLiked
                          ? "bg-[#FEF9EC] border-[#C59B27] text-[#C59B27]"
                          : "bg-white border-gray-200 text-gray-500 hover:border-[#C59B27]"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? "fill-[#C59B27]" : ""}`} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom 4-Column Trust Feature Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#FEF9EC] text-[#C59B27] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0F172A]">বাই পেমেন্ট স্কিপড</h4>
              <p className="text-xs text-gray-500">Safe & quick checkout flow</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#FEF9EC] text-[#C59B27] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0F172A]">Fast Delivery</h4>
              <p className="text-xs text-gray-500">Across Bangladesh</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#FEF9EC] text-[#C59B27] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0F172A]">Trusted Community</h4>
              <p className="text-xs text-gray-500">Buy with confidence</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#FEF9EC] text-[#C59B27] flex items-center justify-center shrink-0">
              <Recycle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0F172A]">Smart Reuse</h4>
              <p className="text-xs text-gray-500">Save money & value</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}