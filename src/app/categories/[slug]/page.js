"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { supabase } from "@/app/lib/SupabaseClient";
import { Header, Footer } from "@/app/componets/index";

export default function CategorySlugPage() {
  const params = useParams();
  const slug = params?.slug;

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!slug) return;
      setLoading(true);

      const { data, error } = await supabase
        .from("articles")
        .select("id,title,category,author,image_url,created_at")
        .eq("category", slug)
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
        setArticles([]);
      } else {
        setArticles(data || []);
      }
      setLoading(false);
    };

    load();
  }, [slug]);

  const headerTitle = useMemo(() => {
    if (!slug) return "Category";
    return String(slug).replace(/-/g, " ");
  }, [slug]);

  return (
    <>
      <Header />
      <main className="min-h-screen px-5 lg:px-20 py-10 bg-dots-animated">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl border border-gray-400/70 bg-dots-animated p-8 md:p-10 ">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <p className="text-indigo-700 font-semibold tracking-wide">CATEGORIES</p>
                <h1 className="text-3xl md:text-5xl font-bold mt-3 text-transparent bg-clip-text bg-[linear-gradient(90deg,#a78bfa,#f472b6,#22d3ee)]">{headerTitle}</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  {loading ? "Loading articles..." : `${articles.length} articles`}
                </p>
              </div>

              <Link
                href="/categories/all"
                className="px-6 py-3 rounded-full border hover:border-indigo-400 hover:shadow-md hover:shadow-indigo-400/10 transitiontext-sm font-bold text-center"
              >
                Back to categories
              </Link>
            </div>

            <div className="mt-7 h-1 rounded-full bg-linear-to-r from-indigo-500/30 via-purple-500/20 to-pink-500/30" />
          </div>

          <div className="mt-8">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-white/10 bg-[#0b0b24] p-5 animate-pulse"
                  >
                    <div className="h-44 bg-white/5 rounded-xl" />
                    <div className="h-4 bg-white/5 rounded mt-4" />
                    <div className="h-4 bg-white/5 rounded mt-2 w-2/3" />
                  </div>
                ))}
              </div>
            ) : articles.length === 0 ? (
              <div className="rounded-2xl border border-gray-200/70 bg-white p-8 dark:border-white/10 dark:bg-[#0b0b24]">
                <i className="ri-inbox-2-line text-4xl text-gray-500 dark:text-gray-500" />
                <h2 className="text-xl font-semibold mt-3 text-gray-900 dark:text-white">No articles found</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Try another category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <div
                    key={article.id}
                    className="rounded-2xl border bg-dots-animated overflow-hidden hover:scale-[1.01] transition-transform"
                  >
                    {article.image_url ? (
                      <div className="relative h-50">
                        <Image
                          src={article.image_url}
                          alt={article.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="h-48 bg-linear-to-br from-indigo-500/20 to-pink-500/20" />
                    )}

                    <div className="p-5">
                      <span className="text-xs bg-indigo-600/20 border border-indigo-400/30 text-indigo-700 dark:text-indigo-400 px-3 py-1 rounded-full">
                        {article.category || "Uncategorized"}
                      </span>
                      <h2 className="text-lg font-semibold mt-3 line-clamp-2">
                        {article.title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-500 text-sm mt-1">
                        By {article.author || "Unknown"}
                      </p>
                      <Link
                        href={`/articles/${article.id}`}
                        className="inline-block mt-4 text-indigo-400 hover:text-indigo-300 text-sm font-bold"
                      >
                        Read more →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

