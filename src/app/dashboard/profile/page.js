"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/app/lib/SupabaseClient";
import { Header, Footer } from "@/app/componets/index";

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      // Demo: adjust to your real auth/profile schema.
      // If you have a `profiles` table, replace this with a fetch.
      setLoading(false);
    };
    load();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    let avatarUrl = null;

    if (avatarFile) {
      const fileName = `${Date.now()}-${avatarFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from("article-images")
        .upload(fileName, avatarFile);

      if (uploadError) {
        alert("Avatar upload failed: " + uploadError.message);
        setSaving(false);
        return;
      }

      const { data } = supabase.storage
        .from("article-images")
        .getPublicUrl(fileName);
      avatarUrl = data.publicUrl;
    }

    // Demo save. Replace with a real profile update.
    try {
      console.log({ name, bio, avatarUrl });
      alert("Profile updated (Demo UI)." );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen px-5 lg:px-20 py-10 border border-gray-200 dark:border-white/10">
  <div className="max-w-5xl mx-auto">
    <div className="rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
      <div className="h-32 md:h-30" />
      <div className="px-6 md:px-10 -mt-14 pb-8 border border-gray-200 dark:border-white/10 bg-dots-animated rounded-2xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl mt-5 font-bold">Edit Profile</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Update your info and keep your account looking sharp.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-gray-200 dark:bg-white/5 border border-gray-300 dark:border-white/10 flex items-center justify-center">
              <i className="ri-user-3-line text-2xl text-indigo-500 dark:text-indigo-300" />
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="mt-7">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-2">Full name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-dots-animated outline-none border border-gray-500 dark:border-white/10 focus:border-indigo-500 dark:focus:border-indigo-400 transition"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 ">Avatar</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setAvatarFile(e.target.files[0])}
                className="w-full text-gray-600 border dark:text-gray-300"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="block text-sm font-medium mb-2">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={6}
              className="w-full px-4 py-2 rounded-lg bg-dots-animated outline-none border border-gray-300 dark:border-white/10 focus:border-indigo-500 dark:focus:border-indigo-400 transition"
              placeholder="Tell people about yourself..."
            />
          </div>

          <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:justify-end">
            <button
              type="button"
              onClick={() => {
                setName("");
                setBio("");
                setAvatarFile(null);
              }}
              className="px-6 py-2 rounded-full border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-white/5 hover:border-indigo-400 hover:shadow-md hover:shadow-indigo-400/10 transition"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-8 py-3 rounded-full font-bold text-sm bg-linear-to-r from-indigo-500 to-pink-500 hover:opacity-90 transition disabled:opacity-50 text-white"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>

    {/* Info Cards */}
    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
      {[
        { icon: "ri-shield-user-line", color: "text-indigo-500 dark:text-indigo-300", title: "Secure by design", desc: "Profile updates are protected and can be connected to your backend." },
        { icon: "ri-paint-brush-line", color: "text-purple-500 dark:text-purple-300", title: "Custom look", desc: "Update your avatar and bio to match your style." },
        { icon: "ri-pencil-line", color: "text-pink-500 dark:text-pink-300", title: "Easy wiring", desc: "Replace the demo save with your profiles table update." },
      ].map((card, i) => (
        <div
          key={i}
          className="rounded-2xl border p-6 
                     hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-400/10 transition-all duration-300"
        >
          <i className={`${card.icon} text-3xl ${card.color}`} />
          <h3 className="text-lg font-semibold mt-3 ">{card.title}</h3>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">{card.desc}</p>
        </div>
      ))}
    </div>

    {loading && (
      <div className="mt-8 text-gray-600 dark:text-gray-400">Loading profile...</div>
    )}
  </div>
</main>

      <Footer />
    </>
  );
}

