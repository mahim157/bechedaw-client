"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import DashboardShell from "@/components/DashboardShell";
import toast from "react-hot-toast";

const adminNav = [
  { label: "Analytics Overview", href: "/dashboard/admin" },
  { label: "Manage Users", href: "/dashboard/admin/users" },
  { label: "Manage Sellers", href: "/dashboard/admin/sellers" },
  { label: "Manage Listings", href: "/dashboard/admin/listings" },
  { label: "Manage Categories", href: "/dashboard/admin/categories" },
  { label: "Manage Orders", href: "/dashboard/admin/orders" },
  { label: "Transactions", href: "/dashboard/admin/transactions" },
  { label: "Manage Reviews", href: "/dashboard/admin/reviews" },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);

  const load = async () => {
    const headers = await getAuthHeaders();
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/overview-data`, { headers });
    setUsers(res.data.users);
  };

  useEffect(() => { load(); }, []);

  const updateUser = async (id: string, body: any) => {
    const headers = await getAuthHeaders();
    await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/users/${id}`, body, { headers });
    toast.success("User updated");
    load();
  };

  return (
    <DashboardShell roleTitle="Admin Control Center" items={adminNav}>
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] space-y-4">
        <h1 className="text-2xl font-extrabold text-[#14281D]">Manage Users ({users.length})</h1>
        {users.map((u) => (
          <div key={u._id} className="border border-[#E5E7EB] p-4 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div>
              <p className="font-bold text-[#14281D]">{u.name} ({u.email})</p>
              <p className="text-xs text-[#687770]">Role: {u.role} | Banned: {u.isBanned ? "Yes" : "No"}</p>
            </div>
            <div className="flex gap-2">
              {u.role === "user" && (
                <button onClick={() => updateUser(u._id, { role: "seller", sellerStatus: "approved" })} className="bg-[#0F172A] text-white px-4 py-1.5 rounded-full text-xs font-bold">
                  Promote to Seller
                </button>
              )}
              <button onClick={() => updateUser(u._id, { isBanned: !u.isBanned })} className="bg-rose-700 text-white px-4 py-1.5 rounded-full text-xs font-bold">
                {u.isBanned ? "Unban" : "Ban User"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
