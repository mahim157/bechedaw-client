"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import { ShoppingBag, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Subscribed! You will receive our latest marketplace updates.");
  };

  return (
    <footer className="bg-[#0F172A] text-gray-300 border-t border-[#C59B27]/40 pt-16 pb-10 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-gray-800">
        <div className="md:col-span-4 space-y-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#1E293B] border border-[#C59B27] text-[#C59B27] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="text-2xl font-extrabold text-white tracking-tight">
              Bechedaw<span className="text-[#C59B27]">.com</span>
            </span>
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
            A trusted community marketplace to buy and sell pre-owned goods safely with verified sellers, reviewed listings, and secure online payments.
          </p>
          <div className="space-y-1.5 text-xs text-gray-400 pt-1">
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#C59B27]" /> support@bechedaw.com
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#C59B27]" /> +880 1700-000000
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#C59B27]" /> Dhaka, Bangladesh
            </p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-2.5 text-sm">
          <h4 className="font-bold text-[#FCD34D] uppercase tracking-wider text-xs mb-4">Quick Links</h4>
          <Link href="/" className="block text-gray-400 hover:text-[#C59B27] transition">Home</Link>
          <Link href="/listings" className="block text-gray-400 hover:text-[#C59B27] transition">Browse Listings</Link>
          <Link href="/categories" className="block text-gray-400 hover:text-[#C59B27] transition">Categories</Link>
          <Link href="/become-seller" className="block text-gray-400 hover:text-[#C59B27] transition">Become a Seller</Link>
        </div>

        <div className="md:col-span-2 space-y-2.5 text-sm">
          <h4 className="font-bold text-[#FCD34D] uppercase tracking-wider text-xs mb-4">Support & Info</h4>
          <Link href="/about" className="block text-gray-400 hover:text-[#C59B27] transition">About Us</Link>
          <Link href="/contact" className="block text-gray-400 hover:text-[#C59B27] transition">Contact Us</Link>
          <Link href="/about#terms" className="block text-gray-400 hover:text-[#C59B27] transition">Terms & Rules</Link>
        </div>

        <div className="md:col-span-4 space-y-3">
          <h4 className="font-bold text-[#FCD34D] uppercase tracking-wider text-xs">Weekly Deals & Updates</h4>
          <p className="text-xs text-gray-400 leading-relaxed">
            Subscribe to get updates on newly approved items and trusted local sellers.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2 pt-1">
            <input
              required
              type="email"
              placeholder="Enter your email address"
              className="bg-[#1E293B] border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-gray-400 w-full focus:outline-none focus:border-[#C59B27]"
            />
            <button
              type="submit"
              className="bg-[#C59B27] hover:bg-[#B0881E] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition shrink-0 flex items-center gap-1"
            >
              Join <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
        <p>&copy; {new Date().getFullYear()} Bechedaw.com &mdash; Safe Pre-Owned Marketplace.</p>
        <div className="flex items-center gap-4">
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            aria-label="X"
            className="w-8 h-8 rounded-lg bg-[#1E293B] hover:bg-[#C59B27] text-white flex items-center justify-center transition"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="w-8 h-8 rounded-lg bg-[#1E293B] hover:bg-[#C59B27] text-white font-bold flex items-center justify-center transition"
          >
            f
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-8 h-8 rounded-lg bg-[#1E293B] hover:bg-[#C59B27] text-white font-bold flex items-center justify-center transition"
          >
            in
          </a>
        </div>
      </div>
    </footer>
  );
}