"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/app/lib/SupabaseClient";
import { Header, Footer } from "@/app/componets/index";

export default function AllArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        setErrorMsg("");

        const { data, error } = await supabase
          .from("articles")
          .select("id,title,category,author,image_url,created_at")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setArticles(data || []);
      } catch (e) {
        console.error(e);
        setErrorMsg("Failed to load articles.");
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const categories = useMemo(() => {
    const set = new Set(articles.map((a) => a.category).filter(Boolean));
    return ["all", ...Array.from(set)];
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesCategory = category === "all" ? true : a.category === category;
      const matchesQuery = !q
        ? true
        : [a.title, a.author, a.category]
            .filter(Boolean)
            .some((v) => String(v).toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [articles, category, query]);

  return (
    <>
      <Header />
     <main className="min-h-screen bg-dots-animated px-5 lg:px-20 py-10 ">
  <div className="max-w-6xl mx-auto">
    {/* Header */}
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold">All Articles</h1>
        <p className="text-gray-600 mt-1">
          Manage your posts • {filtered.length} shown
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="px-4 py-2 rounded-xl border bg-dots-animated transition-colors"
          placeholder="Search title, author, category..."
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 rounded-xl border bg-dots-animated transition-colors"
        >
          {categories.map((c) => (
            <option
              key={c}
              value={c}
              className="#"
            >
              {c === "all" ? "All categories" : c}
            </option>
          ))}
        </select>
      </div>
    </div>

    {/* Error Message */}
    {errorMsg && (
      <div className="mt-6 rounded-xl border border-red-500/30 bg-red-100 dark:bg-red-500/10 p-4 text-red-700 dark:text-red-200">
        {errorMsg}
      </div>
    )}

    {/* Articles Grid */}
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {loading ? (
        Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-gray-300 dark:border-white/10 
                       bg-dots-animated p-5 animate-pulse"
          >
            <div className="h-40 bg-gray-200 dark:bg-white/5 rounded-xl" />
            <div className="h-4 bg-gray-200 dark:bg-white/5 rounded mt-4" />
            <div className="h-4 bg-gray-200 dark:bg-white/5 rounded mt-2 w-2/3" />
            <div className="h-8 bg-gray-200 dark:bg-white/5 rounded mt-5" />
          </div>
        ))
      ) : filtered.length === 0 ? (
        <div className="sm:col-span-2 xl:col-span-3 rounded-2xl border border-gray-300 dark:border-white/10 
                        bg-gray-100 dark:bg-[#0b0b24] p-8 text-center">
          <i className="ri-inbox-2-line text-4xl text-gray-400 dark:text-gray-500" />
          <h2 className="text-xl font-semibold mt-3 text-gray-900 dark:text-white">No articles found</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Try changing your search or category.</p>
        </div>
      ) : (
        filtered.map((article) => (
          <div
            key={article.id}
            className="rounded-2xl border border-gray-300 dark:border-white/10 
                       overflow-hidden bg-dots-animated
                       hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-400/10 
                       hover:scale-[1.01] transition-all duration-300"
          >
            {article.image_url ? (
              <div className="relative h-48">
                <Image
                  src={article.image_url}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ) : (
              <div className="h-48 bg-linear-to-br from-indigo-500/20 to-pink-500/20" />
            )}

            <div className="p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs bg-indigo-400 dark:bg-indigo-600/20 
                                 border border-indigo-200 dark:border-indigo-400/30 
                                 text-indigo-600 px-3 py-1 rounded-full">
                  {article.category || "Uncategorized"}
                </span>
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {article.created_at
                    ? new Date(article.created_at).toLocaleDateString()
                    : ""}
                </span>
              </div>

              <h2 className="text-lg font-semibold mt-3 line-clamp-2">
                {article.title}
              </h2>

              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                By {article.author || "Unknown"}
              </p>

              <div className="mt-4 flex gap-3">
                <Link
                  href={`/dashboard/article/edit/${article.id}`}
                  className="flex-1 text-center px-4 py-2 rounded-xl 
                             bg-gray-500 dark:bg-white/5 
                             hover:bg-gray-200 dark:hover:bg-white/10 
                             border
                             transition-colors"
                >
                  Edit
                </Link>

                <Link
                  href={`/dashboard/article/details/${article.id}`}
                  className="flex-1 text-center px-4 py-2 rounded-xl 
                             bg-linear-to-r from-indigo-600 to-pink-600
                             hover:opacity-90 
                             border border-indigo-400/30 
                            transition-opacity"
                >
                  View
                </Link>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  </div>
</main>

      <Footer />
    </>
  );
}

