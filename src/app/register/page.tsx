"use client";
import { useState } from "react";
import axios from "axios";
import { authClient, getAuthHeaders } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [role, setRole] = useState("user");
  const [businessName, setBusinessName] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [nidOrDocument, setNidOrDocument] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(password)) {
      return toast.error("Password must be 6+ chars with 1 uppercase and 1 lowercase letter.");
    }
    if (role === "seller" && (!businessName.trim() || !nidOrDocument.trim())) {
      return toast.error("Please provide Business Name and NID/Document for seller application.");
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({
      email,
      password,
      name,
      profileImage: profileImage || "https://i.ibb.co/4pDNDk1/avatar.png",
      role,
      sellerStatus: role === "seller" ? "pending" : undefined,
      businessName: role === "seller" ? businessName.trim() : "",
      businessDescription: role === "seller" ? businessDescription.trim() : ""
    } as any);

    if (error) {
      setLoading(false);
      return toast.error(error.message || "Registration failed");
    }

    if (role === "seller") {
      try {
        const headers = await getAuthHeaders();
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/seller-applications`,
          {
            businessName: businessName.trim(),
            businessDescription: businessDescription.trim() || `${businessName.trim()} store on Bechedaw.com`,
            nidOrDocument: nidOrDocument.trim()
          },
          { headers }
        );
      } catch (appErr: any) {
        console.error("Seller application submit error:", appErr?.response?.data || appErr);
      }
    }

    setLoading(false);
    toast.success(
      role === "seller"
        ? "Account created & seller application sent for admin approval!"
        : "Account created successfully!"
    );
    router.push("/");
  };

  return (
    <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-3xl border border-[#E5E7EB] shadow-xs">
      <h1 className="text-2xl font-extrabold text-[#14281D] mb-2 text-center">Join Bechedaw.com</h1>
      <p className="text-xs text-[#687770] text-center mb-6">Start buying and selling verified pre-owned goods</p>
      <form onSubmit={handleRegister} className="space-y-4">
        <input required placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input type="email" required placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input placeholder="Profile Image URL (optional)" value={profileImage} onChange={(e) => setProfileImage(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input type="password" required placeholder="Password (Min 6 chars, Upper & Lower)" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl">
          <option value="user">I want to Buy (Buyer Account)</option>
          <option value="seller">I want to Sell (Requires Admin Approval)</option>
        </select>

        {role === "seller" && (
          <div className="space-y-3 pt-1">
            <input
              required
              placeholder="Business / Shop Name"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl"
            />
            <input
              required
              placeholder="NID / Trade License / Document No."
              value={nidOrDocument}
              onChange={(e) => setNidOrDocument(e.target.value)}
              className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl"
            />
            <textarea
              rows={2}
              placeholder="Short Business Description (optional)"
              value={businessDescription}
              onChange={(e) => setBusinessDescription(e.target.value)}
              className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl"
            />
          </div>
        )}

        <button disabled={loading} className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white py-3.5 rounded-full font-bold transition">
          {loading ? "Creating Account..." : "Create Account"}
        </button>
      </form>
      <p className="text-center text-sm text-[#687770] mt-5">
        Already registered? <Link href="/login" className="text-[#0F172A] font-bold hover:underline">Sign In</Link>
      </p>
    </div>
  );
}