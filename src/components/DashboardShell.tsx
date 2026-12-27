"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";

interface NavItem {
  label: string;
  href: string;
}

interface SessionUser {
  name?: string | null;
  email?: string | null;
}

interface SessionData {
  user?: SessionUser | null;
}

export default function DashboardShell({
  roleTitle,
  items,
  children,
}: {
  roleTitle: string;
  items: NavItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { data: rawSession, isPending } = authClient.useSession();
  const session = rawSession as SessionData | null | undefined;

  if (isPending) {
    return <div className="p-16 text-center text-[#52605A] font-medium">Loading workspace...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row gap-8">
      <aside className="w-full md:w-64 shrink-0">
        <div className="bg-white rounded-3xl border border-[#E5E7EB] p-5 space-y-5 sticky top-28">
          <div className="border-b border-[#F0EDE6] pb-4">
            <span className="inline-block px-2.5 py-1 rounded-full bg-[#FEF9EC] text-[#0F172A] text-[11px] font-bold uppercase tracking-wider">
              {roleTitle}
            </span>
            <p className="font-bold text-[#111827] truncate mt-2">
              {session?.user?.name || "Member"}
            </p>
            <p className="text-xs text-[#6B7280] truncate">{session?.user?.email || ""}</p>
          </div>
          <nav className="space-y-1">
            {items.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
                    active
                      ? "bg-[#0F172A] text-white"
                      : "text-[#52605A] hover:bg-[#F4F2EC] hover:text-[#0F172A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}