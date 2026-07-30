"use client";

import React from "react";
import { Header, Footer } from "@/app/componets/index";

const AboutPage = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-dots-animated  px-5 lg:px-20 py-10 mt-10">
        <section className="max-w-5xl mx-auto">
          {/* Hero Card */}
          <div className="relative overflow-hidden  border rounded-2xl">
            <div className="absolute inset-0" />
            <div className="relative p-8 md:p-12 rounded-[11px]">
              <p className="text-indigo-700 font-semibold tracking-wide ">
                ABOUT BLOGGY
              </p>
              <h1 className="text-3xl text-transparent bg-clip-text bg-[linear-gradient(90deg,#a78bfa,#f472b6,#22d3ee)] md:text-5xl font-bold mt-3">
                Read. Write. Learn.
              </h1>
              <p className=" mt-4 leading-relaxed max-w-2xl">
                Bloggy is a modern blogging platform built with Next.js and
                Supabase. Create posts, manage your content, and share your
                ideas with a clean and responsive UI.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-indigo-500/15 text-indigo-800 dark:text-indigo-400 border border-indigo-400/30">
                  Next.js App Router
                </span>
                <span className="px-4 py-2 rounded-full bg-purple-500/15 text-purple-800 dark:text-purple-400 border border-purple-400/30">
                  Supabase Storage + DB
                </span>
                <span className="px-4 py-2 rounded-full bg-pink-500/15 text-pink-800 dark:text-pink-400 border border-pink-400/30">
                  Fast & Secure UI
                </span>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className=" border rounded-2xl ">
              <div className="rounded-[15px] border border-white/10 dark:border-white/10 p-6">
                <i className="ri-edit-line text-3xl text-indigo-500" />
                <h2 className="text-xl font-semibold mt-3">
                  Write with ease
                </h2>
                <p className="text-gray-700 mt-2 leading-relaxed">
                  Publish articles quickly with image upload and clean content
                  fields.
                </p>
              </div>
            </div>

            <div className=" border rounded-2xl">
              <div className="rounded-[15px]  border border-white/10 dark:border-white/10 p-6">
                <i className="ri-layout-grid-line text-3xl text-purple-500 dark:text-purple-400" />
                <h2 className="text-xl font-semibold mt-3">
                  Discover categories
                </h2>
                <p className="text-gray-700  mt-2 leading-relaxed">
                  Browse posts by category and find content that matches your
                  interests.
                </p>
              </div>
            </div>

            <div className=" border rounded-2xl ">
              <div className="rounded-[15px] border border-white/10 dark:border-white/10 p-6">
                <i className="ri-shield-check-line text-3xl text-pink-400 dark:text-pink-500" />
                <h2 className="text-xl font-semibold mt-3 ">
                  Built for reliability
                </h2>
                <p className="text-gray-700 mt-2 leading-relaxed">
                  Use Supabase for scalable storage and data management.
                </p>
              </div>
            </div>
          </div>

          {/* Why Section */}
          <section className="mt-10  border rounded-2xl">
            <div className="rounded-[15px]  border border-white/10 dark:border-white/10 p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-indigo-500 to-pink-500 flex items-center justify-center">
                  <i className="ri-flashlight-line text-xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold ">
                    Why Bloggy?
                  </h2>
                  <p className="text-gray-700 mt-2 leading-relaxed">
                    Because blogging should feel effortless—beautiful UI,
                    smooth navigation, and a strong backend foundation.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;

