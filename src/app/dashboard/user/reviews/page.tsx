"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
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
  const [orders, setOrders] = useState<any[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const loadData = async () => {
    try {
      const headers = await getAuthHeaders();
      const [reviewsRes, ordersRes] = await Promise.all([
        axios.get(`${apiUrl}/api/reviews/my?_t=${Date.now()}`, { headers }),
        axios.get(`${apiUrl}/api/orders/my-purchases?_t=${Date.now()}`, { headers }),
      ]);

      const reviewList = Array.isArray(reviewsRes.data) ? reviewsRes.data : [];
      const orderList = Array.isArray(ordersRes.data) ? ordersRes.data : [];

      setReviews(reviewList);
      setOrders(orderList);

      const reviewedOrderIds = new Set(
        reviewList.map((rev: any) =>
          typeof rev.orderId === "string" ? rev.orderId : rev.orderId?._id
        )
      );

      const firstAvailable = orderList.find(
        (ord: any) => !reviewedOrderIds.has(ord._id)
      );
      setSelectedOrderId(firstAvailable?._id || "");
    } catch {
      setReviews([]);
      setOrders([]);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const reviewedOrderIds = new Set(
    reviews.map((rev: any) =>
      typeof rev.orderId === "string" ? rev.orderId : rev.orderId?._id
    )
  );

  const reviewableOrders = orders.filter(
    (ord: any) => !reviewedOrderIds.has(ord._id)
  );

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderId) {
      return toast.error("Please select an order to review");
    }
    if (!comment.trim()) {
      return toast.error("Please write a review comment");
    }

    setSubmitting(true);
    try {
      const headers = await getAuthHeaders();
      await axios.post(
        `${apiUrl}/api/reviews`,
        {
          orderId: selectedOrderId,
          rating: Number(rating),
          comment: comment.trim(),
        },
        { headers }
      );
      toast.success("Review submitted successfully");
      setComment("");
      setRating(5);
      await loadData();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Could not submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardShell roleTitle="Buyer Dashboard" items={userNav}>
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
          <h2 className="text-xl font-extrabold text-[#14281D]">Write a Review</h2>

          {reviewableOrders.length === 0 ? (
            <p className="text-sm text-[#52605A]">
              No eligible orders available to review right now.
            </p>
          ) : (
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#14281D] mb-1">
                  Select Order
                </label>
                <select
                  value={selectedOrderId}
                  onChange={(e) => setSelectedOrderId(e.target.value)}
                  className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3 rounded-2xl text-sm"
                >
                  {reviewableOrders.map((ord: any) => (
                    <option key={ord._id} value={ord._id}>
                      {ord.listingId?.title || "Listing"} — ৳
                      {Number(ord.amount || 0).toLocaleString()} ({ord.status})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#14281D] mb-1">
                  Rating
                </label>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3 rounded-2xl text-sm"
                >
                  <option value={5}>5 Stars (★★★★★)</option>
                  <option value={4}>4 Stars (★★★★☆)</option>
                  <option value={3}>3 Stars (★★★☆☆)</option>
                  <option value={2}>2 Stars (★★☆☆☆)</option>
                  <option value={1}>1 Star (★☆☆☆☆)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#14281D] mb-1">
                  Comment
                </label>
                <textarea
                  rows={3}
                  placeholder="Share your experience with this product and seller..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3 rounded-2xl text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-bold transition"
              >
                {submitting ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          )}
        </div>

        <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
          <h1 className="text-2xl font-extrabold text-[#14281D]">
            My Submitted Reviews ({reviews.length})
          </h1>
          {reviews.map((r) => (
            <div key={r._id} className="border border-[#E5E7EB] p-4 rounded-2xl">
              <p className="font-bold text-[#14281D]">
                {r.listingId?.title} — {"★".repeat(r.rating)}
              </p>
              <p className="text-sm text-[#52605A] mt-1">{r.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}