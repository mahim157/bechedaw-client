"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);
    if (error) {
      toast.error(error.message || "Invalid credentials");
    } else {
      toast.success("Welcome back to Bechedaw!");
      router.push("/");
    }
  };

  return (
    <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-3xl border border-[#E5E7EB] shadow-xs">
      <h1 className="text-2xl font-extrabold text-[#14281D] mb-2 text-center">Welcome Back</h1>
      <p className="text-xs text-[#687770] text-center mb-6">Sign in to manage your orders and verified listings</p>
      <form onSubmit={handleLogin} className="space-y-4">
        <input type="email" required placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <input type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl" />
        <button disabled={loading} className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white py-3.5 rounded-full font-bold transition">
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
      <p className="text-center text-sm text-[#687770] mt-5">
        New to Bechedaw? <Link href="/register" className="text-[#0F172A] font-bold hover:underline">Create an account</Link>
      </p>
    </div>
  );
}
