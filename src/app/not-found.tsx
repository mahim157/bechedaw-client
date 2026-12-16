import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto my-24 text-center px-6 space-y-4">
      <h1 className="text-7xl font-extrabold text-[#0F172A]">404</h1>
      <h2 className="text-2xl font-bold text-[#14281D]">Page Not Found</h2>
      <p className="text-[#687770]">The listing or page you are looking for does not exist or has been removed.</p>
      <Link href="/" className="inline-block bg-[#0F172A] text-white px-7 py-3.5 rounded-full font-bold text-sm">
        Return to Homepage
      </Link>
    </div>
  );
}
