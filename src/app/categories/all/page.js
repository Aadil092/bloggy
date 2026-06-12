"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/app/lib/SupabaseClient";
import { Header, Footer } from "@/app/componets/index";

export default function AllCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("articles")
          .select("category");

        if (error) throw error;

        const set = new Set((data || []).map((a) => a.category).filter(Boolean));
        setCategories(
          Array.from(set).sort((a, b) => a.localeCompare(b))
        );
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c) => c.toLowerCase().includes(q));
  }, [categories, query]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-dots-animated   px-5 lg:px-20 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl border ">
            <div className="absolute inset-0" />
            <div className="relative p-8 md:p-12">
              <p className="text-indigo-600  font-semibold tracking-wide">CATEGORIES</p>
              <h1 className="text-3xl md:text-5xl font-bold mt-3 text-transparent bg-clip-text bg-[linear-gradient(90deg,#a78bfa,#f472b6,#22d3ee)]">Browse topics</h1>
              <p className="text-gray-600 mt-4 max-w-2xl leading-relaxed">
                Pick a topic and explore articles written by your community.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="px-4 py-3 rounded-xl 
               bg-gray-100 dark:bg-[#050110]/60 
               border border-gray-300 dark:border-white/5
               outline-none focus:border-indigo-500 dark:focus:border-indigo-400 
               w-full text-gray-900 dark:text-white 
               transition-colors duration-300"
                  placeholder="Search categories..."
                />
                <Link
                  href="/categories/all"
                  className="px-6 py-3 rounded-xl 
             font-bold overflow-hidden border
              hover:border-indigo-400 hover:shadow-md hover:shadow-indigo-400/10 transition"
                >
                  Refresh
                </Link>
              </div>

            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl border
                  "
                >
                  <div className="h-6 bg-gray-200 dark:bg-white/5 rounded" />
                  <div className="mt-3 h-4 bg-gray-200 dark:bg-white/5 rounded w-2/3" />
                </div>
              ))
            ) : filtered.length === 0 ? (
              <div className="sm:col-span-2 lg:col-span-3 rounded-2xl border 
                    bg-transparent p-8 text-center">
                <i className="ri-inbox-2-line text-4xl text-gray-400 dark:text-gray-500" />
                <h2 className="text-xl font-semibold mt-3 text-gray-900 dark:text-white">No categories found</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Try searching with a different keyword.
                </p>
              </div>
            ) : (
              filtered.map((c, idx) => (
                <Link
                  href={`/categories/${encodeURIComponent(c)}`}
                  key={c}
                  className="group rounded-2xl border
                   bg-transparent p-6 
                   hover:-translate-y-0.5 hover:border-indigo-400/40 
                   transition transform duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold">{c}</h3>
                      <p className="text-gray-600 dark:text-gray-500 text-sm mt-2">
                        Explore articles in this Tutorial
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-2xl  
                          border 
                          flex items-center justify-center">
                      <i
                        className={`ri-${idx % 3 === 0 ? "pencil" : idx % 3 === 1 ? "rocket" : "chat-3"}-line 
              text-2xl text-indigo-600 dark:text-indigo-500`}
                      ></i>

                    </div>
                  </div>
                  <div className="mt-5 h-1 rounded-full 
                        bg-linear-to-r from-indigo-500/20 via-purple-500/10 to-pink-500/20 
                        dark:from-indigo-500/30 dark:via-purple-500/20 dark:to-pink-500/30" />
                </Link>
              ))
            )}
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

