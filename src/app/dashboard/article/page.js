"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/app/lib/SupabaseClient";

export default function CreateArticlePage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    // Cleanup object URL when a new file is selected / component unmounts.
    return () => {
      if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagePreviewUrl]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let imageUrl = null;

    // ✅ Upload image to Supabase Storage bucket
    if (imageFile) {
      const fileName = `${Date.now()}-${imageFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from("article-images") // bucket name
        .upload(fileName, imageFile);

      if (uploadError) {
        alert("Image upload failed: " + uploadError.message);
        setLoading(false);
        return;
      }

      // ✅ Get public URL of uploaded image
      const { data } = supabase.storage
        .from("article-images")
        .getPublicUrl(fileName);
      imageUrl = data.publicUrl;
    }

    // ✅ Insert article into Supabase table
    const { error } = await supabase.from("articles").insert([
      {
        title,
        category,
        content,
        author,
        image_url: imageUrl,
        created_at: new Date(),
      },
    ]);

    if (error) {
      setLoading(false);
      alert("Failed to create article: " + error.message);
      return;
    }

    // toast-like message (simple alert keeps it consistent with current UI)
    alert("Article created successfully!\nRedirecting to Home...");
    setLoading(false);

    // Clear form
    setTitle("");
    setCategory("");
    setContent("");
    setAuthor("");
    setImageFile(null);
    setImagePreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    if (fileInputRef.current) fileInputRef.current.value = "";

    router.push("/dashboard/article/all");
  };

  return (
    <main className="min-h-screen bg-[#050110] text-white px-5 lg:px-20 py-10">
      <h1 className="text-3xl font-bold mb-8">Create New Article</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-[#0b0b24] p-6 rounded-xl shadow-lg space-y-6"
      >
        {/* Title */}
        <div>
          <label className="block text-sm font-medium mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter article title"
            className="w-full px-4 py-2 rounded-lg bg-[#1a1a3d] text-white outline-none"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-2">Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Enter category"
            className="w-full px-4 py-2 rounded-lg bg-[#1a1a3d] text-white outline-none"
            required
          />
        </div>

        {/* Author */}
        <div>
          <label className="block text-sm font-medium mb-2">Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author name"
            className="w-full px-4 py-2 rounded-lg bg-[#1a1a3d] text-white outline-none"
            required
          />
        </div>

        {/* Content */}
        <div>
          <label className="block text-sm font-medium mb-2">Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your article here..."
            rows={8}
            className="w-full px-4 py-2 rounded-lg bg-[#1a1a3d] text-white outline-none"
            required
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium mb-2">Upload Image</label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              setImageFile(file);

              setImagePreviewUrl((prev) => {
                if (prev) URL.revokeObjectURL(prev);
                return file ? URL.createObjectURL(file) : null;
              });
            }}
            className="w-full text-gray-300"
          />

          {imagePreviewUrl && (
            <div className="mt-4 space-y-3">
              <div className="relative h-56 rounded-xl overflow-hidden border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imagePreviewUrl}
                  alt="Selected"
                  className="w-full h-full object-cover"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setImageFile(null);
                  setImagePreviewUrl((prev) => {
                    if (prev) URL.revokeObjectURL(prev);
                    return null;
                  });
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="px-5 py-2 rounded-full bg-red-500/15 text-red-200 border border-red-500/30 hover:bg-red-500/25"
              >
                Delete / Clear Image
              </button>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="bg-linear-to-r from-indigo-500 to-pink-500 px-6 py-2 rounded-full font-bold text-sm hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? "Publishing..." : "Publish Article"}
        </button>
      </form>
    </main>
  );
}

