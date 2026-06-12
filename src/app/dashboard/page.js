"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Header, Footer } from "@/app/componets/index";

export default function DashboardRoot() {
  const router = useRouter();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050110] text-white px-5 lg:px-20 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl border border-white/10 bg-[#0b0b24] p-8">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-400 mt-2">
              Redirecting you to the overview...
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => router.push("/dashboard/overview")}
                className="px-6 py-3 rounded-full bg-linear-to-r from-indigo-500 to-pink-500 font-bold text-sm hover:opacity-90 transition"
              >
                Go to Overview
              </button>

              <button
                onClick={() => router.push("/dashboard/article/all")}
                className="px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-bold transition"
              >
                View Articles
              </button>
            </div>

            <div className="mt-6 text-sm text-gray-500">
              If this doesn’t work, use the menu to open the pages.
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

