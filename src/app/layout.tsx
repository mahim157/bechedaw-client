import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BechedawAssistant from "@/components/BechedawAssistant";
import { Toaster } from "react-hot-toast";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: "Bechedaw.com | Buy & Sell Pre-Owned Goods Safely",
  description: "A trusted community marketplace to buy and sell quality second-hand products safely.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans bg-[#F9FAFB] text-[#111827] min-h-screen flex flex-col selection:bg-[#FEF9EC] selection:text-[#926F14]">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#0F172A",
              color: "#FFFFFF",
              border: "1px solid #C59B27",
              borderRadius: "12px",
              padding: "12px 16px",
              fontSize: "14px",
            },
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BechedawAssistant />
      </body>
    </html>
  );
}