"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { supabase } from "@/app/lib/SupabaseClient";
import { useParams, useRouter } from "next/navigation";
import { Header, Footer } from "@/app/componets/index";

export default function EditArticlePage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [image_url, setImageUrl] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      const { data, error } = await supabase
        .from("articles")
        .select("id,title,category,content,author,image_url,created_at")
        .eq("id", id)
        .single();

      if (error) {
        alert("Failed to load article");
        return;
      }

      setTitle(data?.title || "");
      setCategory(data?.category || "");
      setContent(data?.content || "");
      setAuthor(data?.author || "");
      setImageUrl(data?.image_url || null);
      setLoading(false);
    };
    load();
  }, [id]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!id) return;
    setSaving(true);

    let nextImageUrl = image_url;

    if (imageFile) {
      const fileName = `${Date.now()}-${imageFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from("article-images")
        .upload(fileName, imageFile);

      if (uploadError) {
        alert("Image upload failed: " + uploadError.message);
        setSaving(false);
        return;
      }

      const { data } = supabase.storage
        .from("article-images")
        .getPublicUrl(fileName);
      nextImageUrl = data.publicUrl;
    }

    const { error } = await supabase
      .from("articles")
      .update({ title, category, content, author, image_url: nextImageUrl })
      .eq("id", id);

    setSaving(false);

    if (error) {
      alert("Failed to update article: " + error.message);
    } else {
      alert("Article updated!");
      router.push("/dashboard/article/all");
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    const ok = confirm("Delete this article?");
    if (!ok) return;

    const { error } = await supabase.from("articles").delete().eq("id", id);
    if (error) {
      alert("Delete failed: " + error.message);
      return;
    }

    alert("Article deleted.");
    router.push("/dashboard/article/all");
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050110] text-white px-5 lg:px-20 py-10">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Edit Article</h1>
          {loading ? (
            <div className="text-gray-400">Loading...</div>
          ) : (
            <form
              onSubmit={handleSave}
              className="bg-[#0b0b24] p-6 rounded-xl shadow-lg space-y-6"
            >
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-[#1a1a3d] text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-[#1a1a3d] text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Author</label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-[#1a1a3d] text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Content</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={8}
                  className="w-full px-4 py-2 rounded-lg bg-[#1a1a3d] text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Upload Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="w-full text-gray-300"
                />
                {image_url && (
                  <div className="mt-4 relative h-56 rounded-xl overflow-hidden border border-white/10">
                    <Image
                      src={image_url}
                      alt={title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:justify-between items-stretch">
                <button
                  type="button"
                  onClick={handleDelete}
                  className="px-6 py-2 rounded-full bg-red-500/15 text-red-200 border border-red-500/30 hover:bg-red-500/25"
                >
                  Delete
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-8 py-3 rounded-full font-bold text-sm bg-linear-to-r from-indigo-500 to-pink-500 hover:opacity-90 transition disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

