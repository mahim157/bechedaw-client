"use client";
import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  User,
  LayoutDashboard,
  LogOut,
  Package,
  ChevronDown,
  Heart,
  Star,
  Store,
  Users,
  ClipboardList,
} from "lucide-react";

export default function Navbar() {
  const { data: sessionData } = (authClient as any).useSession();
  const session: any = sessionData;
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleLogout = async () => {
    await (authClient as any).signOut();
    setDropdownOpen(false);
    setMobileOpen(false);
    router.push("/login");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/listings?search=${encodeURIComponent(searchTerm)}`);
  };

  const role = session?.user?.role || "user";

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Listings", href: "/listings" },
    { name: "Categories", href: "/categories" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  // Role-based clean, distinct menu items
  const roleMenuItems =
    role === "admin"
      ? [
          { label: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
          { label: "Manage Listings", href: "/dashboard/admin/listings", icon: Package },
          { label: "Manage Orders", href: "/dashboard/admin/orders", icon: ClipboardList },
          { label: "Manage Users", href: "/dashboard/admin/users", icon: Users },
        ]
      : role === "seller"
      ? [
          { label: "Dashboard", href: "/dashboard/seller", icon: LayoutDashboard },
          { label: "My Listings", href: "/dashboard/seller/listings", icon: Package },
          { label: "My Sales", href: "/dashboard/seller/sales", icon: Store },
          { label: "My Purchases", href: "/dashboard/seller/purchases", icon: ShoppingBag },
          { label: "Profile Settings", href: "/dashboard/seller/profile", icon: User },
        ]
      : [
          { label: "Dashboard", href: "/dashboard/user", icon: LayoutDashboard },
          { label: "My Wishlist", href: "/dashboard/user/wishlist", icon: Heart },
          { label: "My Reviews", href: "/dashboard/user/reviews", icon: Star },
          { label: "Profile Settings", href: "/dashboard/user/profile", icon: User },
        ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-[#0F172A] border border-[#C59B27] text-[#C59B27] flex items-center justify-center shadow-sm group-hover:bg-[#1E293B] transition-colors">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-[#0F172A] leading-none">
              Bechedaw<span className="text-[#C59B27]">.com</span>
            </span>
            <span className="text-[10px] font-semibold tracking-wider uppercase text-gray-500 mt-1">
              Buy & Sell Safely
            </span>
          </div>
        </Link>

        <form
          onSubmit={handleSearch}
          className="hidden lg:flex items-center flex-1 max-w-md bg-[#F9FAFB] border border-gray-300 focus-within:border-[#C59B27] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#FEF9EC] rounded-xl px-4 py-2.5 transition-all"
        >
          <Search className="w-4 h-4 text-gray-400 mr-2.5 shrink-0" />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products, brands, or categories..."
            className="bg-transparent text-sm w-full text-[#111827] placeholder:text-gray-400 focus:outline-none"
          />
        </form>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
          {navLinks.map((link, idx) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={`${link.href}-${link.name}-${idx}`}
                href={link.href}
                className={`transition-colors py-1 ${
                  isActive
                    ? "text-[#0F172A] border-b-2 border-[#C59B27]"
                    : "text-gray-600 hover:text-[#C59B27]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3 relative shrink-0">
          {session?.user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2.5 bg-[#F9FAFB] border border-gray-200 rounded-full p-1.5 pr-3.5 hover:border-[#C59B27] transition"
              >
                <img
                  src={session.user.profileImage || "https://i.ibb.co/4pDNDk1/avatar.png"}
                  alt={session.user.name || "User"}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-[#C59B27]"
                />
                <span className="text-sm font-semibold text-[#111827] max-w-[110px] truncate">
                  {session.user.name}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-2 text-sm z-50">
                  <div className="px-4 py-2 border-b border-gray-100 mb-1">
                    <p className="text-xs text-[#926F14] font-semibold uppercase">{role} Account</p>
                    <p className="font-bold text-[#0F172A] truncate">{session.user.email}</p>
                  </div>

                  {roleMenuItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isItemActive = pathname === item.href;
                    return (
                      <Link
                        key={`${item.href}-${item.label}-${idx}`}
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        className={`flex items-center gap-2.5 px-4 py-2.5 transition-colors ${
                          isItemActive
                            ? "bg-[#FEF9EC] text-[#926F14] font-semibold"
                            : "text-gray-700 hover:bg-[#FEF9EC] hover:text-[#926F14]"
                        }`}
                      >
                        <Icon className="w-4 h-4 text-[#C59B27]" /> {item.label}
                      </Link>
                    );
                  })}

                  <div className="my-1 border-t border-gray-100" />
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-red-600 hover:bg-red-50 font-medium"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-[#0F172A] hover:text-[#C59B27] transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-5 py-2.5 rounded-xl bg-[#0F172A] text-white border border-[#C59B27] text-sm font-semibold hover:bg-[#1E293B] transition shadow-sm"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2.5 rounded-xl bg-white border border-gray-200 text-[#0F172A]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-5 space-y-4 text-sm shadow-lg">
          <form
            onSubmit={handleSearch}
            className="flex items-center bg-[#F9FAFB] border border-gray-300 rounded-xl px-4 py-2"
          >
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search items..."
              className="bg-transparent text-sm w-full focus:outline-none"
            />
          </form>
          <div className="space-y-2">
            {navLinks.map((link, idx) => (
              <Link
                key={`${link.href}-${link.name}-${idx}`}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 font-semibold text-[#111827] hover:text-[#C59B27]"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4">
            {session?.user ? (
              <div className="space-y-1.5">
                <p className="text-xs text-[#926F14] font-semibold uppercase mb-2">{role} Account</p>
                {roleMenuItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={`${item.href}-${item.label}-${idx}`}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 py-2 font-semibold text-[#0F172A] hover:text-[#C59B27]"
                    >
                      <Icon className="w-4 h-4 text-[#C59B27]" /> {item.label}
                    </Link>
                  );
                })}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2.5 py-2 text-red-600 font-semibold mt-2"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-3">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 border border-gray-300 text-[#0F172A] rounded-xl font-semibold"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 bg-[#0F172A] text-white border border-[#C59B27] rounded-xl font-semibold"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}