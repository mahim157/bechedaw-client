"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { getAuthHeaders } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function EditListingPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
    images: [] as string[],
  });
  const [imageInput, setImageInput] = useState("");
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});
  const [saving, setSaving] = useState(false);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  useEffect(() => {
    if (!id) return;
    axios
      .get(`${apiUrl}/api/listings/${id}`)
      .then((res) => {
        const data = res.data?.data || res.data?.listing || res.data || {};
        const existingImages = Array.isArray(data.images)
          ? data.images.filter(Boolean)
          : data.image
          ? [data.image]
          : [];

        setForm({
          title: data.title || "",
          description: data.description || "",
          price: data.price !== undefined ? String(data.price) : "",
          location: data.location || "",
          images: existingImages,
        });
      })
      .catch(() => {});
  }, [id, apiUrl]);

  const addImage = () => {
    const url = imageInput.trim();
    if (!url) return;
    if (form.images.includes(url)) {
      toast.error("Image already added");
      return;
    }
    setForm((prev) => ({ ...prev, images: [...prev.images, url] }));
    setImageInput("");
  };

  const removeImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const makeCover = (index: number) => {
    if (index === 0) return;
    setForm((prev) => {
      const next = [...prev.images];
      const [picked] = next.splice(index, 1);
      next.unshift(picked);
      return { ...prev, images: next };
    });
    toast.success("Cover image updated");
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const headers = await getAuthHeaders();
      await axios.patch(
        `${apiUrl}/api/listings/${id}`,
        {
          title: form.title,
          description: form.description,
          price: Number(form.price),
          location: form.location,
          images: form.images,
        },
        { headers }
      );
      toast.success("Listing updated!");
      router.push("/dashboard/seller");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to update listing");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 my-8 bg-white rounded-3xl border border-[#E5E7EB]">
      <h1 className="text-2xl font-extrabold text-[#14281D] mb-6">Edit Listing</h1>
      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          required
          value={form.title || ""}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Product Title"
          className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl"
        />
        <input
          required
          type="number"
          value={form.price || ""}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          placeholder="Price (BDT)"
          className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl"
        />
        <input
          required
          value={form.location || ""}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          placeholder="Location"
          className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl"
        />

        <div className="space-y-3 bg-[#F9FAFB] border border-[#E5E7EB] p-4 rounded-2xl">
          <div className="flex gap-2">
            <input
              value={imageInput}
              onChange={(e) => setImageInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addImage();
                }
              }}
              placeholder="/images/listings/item.jpg or image URL"
              className="flex-1 bg-white border border-[#E5E7EB] px-3.5 py-2.5 rounded-xl text-sm"
            />
            <button
              type="button"
              onClick={addImage}
              className="bg-[#14281D] text-white px-4 py-2.5 rounded-xl text-xs font-bold"
            >
              + Add Image
            </button>
          </div>

          {form.images.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {form.images.map((img, idx) => (
                <div key={`${img}-${idx}`} className="bg-white border border-[#E5E7EB] p-2.5 rounded-xl space-y-2">
                  <div className="relative h-32 w-full rounded-lg overflow-hidden bg-[#F3F4F6]">
                    {brokenImages[idx] ? (
                      <div className="h-full w-full flex items-center justify-center text-xs text-rose-600 font-semibold">
                        Failed to load
                      </div>
                    ) : (
                      <img
                        src={img}
                        alt={`Image ${idx + 1}`}
                        onError={() => setBrokenImages((prev) => ({ ...prev, [idx]: true }))}
                        className="h-full w-full object-cover"
                      />
                    )}
                    {idx === 0 && (
                      <span className="absolute top-2 left-2 bg-[#0F172A] text-[#C59B27] text-[10px] font-extrabold px-2 py-0.5 rounded">
                        Cover
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#687770] truncate">{img}</p>
                  <div className="flex justify-between gap-2">
                    {idx > 0 ? (
                      <button
                        type="button"
                        onClick={() => makeCover(idx)}
                        className="text-[11px] font-bold border border-[#E5E7EB] px-2.5 py-1 rounded-lg"
                      >
                        Make Cover
                      </button>
                    ) : (
                      <span className="text-[11px] font-semibold text-[#14281D]">Primary</span>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="text-[11px] font-bold bg-rose-50 text-rose-700 px-2.5 py-1 rounded-lg"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <textarea
          required
          rows={4}
          value={form.description || ""}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Description"
          className="w-full bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 rounded-2xl"
        />
        <button
          disabled={saving}
          className="w-full bg-[#0F172A] text-white py-3.5 rounded-full font-bold disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}