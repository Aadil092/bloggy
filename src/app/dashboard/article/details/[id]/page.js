"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/app/lib/SupabaseClient";
import { Header, Footer } from "@/app/componets/index";

const STORAGE_KEY = "bookmarks";

function readBookmarks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeBookmarks(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}


export default function ArticleDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(false);


  useEffect(() => {
    const load = async () => {
      if (!id) return;
      const { data, error } = await supabase
        .from("articles")
        .select("id,title,category,author,content,image_url,created_at")
        .eq("id", id)
        .single();

      if (error) {
        alert("Failed to load article");
        router.push("/dashboard/article/all");
        return;
      }

      setArticle(data);
      setLoading(false);

      // sync bookmark state from localStorage
      try {
        const saved = readBookmarks();
        setIsBookmarked(saved.some((x) => String(x.id) === String(data.id)));
      } catch {
        setIsBookmarked(false);
      }

    };

    load();
  }, [id, router]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-dots-animated px-5 lg:px-20 py-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-3xl font-bold">Article</h1>
            <Link
              href="/dashboard/article/all"
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
            >
              Back
            </Link>
          </div>

          {loading ? (
            <div className="mt-8 text-gray-400">Loading...</div>
          ) : !article ? (
            <div className="mt-8 text-gray-400">Article not found.</div>
          ) : (
            <article className="mt-8 rounded-2xl border border-white/10 bg-[#0b0b24] overflow-hidden">
              {article.image_url && (
                <div className="relative h-72 md:h-96">
                  <Image
                    src={article.image_url}
                    alt={article.title}
                    fill
                    loading="eager"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-7">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <span className="text-xs bg-indigo-600/20 border border-indigo-400/30 text-indigo-200 px-3 py-1 rounded-full">
                    {article.category || "Uncategorized"}
                  </span>
                  <span className="text-xs text-gray-400">
                    {article.created_at
                      ? new Date(article.created_at).toLocaleString()
                      : ""}
                  </span>
                </div>

                <h2 className="text-2xl font-bold mt-4">{article.title}</h2>
                <p className="text-gray-400 mt-2">By {article.author || "Unknown"}</p>

                <div className="mt-6 whitespace-pre-wrap text-white/90 leading-relaxed">
                  {article.content}
                </div>

                <div className="mt-7 flex gap-3 flex-wrap items-center">
                  <Link
                    href={`/dashboard/article/edit/${article.id}`}
                    className="px-5 py-2 rounded-xl bg-linear-to-r from-indigo-500/20 to-pink-500/20 border border-indigo-300/30 hover:opacity-90"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      const current = readBookmarks();
                      const exists = current.some((x) => String(x.id) === String(article.id));

                      let next;
                      if (exists) {
                        next = current.filter((x) => String(x.id) !== String(article.id));
                      } else {
                        next = [
                          ...current,
                          {
                            id: article.id,
                            title: article.title,
                            category: article.category,
                            author: article.author,
                            image_url: article.image_url,
                            createdAt: Date.now(),
                          },
                        ];
                      }

                      writeBookmarks(next);
                      setIsBookmarked(!exists);
                    }}
                    className="px-5 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 flex items-center gap-2"
                    aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
                  >
                    <i className={isBookmarked ? "ri-bookmark-fill" : "ri-bookmark-line"} />
                    {isBookmarked ? "Bookmarked" : "Bookmark"}
                  </button>
                </div>

              </div>
            </article>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

