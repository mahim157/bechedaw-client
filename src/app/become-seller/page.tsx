"use client";
import { useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function BecomeSellerPage() {
  const [businessName, setBusinessName] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [nidOrDocument, setNidOrDocument] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const headers = await getAuthHeaders();
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/seller-applications`,
        { businessName, businessDescription, nidOrDocument },
        { headers }
      );
      toast.success("Seller application submitted! Awaiting Admin review.");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Please login first to apply");
    }
  };

  return (
    <div className="max-w-xl mx-auto my-12 bg-white p-8 rounded-3xl border border-[#E5E7EB] space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#C59B27]">Seller Verification</p>
        <h1 className="text-2xl font-extrabold text-[#14281D] mt-1">Apply to Become a Verified Seller</h1>
      </div>
      <p className="text-sm text-[#687770]">Submit your shop details and NID/document link for admin verification.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input required placeholder="Business / Shop Name" value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <textarea required placeholder="Business Description" value={businessDescription} onChange={(e) => setBusinessDescription(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input required placeholder="NID Number or Document URL" value={nidOrDocument} onChange={(e) => setNidOrDocument(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <button className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white py-3.5 rounded-full font-bold transition">Submit Application</button>
      </form>
    </div>
  );
}
