"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/app/lib/SupabaseClient"; // ✅ correct import
import { Footer, Header } from "./componets/index";

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(6); // latest 6 articles

      if (error) {
        console.error("Error fetching articles:", error.message);
      } else {
        setArticles(data);
      }
      setLoading(false);
    };

    fetchArticles();
  }, []);

  return (
    <div className="`bg-[var(--background)]` `text-[var(--foreground)]`">
      <Header />
      <main className="min-h-screen  px-2 sm:px-5 lg:px-20 py-5  bg-dots-animated relative overflow-hidden w-full">
        {/* Background glow layers */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 `h-[520px]` `w-[520px]` rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.45),transparent_60%)] blur-3xl" />
          <div className="absolute top-64 -left-24 `h-[420px]` `w-[420px]` rounded-full bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.35),transparent_60%)] blur-3xl" />
          <div className="absolute bottom-0 right-0 `h-[520px]`` w-[520px]` rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.18),transparent_60%)] blur-3xl" />
          {/* Overlay now theme-aware */}
          <div className="absolute inset-0 `bg-[var(--overlay-gradient)]`" />
        </div>

        {/* Hero */}
        <section className="relative mt-10">
        <div className="max-w-5xl mx-auto text-center">

  <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
    Bloggy -{" "}
    <span className="text-transparent bg-clip-text bg-[linear-gradient(90deg,#a78bfa,#f472b6,#22d3ee)]">
      Beautiful blogging
    </span>
  </h1>

  <p className="mt-4 max-w-2xl mx-auto text-gray-500 leading-relaxed">
    Discover thoughtful articles, explore categories, and publish your ideas with a clean, fast reading experience.
  </p>

  <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-3">
    <Link
      href="/categories/all"
      className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:bg-indigo-500 transition"
    >
      Explore Categories
      <i className="ri-arrow-right-line ml-2" />
    </Link>
    <Link
      href="/dashboard/article"
      className="inline-flex items-center justify-center rounded-full bg-white/5 px-6 py-3 font-semibold border hover:bg-white/10 transition"
    >
      Write an Article
      <i className="ri-pen-nib-line ml-2" />
    </Link>
  </div>
</div>


          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Card 1 */}
            <div className="rounded-2xl border border-gray-200 dark:border-white/10 
                  bg-white dark:bg-white/5 p-5 
                  transition hover:shadow-lg hover:bg-gray-50 dark:hover:bg-white/10">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-xl bg-indigo-600/20 flex items-center justify-center">
                  <i className="ri-pages-line" />
                </span>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Latest posts</p>
                  <p className="text-xl font-bold">{loading ? "..." : articles.length}</p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-gray-200 dark:border-white/10 
                  bg-white dark:bg-white/5 p-5 
                  transition hover:shadow-lg hover:bg-gray-50 dark:hover:bg-white/10">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-xl bg-pink-500/20 flex items-center justify-center">
                  <i className="ri-star-smile-line" />
                </span>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Curated topics</p>
                  <p className="text-xl font-bold">Top picks</p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-gray-200 dark:border-white/10 
                  bg-white dark:bg-white/5 p-5 
                  transition hover:shadow-lg hover:bg-gray-50 dark:hover:bg-white/10">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-xl bg-cyan-400/20 flex items-center justify-center">
                  <i className="ri-flashlight-line" />
                </span>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Fast reading</p>
                  <p className="text-xl font-bold">Smooth UI</p>
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* Features */}
        <section className="mt-16">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Features</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-2xl">
                Everything you need for a great blogging experience — from discovery to publishing.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: "ri-search-2-line",
                title: "Find content faster",
                desc: "Browse categories and jump into the stories that match your interests.",
              },
              {
                icon: "ri-edit-2-line",
                title: "Write with confidence",
                desc: "Create, edit, and manage your articles with a clean dashboard workflow.",
              },
              {
                icon: "ri-timer-flash-line",
                title: "Quick and responsive UI",
                desc: "Smooth components designed for focus and readability.",
              },
              {
                icon: "ri-image-line",
                title: "Beautiful article cards",
                desc: "Show images, categories, author info, and dates in an elegant layout.",
              },
              {
                icon: "ri-bookmark-line",
                title: "Save what you love",
                desc: "Bookmark your favorite articles for later reading.",
              },
              {
                icon: "ri-shield-user-line",
                title: "User-friendly auth",
                desc: "Sign in and manage your content securely using Clerk.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-gray-500 dark:border-white/10 
                   bg-white dark:bg-white/5 p-6 
                   transition hover:shadow-lg hover:bg-gray-500 dark:hover:bg-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-gray-500 dark:bg-white/5 border border-gray-500 dark:border-white/10 flex items-center justify-center">
                    <i className={`${f.icon} text-xl text-indigo-600 dark:text-indigo-200`} />
                  </div>
                  <h3 className="text-lg font-bold">{f.title}</h3>
                </div>
                <p className=" mt-3 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>


        {/* Categories preview */}
        <section className="mt-16">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Popular categories</h2>
              <p className="text-gray-600 dark:text-gray-500 mt-2">
                Explore what people are reading right now.
              </p>
            </div>
            <Link
              href="/categories/all"
              className="text-indigo-600 dark:text-indigo-500 hover:text-indigo-500 dark:hover:text-indigo-500 font-semibold"
            >
              View all
              <i className="ri-arrow-right-line ml-1" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { label: "Technology", href: "/categories/technology" },
              { label: "Design", href: "/categories/design" },
              { label: "Business", href: "/categories/business" },
              { label: "Startups", href: "/categories/startups" },
              { label: "Tutorials", href: "/categories/tutorials" },
              { label: "Productivity", href: "/categories/productivity" },
            ].map((c) => (
              <Link
                key={c.label}
                href={c.href}
                className="rounded-full border border-gray-200 dark:border-white/10 
                   px-5 py-2 text-sm 
                  
                   hover:bg-gray-100
                   transition"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </section>


        {/* Latest Articles */}
        <div className="mt-8">
          {loading ? (
            <p className="text-gray-500 dark:text-gray-400">Loading articles...</p>
          ) : articles.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">No articles found.</p>
          ) : (
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <div
                  key={article.id}
                  className="group rounded-2xl overflow-hidden 
                     border border-gray-400 dark:border-white/5 
                 
                     hover:border-indigo-400/40 
                     hover:shadow-xl hover:scale-[1.02] 
                     transition-all duration-500"
                >
                  {/* ✅ Display bucket image */}
                  {article.image_url && (
                    <Image
                      src={article.image_url}
                      alt={article.title}
                      width={600}
                      height={320}
                      className="w-full h-52 object-cover 
                         group-hover:scale-105 
                         transition-transform duration-500"
                    />
                  )}
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs 
                               bg-indigo-500 dark:bg-indigo-600/20 
                               
                               px-3 py-1 rounded-full 
                               text-indigo-600
                               transition-colors duration-500 
                               group-hover:bg-indigo-200 dark:group-hover:bg-indigo-500/30">
                        {article.category}
                      </span>
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {new Date(article.created_at).toLocaleDateString()}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold mt-3 leading-snug 
                           text-gray-800 dark:text-indigo-500 
                           transition-colors duration-500 
                           group-hover:text-indigo-600 dark:group-hover:text-indigo-500">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
                      By {article.author}
                    </p>
                    <Link
                      href={`/articles/${article.id}`}
                      className="inline-flex items-center mt-4 
                         text-indigo-600 dark:text-indigo-300 
                         hover:text-pink-500 dark:hover:text-cyan-300 
                         text-sm font-semibold transition-colors duration-500"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              ))}
            </section>
          )}
        </div>


        {/* Why Bloggy / Testimonials */}
        <section className="mt-16">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold">Why readers love Bloggy</h2>
                <p className="text-gray-500 mt-2 max-w-2xl">
                  Clean design, thoughtful features, and a smooth reading experience — built for your next favorite post.
                </p>
              </div>
              <div className="flex gap-3 flex-wrap">
                {[
                  { icon: "ri-rocket-line", label: "Fast load" },
                  { icon: "ri-brush-3-line", label: "Great visuals" },
                  { icon: "ri-heart-3-line", label: "Easy reading" },
                ].map((x) => (
                  <div key={x.label} className="flex items-center gap-2 rounded-full border border-white/10 bg-black/10 px-4 py-2">
                    <i className={`${x.icon} text-indigo-300`} />
                    <span className="text-sm font-semibold">{x.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { quote: "The UI feels premium. I can find posts quickly and start reading instantly.", name: "Sana R." },
                { quote: "My articles look amazing on the cards — images and categories are displayed perfectly.", name: "Hamza K." },
                { quote: "Love the clean dashboard and the overall vibe. It’s simple and effective.", name: "Omar S." },
              ].map((t) => (
                <div key={t.name} className="rounded-2xl border border-white/10 bg-black/10 p-6">
                  <div className="flex items-center gap-3">
                    <span className="h-10 w-10 rounded-xl bg-indigo-600/20 border border-indigo-400/20 flex items-center justify-center">
                      <i className="ri-chat-quote-line text-gray-500" />
                    </span>
                    <p className="font-bold">{t.name}</p>
                  </div>
                  <p className="text-gray-500 mt-3 leading-relaxed">“{t.quote}”</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </div>
  );
}
