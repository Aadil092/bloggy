"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/SupabaseClient";
import { Header, Footer } from "@/app/componets/index";

export default function DashboardOverviewPage() {
  const [stats, setStats] = useState({ total: 0, draftLike: 0, categories: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const { data: all, error } = await supabase
          .from("articles")
          .select("id,category")
          .order("created_at", { ascending: false });
        if (error) throw error;

        const total = all?.length || 0;
        const categories = new Set((all || []).map((a) => a.category).filter(Boolean)).size;
        const draftLike = Math.floor(total * 0.15); // UI demo

        setStats({ total, draftLike, categories });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-dots-animated px-5 lg:px-20 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Dashboard</h1>
              <p className="text-gray-400 mt-2">
                Overview of your writing activity.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/dashboard/article/all"
                className="px-6 py-3 rounded-full bg-linear-to-r from-indigo-500 to-pink-500 font-bold text-sm hover:opacity-90 transition"
              >
                View Articles
              </Link>
              <Link
                href="/dashboard/article"
                className="px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-bold"
              >
                Create Article
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: "ri-file-text-line",
                color: "text-indigo-400",
                label: "Total Posts",
                value: loading ? "..." : stats.total,
                desc: "Published + stored content",
              },
              {
                icon: "ri-archive-line",
                color: "text-purple-400",
                label: "Categories",
                value: loading ? "..." : stats.categories,
                desc: "Unique category tags",
              },
              {
                icon: "ri-pencil-line",
                color: "text-pink-400",
                label: "Drafts",
                value: loading ? "..." : stats.draftLike,
                desc: "UI demo — connect later",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-300 dark:border-white/10 
                 bg-transparent p-6 
                 hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-400/10 
                 hover:-translate-y-0.5 
                 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <i className={`${item.icon} text-3xl ${item.color}`} />
                  <span className="text-xs text-gray-500 dark:text-gray-400">{item.label}</span>
                </div>
                <div className="text-4xl font-extrabold mt-3">
                  {item.value}
                </div>
                <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>


          <section className="mt-8 rounded-2xl border border-gray-300 dark:border-white/10 p-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h2 className="text-xl font-bold">Quick actions</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Everything you need to manage your blog.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                href="/dashboard/article/all"
                className="rounded-xl border border-gray-300 dark:border-white/10 
                 p-5 bg-transparent 
                 hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-400/10 
                 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <i className="ri-layout-grid-line text-2xl text-indigo-400" />
                  <div>
                    <h3 className="font-semibold">All Articles</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Search, edit & view</p>
                  </div>
                </div>
              </Link>

              <Link
                href="/dashboard/profile"
                className="rounded-xl border border-gray-300 dark:border-white/10 
                 p-5 bg-transparent 
                 hover:border-purple-400/50 hover:shadow-lg hover:shadow-purple-400/10 
                 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <i className="ri-user-line text-2xl text-purple-400" />
                  <div>
                    <h3 className="font-semibold ">Edit Profile</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Update your details</p>
                  </div>
                </div>
              </Link>

              <Link
                href="/dashboard/article"
                className="rounded-xl border border-gray-300 dark:border-white/10 
                 p-5 bg-transparent 
                 hover:border-pink-400/50 hover:shadow-lg hover:shadow-pink-400/10 
                 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <i className="ri-add-circle-line text-2xl text-pink-400" />
                  <div>
                    <h3 className="font-semibold">Create New</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Publish a post</p>
                  </div>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => alert("Connect this to your analytics later.")}
                className="rounded-xl border border-gray-300 dark:border-white/10 
                 p-5 bg-transparent text-left 
                 hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-400/10 
                 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <i className="ri-bar-chart-line text-2xl text-indigo-400" />
                  <div>
                    <h3 className="font-semibold">Analytics</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Coming soon</p>
                  </div>
                </div>
              </button>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}

