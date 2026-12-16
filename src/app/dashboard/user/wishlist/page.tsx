"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { getAuthHeaders } from "@/lib/auth-client";
import DashboardShell from "@/components/DashboardShell";

const userNav = [
  { label: "Overview & Orders", href: "/dashboard/user" },
  { label: "My Wishlist", href: "/dashboard/user/wishlist" },
  { label: "My Reviews", href: "/dashboard/user/reviews" },
  { label: "Profile Settings", href: "/dashboard/user/profile" },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<any[]>([]);

  useEffect(() => {
    getAuthHeaders().then((headers) =>
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/users/me`, { headers }).then((res) => setWishlist(res.data.wishlist || []))
    ).catch(() => {});
  }, []);

  return (
    <DashboardShell roleTitle="Buyer Dashboard" items={userNav}>
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
        <h1 className="text-2xl font-extrabold text-[#14281D]">Saved Wishlist ({wishlist.length})</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {wishlist.map((item: any) => (
            <div key={item._id} className="border border-[#E5E7EB] p-4 rounded-2xl flex justify-between items-center">
              <div>
                <p className="font-bold text-[#14281D]">{item.title}</p>
                <p className="text-[#0F172A] font-bold">৳{item.price}</p>
              </div>
              <Link href={`/listings/${item._id}`} className="bg-[#0F172A] text-white px-4 py-2 rounded-full text-xs font-bold">View</Link>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
