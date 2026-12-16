"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { Heart } from "lucide-react";

export default function ListingDetailsPage() {
  const { id } = useParams();
  const listingId = Array.isArray(id) ? id[0] : id;
  const [listing, setListing] = useState<any>(null);
  const [address, setAddress] = useState("");
  const [buying, setBuying] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!listingId) return;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    axios
      .get(`${apiUrl}/api/listings/${listingId}?_t=${Date.now()}`)
      .then((res) => setListing(res.data))
      .catch(() => {});

    (async () => {
      try {
        const headers = await getAuthHeaders();
        const meRes = await axios.get(`${apiUrl}/api/users/me?_t=${Date.now()}`, {
          headers,
        });
        const wishlistItems = Array.isArray(meRes.data?.wishlist)
          ? meRes.data.wishlist
          : [];
        const isAlreadySaved = wishlistItems.some(
          (item: any) => (typeof item === "string" ? item : item?._id) === listingId
        );
        setSaved(isAlreadySaved);
      } catch {
        setSaved(false);
      }
    })();
  }, [listingId]);

  const toggleWishlist = async () => {
    if (!listingId) return;
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const headers = await getAuthHeaders();
      const res = await axios.post(
        `${apiUrl}/api/users/wishlist/${listingId}`,
        {},
        { headers }
      );
      const isAdded = Boolean(res.data?.added);
      setSaved(isAdded);
      toast.success(isAdded ? "Added to Wishlist" : "Removed from Wishlist");
    } catch (err: any) {
      const status = err?.response?.status;
      const serverMsg = err?.response?.data?.message;

      if (status === 401 || status === 403) {
        toast.error(serverMsg || "Please login to save to wishlist");
      } else {
        toast.error(serverMsg || err?.message || "Could not update wishlist");
      }
    }
  };

  const handleBuyNow = async () => {
    if (!address) return toast.error("Please enter shipping address");
    setBuying(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const headers = await getAuthHeaders();
      const res = await axios.post(
        `${apiUrl}/api/orders/checkout`,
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

  if (!listing) {
    return (
      <div className="p-16 text-center text-[#52605A]">
        Loading listing details...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-8 my-10 bg-white rounded-3xl border border-[#E5E7EB] grid grid-cols-1 md:grid-cols-2 gap-8">
      <img
        src={listing.images?.[0] || "https://placehold.co/600x400"}
        alt={listing.title}
        className="w-full h-96 object-cover rounded-2xl"
      />
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="bg-[#E8F3EC] text-[#0F172A] px-3 py-1 rounded-full text-xs font-bold uppercase">
            {listing.condition}
          </span>
          <button
            type="button"
            onClick={toggleWishlist}
            className={`flex items-center gap-1.5 text-sm border px-3.5 py-1.5 rounded-full transition ${
              saved
                ? "bg-rose-50 text-rose-700 border-rose-300 font-bold"
                : "text-rose-700 border-rose-200 hover:bg-rose-50"
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? "fill-rose-600" : ""}`} />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
        <h1 className="text-3xl font-extrabold text-[#14281D]">{listing.title}</h1>
        <p className="text-3xl font-extrabold text-[#0F172A]">
          ৳{listing.price.toLocaleString()}
        </p>
        <p className="text-[#52605A] leading-relaxed">{listing.description}</p>
        <div className="text-sm text-[#687770] border-t border-[#F0EDE6] pt-4 space-y-1.5">
          <p>
            <strong>Category:</strong> {listing.categoryId?.name}
          </p>
          <p>
            <strong>Location:</strong> {listing.location}
          </p>
          <p>
            <strong>Seller:</strong> {listing.sellerId?.businessName || listing.sellerId?.name}
          </p>
          <p>
            <strong>Views:</strong> {listing.views}
          </p>
        </div>
        {listing.status !== "sold" ? (
          <div className="pt-4 space-y-3">
            <input
              placeholder="Enter your full delivery address..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl"
            />
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={buying}
              className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white py-3.5 rounded-full font-bold transition"
            >
              {buying ? "Redirecting to Stripe..." : "Buy Now with Stripe"}
            </button>
          </div>
        ) : (
          <div className="bg-rose-50 text-rose-700 p-3.5 rounded-2xl font-bold text-center">
            Sold Out
          </div>
        )}
      </div>
    </div>
  );
}