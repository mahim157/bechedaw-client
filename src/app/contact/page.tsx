"use client";
import toast from "react-hot-toast";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! Our support team will contact you shortly.");
  };

  return (
    <div className="max-w-xl mx-auto p-8 my-12 bg-white rounded-3xl border border-[#E5E7EB] space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#C59B27]">Concierge Help</p>
        <h1 className="text-3xl font-extrabold text-[#14281D] mt-1">Contact Support</h1>
      </div>
      <p className="text-sm text-[#687770]">Have questions about an order, seller verification, or listing? Reach out below.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input required placeholder="Your Name" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl focus:outline-none focus:border-[#C59B27]" />
        <input required type="email" placeholder="Your Email" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl focus:outline-none focus:border-[#C59B27]" />
        <textarea required rows={4} placeholder="How can we help?" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl focus:outline-none focus:border-[#C59B27]" />
        <button className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white py-3.5 rounded-full font-bold transition">Send Message</button>
      </form>
    </div>
  );
}
