"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { Header, Footer } from "@/app/componets/index";

const STORAGE_KEY = "bookmarks";

function readBookmarks() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function BookmarksPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(readBookmarks());
    const onStorage = () => setItems(readBookmarks());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const bookmarks = useMemo(() => {
    return [...items].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }, [items]);

  const remove = (id) => {
    const next = items.filter((x) => x.id !== id);
    setItems(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  return (
    <>
      <Header />
      <main className="min-h-screen px-5 lg:px-20 py-10 bg-dot-animated transition-colors">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-3xl font-bold text-gray-500">Bookmarks</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Saved articles • {bookmarks.length}
              </p>
            </div>
          </div>

          {bookmarks.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#0b0b24] p-8 text-center">
              <i className="ri-bookmark-line text-4xl text-gray-400 dark:text-gray-500" />
              <h2 className="text-xl font-semibold mt-3 text-gray-900 dark:text-white">
                No bookmarks yet
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Open an article and click the bookmark icon.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {bookmarks.map((article) => (
                <div
                  key={article.id}
                  className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#0b0b24] overflow-hidden transition-colors"
                >
                  {article.image_url ? (
                    <div className="relative h-48">
                      <Image
                        src={article.image_url}
                        alt={article.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-gray-100 dark:bg-gray-800" />
                  )}

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs bg-indigo-100 dark:bg-indigo-600/20 border border-indigo-300 dark:border-indigo-400/30 text-indigo-700 dark:text-indigo-200 px-3 py-1 rounded-full">
                        {article.category || "Uncategorized"}
                      </span>
                      <button
                        type="button"
                        onClick={() => remove(article.id)}
                        className="text-red-500 dark:text-red-300 hover:opacity-80"
                        aria-label="Remove bookmark"
                      >
                        <i className="ri-delete-bin-line text-xl" />
                      </button>
                    </div>

                    <h2 className="text-lg font-semibold mt-3 line-clamp-2 text-gray-900 dark:text-white">
                      {article.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                      By {article.author || "Unknown"}
                    </p>

                    <div className="mt-4 flex gap-3">
                      <Link
                        href={`/dashboard/article/details/${article.id}`}
                        className="flex-1 text-center px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition dark:bg-indigo-500 dark:hover:bg-indigo-400"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
