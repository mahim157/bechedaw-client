"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<any>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const loadOrder = async () => {
    const headers = await getAuthHeaders();
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/${id}`, { headers });
    setOrder(res.data);
  };

  useEffect(() => { loadOrder(); }, [id]);

  const markDelivered = async () => {
    const headers = await getAuthHeaders();
    await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/${id}/status`, { status: "delivered" }, { headers });
    toast.success("Order marked as delivered!");
    loadOrder();
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const headers = await getAuthHeaders();
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/reviews`, { orderId: id, rating, comment }, { headers });
      toast.success("Review submitted!");
      setComment("");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Could not submit review");
    }
  };

  if (!order) return <div className="p-12 text-center">Loading order...</div>;

  return (
    <div className="max-w-3xl mx-auto p-8 my-8 bg-white rounded-3xl border border-[#E5E7EB] space-y-6">
      <div className="flex justify-between items-start border-b border-[#F0EDE6] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#14281D]">{order.listingId?.title}</h1>
          <p className="text-xs text-[#6B7280]">Order ID: {order._id}</p>
        </div>
        <button onClick={() => window.print()} className="border border-[#E5E7EB] px-4 py-2 rounded-full text-xs font-bold hover:bg-[#F4F2EC]">
          Print Receipt
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm text-[#52605A]">
        <p><strong>Amount:</strong> ৳{order.amount}</p>
        <p><strong>Payment Status:</strong> {order.paymentStatus}</p>
        <p><strong>Order Status:</strong> {order.status}</p>
        <p><strong>Seller:</strong> {order.sellerId?.businessName || order.sellerId?.name}</p>
        <p className="col-span-2"><strong>Shipping Address:</strong> {order.shippingAddress}</p>
      </div>

      {order.status === "shipped" && (
        <button onClick={markDelivered} className="bg-[#0F172A] text-white px-6 py-3 rounded-full font-bold text-sm">
          Mark as Delivered
        </button>
      )}

      {order.status === "delivered" && (
        <form onSubmit={submitReview} className="border-t border-[#F0EDE6] pt-6 space-y-3">
          <h3 className="font-bold text-lg text-[#14281D]">Leave a Seller Review</h3>
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="bg-[#F9FAFB] border border-[#E5E7EB] p-2.5 rounded-xl">
            {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
          </select>
          <textarea required placeholder="Share your experience..." value={comment} onChange={(e) => setComment(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
          <button className="bg-[#0F172A] text-white px-6 py-3 rounded-full font-bold text-sm">Submit Review</button>
        </form>
      )}
    </div>
  );
}
