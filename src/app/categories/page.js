import React from "react";
import Link from "next/link";

export default function CategoriesLandingPage() {
  return (
    <div className="min-h-screen bg-dots-animated px-5 lg:px-20 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="rounded-2xl border border-white/10 bg-[#0b0b24] p-8 md:p-12">
          <p className="text-indigo-300 font-semibold tracking-wide">CATEGORIES</p>
          <h1 className="text-3xl md:text-5xl font-bold mt-3">Explore by topic</h1>
          <p className="text-gray-300 mt-4 max-w-2xl leading-relaxed">
            Browse and read articles from different categories.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/categories/all"
              className="px-8 py-4 rounded-full bg-linear-to-r from-indigo-500 to-pink-500 font-bold text-sm hover:opacity-90 transition text-center"
            >
              View all categories
            </Link>
            <Link
              href="/"
              className="px-8 py-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 font-bold text-sm transition text-center"
            >
              Go back Home
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#050110] p-5">
              <i className="ri-palette-line text-3xl text-indigo-300" />
              <h3 className="text-lg font-bold mt-3">Curated topics</h3>
              <p className="text-gray-400 text-sm mt-2">
                Clear categories for fast browsing.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#050110] p-5">
              <i className="ri-search-2-line text-3xl text-purple-300" />
              <h3 className="text-lg font-bold mt-3">Smart search</h3>
              <p className="text-gray-400 text-sm mt-2">
                Find your interest in seconds.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#050110] p-5">
              <i className="ri-megaphone-line text-3xl text-pink-300" />
              <h3 className="text-lg font-bold mt-3">Clean UI</h3>
              <p className="text-gray-400 text-sm mt-2">
                Attractive layout across devices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

