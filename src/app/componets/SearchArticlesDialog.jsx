"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import { Slot } from "@radix-ui/react-slot";
import { supabase } from "@/app/lib/SupabaseClient";

function useDebouncedValue(value, delayMs) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(t);
  }, [value, delayMs]);

  return debounced;
}

export default function SearchArticlesDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 300);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [articles, setArticles] = useState([]);

  const canSearch = useMemo(() => debouncedQuery.trim().length > 0, [debouncedQuery]);

  useEffect(() => {
    if (!open) return;

    const run = async () => {
      try {
        setErrorMsg("");
        setLoading(true);

        if (!canSearch) {
          setArticles([]);
          return;
        }

        const q = debouncedQuery.trim();

        // NOTE: Supabase doesn't support multi-column OR with separate ilike calls
        // via the high-level JS API without using `or()`.
        const { data, error } = await supabase
          .from("articles")
          .select("id,title,category,author,image_url,created_at")
          .or(`title.ilike.%${q}%,author.ilike.%${q}%,category.ilike.%${q}%`)
          .order("created_at", { ascending: false })
          .limit(12);

        if (error) throw error;
        setArticles(data || []);
      } catch (e) {
        console.error(e);
        setErrorMsg("Failed to search articles.");
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [open, canSearch, debouncedQuery]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" className="btn" aria-label="Search articles">
          <i className="ri-search-line text-2xl" />
        </button>
      </DialogTrigger>

      <DialogContent className="text-2xl text-white bg-[#050110] border border-gray-800 w-[95vw] max-w-2xl">
        <DialogHeader>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full border border-[#0b0b24] bg-[#08081a] rounded-lg py-2 outline-0 focus:ring-indigo-500 px-3 placeholder:text-sm text-[#7070b2]"
            placeholder="Enter a keyword..."
          />
        </DialogHeader>

        <div className="overflow-y-auto mt-2 space-y-4 pr-2 w-full max-h-[60vh]">
          {errorMsg && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-200 text-sm">
              {errorMsg}
            </div>
          )}

          {!canSearch ? (
            <div className="text-sm text-gray-400">
              Type something to search title, author, or category.
            </div>
          ) : loading ? (
            <div className="text-sm text-gray-400">Searching...</div>
          ) : articles.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#0b0b24] p-6">
              <i className="ri-inbox-2-line text-4xl text-gray-500" />
              <h2 className="text-xl font-semibold mt-3">No articles found</h2>
              <p className="text-gray-400 mt-2">Try another keyword.</p>
            </div>
          ) : (
            <>
              <h3 className="text-sm text-gray-400">
                {articles.length} article{articles.length === 1 ? "" : "s"} found
              </h3>

              <div className="space-y-3">
                {articles.map((article) => (
                  <div
                    key={article.id}
                    className="flex items-center justify-between bg-[#0f0f0f] p-3 rounded-md border border-white/10"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {article.image_url ? (
                        <div className="relative `w-[52px]` `h-[52px]` rounded-md overflow-hidden">
                          <Image
                            src={article.image_url}
                            alt={article.title}
                            fill
                            className="object-cover"
                            sizes="52px"
                          />
                        </div>
                      ) : (
                        <div className="`w-[52px]` `h-[52px]`s rounded-md bg-linear-to-br from-indigo-500/20 to-pink-500/20" />
                      )}

                      <div className="min-w-0">
                        <p className="font-medium text-sm truncate">{article.title}</p>
                        <p className="text-xs text-gray-400 truncate">
                          By {article.author || "Unknown"}
                          {article.category ? ` • ${article.category}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link
                        href={`/dashboard/article/edit/${article.id}`}
                        className="text-xs px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 whitespace-nowrap"
                      >
                        Edit
                      </Link>
                      <Link
                        href={`/dashboard/article/details/${article.id}`}
                        className="text-xs px-3 py-2 rounded-lg bg-linear-to-r from-indigo-500/20 to-pink-500/20 hover:opacity-90 border border-indigo-300/30 whitespace-nowrap"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

