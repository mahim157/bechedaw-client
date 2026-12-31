"use client";
import { useState } from "react";
import { Send, X, Sparkles, Loader2, Leaf } from "lucide-react";
import axios from "axios";

export default function BechedawAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hello! I am your Bechedaw Curated Assistant. Ask me to find verified pre-owned items by budget, category, or city." }
  ]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input;
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const apiUrl =
        typeof window !== "undefined"
          ? window.location.origin
          : (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/+$/, "");

      const res = await axios.post(
        `${apiUrl}/api/ai/assistant`,
        { message: userMsg },
        { withCredentials: true }
      );
      setMessages((prev) => [...prev, { role: "bot", text: res.data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "bot", text: "I am momentarily offline. Please ensure the backend server is running and try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open ? (
        <div className="w-80 sm:w-96 bg-[#F9FAFB] rounded-3xl shadow-2xl border border-[#E5E7EB] overflow-hidden flex flex-col h-[470px]">
          <div className="bg-[#0F172A] text-white px-5 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#1E293B] flex items-center justify-center">
                <Leaf className="w-4 h-4 text-[#FEF9EC]" />
              </div>
              <div>
                <p className="font-bold text-sm leading-none">Bechedaw Concierge</p>
                <p className="text-[11px] text-[#B7E4C7] mt-1">AI Inventory Guide</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="p-1.5 rounded-full hover:bg-white/10 transition">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-3.5 rounded-2xl max-w-[85%] whitespace-pre-wrap leading-relaxed ${
                  m.role === "user"
                    ? "bg-[#0F172A] text-white ml-auto rounded-br-sm"
                    : "bg-white border border-[#E5E7EB] text-[#111827] rounded-bl-sm"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-[#52605A] text-xs px-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#1E293B]" /> Curating matching listings...
              </div>
            )}
          </div>

          <form onSubmit={sendMessage} className="p-3 bg-white border-t border-[#E5E7EB] flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask e.g. 'Laptop in Dhaka'..."
              className="flex-1 bg-[#F9FAFB] border border-[#E5E7EB] rounded-full px-4 py-2 text-sm focus:outline-none focus:border-[#C59B27]"
            />
            <button type="submit" disabled={loading} className="bg-[#0F172A] text-white p-2.5 rounded-full hover:bg-[#1E293B] transition">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="bg-[#0F172A] hover:bg-[#1E293B] text-white px-5 py-3.5 rounded-full shadow-xl flex items-center gap-2.5 font-semibold text-sm transition-all hover:-translate-y-0.5"
        >
          <Sparkles className="w-4 h-4 text-[#95D5B2]" />
          <span>Bechedaw Assistant</span>
        </button>
      )}
    </div>
  );
}