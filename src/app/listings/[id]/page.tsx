"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { Heart } from "lucide-react";

export default function ListingDetailsPage() {
  const { id } = useParams();
  const [listing, setListing] = useState<any>(null);
  const [address, setAddress] = useState("");
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/listings/${id}`).then((res) => setListing(res.data)).catch(() => {});
  }, [id]);

  const toggleWishlist = async () => {
    try {
      const headers = await getAuthHeaders();
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/users/wishlist/${id}`, {}, { headers });
      toast.success(res.data.added ? "Added to Wishlist" : "Removed from Wishlist");
    } catch {
      toast.error("Please login to save to wishlist");
    }
  };

  const handleBuyNow = async () => {
    if (!address) return toast.error("Please enter shipping address");
    setBuying(true);
    try {
      const headers = await getAuthHeaders();
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/orders/checkout`,
        { listingId: listing._id, shippingAddress: address },
        { headers }
      );
      if (res.data.url) window.location.href = res.data.url;
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Please login first to buy");
    } finally {
      setBuying(false);
    }
  };

  if (!listing) return <div className="p-16 text-center text-[#52605A]">Loading listing details...</div>;

  return (
    <div className="max-w-5xl mx-auto p-8 my-10 bg-white rounded-3xl border border-[#E5E7EB] grid grid-cols-1 md:grid-cols-2 gap-8">
      <img src={listing.images?.[0] || "https://placehold.co/600x400"} alt={listing.title} className="w-full h-96 object-cover rounded-2xl" />
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="bg-[#E8F3EC] text-[#0F172A] px-3 py-1 rounded-full text-xs font-bold uppercase">{listing.condition}</span>
          <button onClick={toggleWishlist} className="flex items-center gap-1.5 text-sm text-rose-700 border border-rose-200 px-3.5 py-1.5 rounded-full hover:bg-rose-50">
            <Heart className="w-4 h-4" /> Save
          </button>
        </div>
        <h1 className="text-3xl font-extrabold text-[#14281D]">{listing.title}</h1>
        <p className="text-3xl font-extrabold text-[#0F172A]">৳{listing.price.toLocaleString()}</p>
        <p className="text-[#52605A] leading-relaxed">{listing.description}</p>
        <div className="text-sm text-[#687770] border-t border-[#F0EDE6] pt-4 space-y-1.5">
          <p><strong>Category:</strong> {listing.categoryId?.name}</p>
          <p><strong>Location:</strong> {listing.location}</p>
          <p><strong>Seller:</strong> {listing.sellerId?.businessName || listing.sellerId?.name}</p>
          <p><strong>Views:</strong> {listing.views}</p>
        </div>
        {listing.status !== "sold" ? (
          <div className="pt-4 space-y-3">
            <input placeholder="Enter your full delivery address..." value={address} onChange={(e) => setAddress(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
            <button onClick={handleBuyNow} disabled={buying} className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white py-3.5 rounded-full font-bold transition">
              {buying ? "Redirecting to Stripe..." : "Buy Now with Stripe"}
            </button>
          </div>
        ) : (
          <div className="bg-rose-50 text-rose-700 p-3.5 rounded-2xl font-bold text-center">Sold Out</div>
        )}
      </div>
    </div>
  );
}
