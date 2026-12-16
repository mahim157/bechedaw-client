import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <div className="max-w-lg mx-auto my-24 text-center px-6 space-y-4">
      <h1 className="text-6xl font-extrabold text-rose-700">403</h1>
      <h2 className="text-2xl font-bold text-[#14281D]">Unauthorized Access</h2>
      <p className="text-[#687770]">You do not have permission to view this workspace or perform this action.</p>
      <Link href="/" className="inline-block bg-[#0F172A] text-white px-7 py-3.5 rounded-full font-bold text-sm">
        Go Back Home
      </Link>
    </div>
  );
}
