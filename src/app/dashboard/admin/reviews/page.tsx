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

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);

  const load = async () => {
    const headers = await getAuthHeaders();
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/overview-data`, { headers });
    setReviews(res.data.reviews);
  };

  useEffect(() => { load(); }, []);

  const removeReview = async (id: string) => {
    const headers = await getAuthHeaders();
    await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/reviews/${id}`, { headers });
    toast.success("Review deleted");
    load();
  };

  return (
    <DashboardShell roleTitle="Admin Control Center" items={adminNav}>
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
        <h1 className="text-2xl font-extrabold text-[#14281D]">Manage Reviews ({reviews.length})</h1>
        {reviews.map((r) => (
          <div key={r._id} className="border border-[#E5E7EB] p-4 rounded-2xl flex justify-between items-center">
            <div>
              <p className="font-bold text-[#14281D]">{r.listingId?.title} — {"★".repeat(r.rating)}</p>
              <p className="text-xs text-[#687770]">&ldquo;{r.comment}&rdquo; — by {r.reviewerId?.name}</p>
            </div>
            <button onClick={() => removeReview(r._id)} className="bg-rose-700 text-white px-4 py-1.5 rounded-full text-xs font-bold">Remove</button>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
