"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { getAuthHeaders } from "@/lib/auth-client";
import DashboardShell from "@/components/DashboardShell";
import toast from "react-hot-toast";

interface SellerListing {
  _id: string;
  title: string;
  price: number;
  status: string;
  views?: number;
  isFeatured?: boolean;
}

interface SellerStats {
  sales?: {
    totalOrders?: number;
    totalRevenue?: number;
  };
}

interface SellerUser {
  _id: string;
  sellerStatus?: string;
}

const sellerNav = [
  { label: "Overview & My Listings", href: "/dashboard/seller" },
  { label: "Create Listing", href: "/dashboard/seller/listings/create" },
  { label: "My Sales (Orders)", href: "/dashboard/seller/sales" },
  { label: "My Purchases", href: "/dashboard/seller/purchases" },
  { label: "Business Profile", href: "/dashboard/seller/profile" },
];

export default function SellerDashboard() {
  const [listings, setListings] = useState<SellerListing[]>([]);
  const [stats, setStats] = useState<SellerStats | null>(null);
  const [me, setMe] = useState<SellerUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [listingToDelete, setListingToDelete] = useState<SellerListing | null>(null);
  const [deleting, setDeleting] = useState<boolean>(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const headers = await getAuthHeaders();
      const cacheBust = `_t=${Date.now()}`;

      const uRes = await axios.get(`${apiUrl}/api/users/me?${cacheBust}`, {
        headers,
      });
      setMe(uRes.data);

      if (uRes.data?.sellerStatus === "approved") {
        const [lRes, sRes] = await Promise.all([
          axios.get(`${apiUrl}/api/seller/listings?${cacheBust}`, { headers }),
          axios.get(`${apiUrl}/api/analytics/seller?${cacheBust}`, { headers }),
        ]);

        const rawListings: SellerListing[] = Array.isArray(lRes.data)
          ? lRes.data
          : lRes.data?.data || lRes.data?.listings || [];

        const sortedListings = [...rawListings].sort(
          (a, b) => Number(Boolean(b?.isFeatured)) - Number(Boolean(a?.isFeatured))
        );

        setListings(sortedListings);
        setStats(sRes.data || null);
      } else {
        setListings([]);
      }
    } catch (error) {
      console.error("Failed to load seller dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const confirmDeleteListing = async () => {
    if (!listingToDelete?._id) return;
    setDeleting(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const headers = await getAuthHeaders();
      await axios.delete(`${apiUrl}/api/listings/${listingToDelete._id}`, { headers });
      toast.success("Listing deleted");
      setListingToDelete(null);
      loadData();
    } catch (error) {
      console.error("Failed to delete listing:", error);
      toast.error("Failed to delete listing");
    } finally {
      setDeleting(false);
    }
  };

  if (me && me.sellerStatus !== "approved") {
    return (
      <div className="max-w-xl mx-auto my-20 bg-white p-8 rounded-3xl border border-[#E5E7EB] text-center space-y-3">
        <h1 className="text-2xl font-extrabold text-amber-700">
          Seller Account Status: {me.sellerStatus || "Pending"}
        </h1>
        <p className="text-[#687770]">
          Your seller account is awaiting Admin approval before you can create or manage listings.
        </p>
      </div>
    );
  }

  const featuredCount = listings.filter((item) => Boolean(item.isFeatured)).length;

  return (
    <DashboardShell roleTitle="Seller Dashboard" items={sellerNav}>
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] font-bold uppercase">Total Listings</p>
            <p className="text-3xl font-extrabold text-[#14281D] mt-1">{listings.length}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] font-bold uppercase">Featured Listings</p>
            <p className="text-3xl font-extrabold text-[#926F14] mt-1">{featuredCount}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] font-bold uppercase">Orders Received</p>
            <p className="text-3xl font-extrabold text-[#14281D] mt-1">
              {stats?.sales?.totalOrders || 0}
            </p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] font-bold uppercase">Total Sales Revenue</p>
            <p className="text-3xl font-extrabold text-[#0F172A] mt-1">
              ৳{(stats?.sales?.totalRevenue || 0).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-extrabold text-[#14281D]">My Listings</h2>
            <Link
              href="/dashboard/seller/listings/create"
              className="bg-[#0F172A] text-white px-5 py-2.5 rounded-full text-xs font-bold"
            >
              + Create Listing
            </Link>
          </div>

          {loading ? (
            <p className="text-sm text-[#687770]">Loading your listings...</p>
          ) : listings.length === 0 ? (
            <p className="text-sm text-[#687770]">No listings found yet.</p>
          ) : (
            listings.map((l) => (
              <div
                key={l._id}
                className={`p-4 rounded-2xl flex flex-wrap justify-between items-center gap-3 border ${
                  l.isFeatured
                    ? "border-[#C59B27] bg-[#FEF9EC]/40"
                    : "border-[#E5E7EB] bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-bold text-[#14281D]">
                      {l.title} — ৳{l.price?.toLocaleString()}
                    </p>
                    {l.isFeatured && (
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-extrabold bg-[#0F172A] text-[#C59B27] border border-[#C59B27]">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#687770] mt-1">
                    Status:{" "}
                    <span className="uppercase font-bold text-[#0F172A]">{l.status}</span> | Views:{" "}
                    {l.views || 0}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/dashboard/seller/listings/${l._id}/edit`}
                    className="border border-[#E5E7EB] bg-white px-3.5 py-1.5 rounded-full text-xs font-bold text-[#14281D]"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => setListingToDelete(l)}
                    className="bg-rose-50 text-rose-700 px-3.5 py-1.5 rounded-full text-xs font-bold hover:bg-rose-100 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {listingToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 backdrop-blur-xs p-4"
          onClick={() => !deleting && setListingToDelete(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white border border-[#E5E7EB] p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 text-xl font-extrabold">
                !
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-[#14281D]">Delete Listing?</h3>
                <p className="text-sm text-[#687770] leading-relaxed">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-[#14281D]">{listingToDelete.title}</span>?
                  This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setListingToDelete(null)}
                className="rounded-full border border-[#E5E7EB] px-4 py-2 text-xs font-bold text-[#14281D] hover:bg-[#F9FAFB] transition disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDeleteListing}
                className="rounded-full bg-rose-600 px-5 py-2 text-xs font-bold text-white hover:bg-rose-700 transition disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}