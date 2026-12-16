export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 my-12 bg-white rounded-3xl border border-[#E5E7EB] space-y-5">
      <p className="text-xs font-bold uppercase tracking-widest text-[#C59B27]">Our Mission</p>
      <h1 className="text-3xl font-extrabold text-[#14281D]">About Bechedaw.com</h1>
      <p className="text-[#52605A] leading-relaxed">
        Bechedaw.com is a verified community buy-and-sell marketplace built to replace chaotic, unverified social media buy-and-sell groups with a calm, structured, and trustworthy digital platform.
      </p>
      <p className="text-[#52605A] leading-relaxed">
        Every seller undergoes identity verification, every product listing is moderated by our admin team, and all online transactions are protected through server-verified Stripe payments.
      </p>
    </div>
  );
}
