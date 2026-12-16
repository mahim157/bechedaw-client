"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import DashboardShell from "@/components/DashboardShell";

const userNav = [
  { label: "Overview & Orders", href: "/dashboard/user" },
  { label: "My Wishlist", href: "/dashboard/user/wishlist" },
  { label: "My Reviews", href: "/dashboard/user/reviews" },
  { label: "Profile Settings", href: "/dashboard/user/profile" },
];

export default function MyReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    getAuthHeaders().then((headers) =>
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/reviews/my`, { headers }).then((res) => setReviews(res.data))
    ).catch(() => {});
  }, []);

  return (
    <DashboardShell roleTitle="Buyer Dashboard" items={userNav}>
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
        <h1 className="text-2xl font-extrabold text-[#14281D]">My Submitted Reviews ({reviews.length})</h1>
        {reviews.map((r) => (
          <div key={r._id} className="border border-[#E5E7EB] p-4 rounded-2xl">
            <p className="font-bold text-[#14281D]">{r.listingId?.title} — {"★".repeat(r.rating)}</p>
            <p className="text-sm text-[#52605A] mt-1">{r.comment}</p>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
