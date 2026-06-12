"use client";

import React, { useState } from "react";
import { Header, Footer } from "@/app/componets/index";

const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Demo only: wire this to Supabase/Email service later.
    await new Promise((r) => setTimeout(r, 600));

    alert("Message sent! (Demo) ");
    setName("");
    setEmail("");
    setMessage("");
    setLoading(false);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-dots-animated bg-transparent text-white px-5 lg:px-20 py-10 mt-10">
        <section className="max-w-5xl mx-auto">
          {/* Hero Card */}
          <div className="relative overflow-hidden rounded-2xl p-px bg-linear-to-br from-indigo-500/40 via-purple-500/25 to-pink-500/35 dark:from-indigo-500/30 dark:via-purple-500/20 dark:to-pink-500/25">
            <div className="absolute inset-0 bg-linear-to-br from-indigo-500/10 via-purple-500/5 to-pink-500/10 dark:from-indigo-500/20 dark:via-purple-500/10 dark:to-pink-500/20" />
            <div className="relative p-8 md:p-12 rounded-[11px] bg-white/90 dark:bg-[#0b0b24]">
              <p className="text-indigo-300 font-semibold tracking-wide dark:text-indigo-300">
                CONTACT
              </p>
              <h1 className="text-3xl md:text-5xl font-bold mt-3 text-black dark:text-white">
                Let’s talk.
              </h1>
              <p className="text-gray-700 dark:text-gray-300 mt-4 leading-relaxed max-w-2xl">
                Have an idea, feedback, or want to collaborate? Send a message
                and we’ll get back to you.
              </p>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    icon: "ri-mail-line",
                    color: "text-indigo-400 dark:text-indigo-300",
                    title: "Email",
                    text: "support@bloggy.com",
                  },
                  {
                    icon: "ri-map-pin-line",
                    color: "text-purple-400 dark:text-purple-300",
                    title: "Location",
                    text: "Remote • Worldwide",
                  },
                  {
                    icon: "ri-time-line",
                    color: "text-pink-400 dark:text-pink-300",
                    title: "Response",
                    text: "Within 24-48 hours",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl p-px bg-linear-to-br from-indigo-500/25 via-purple-500/15 to-pink-500/20 dark:from-indigo-500/20 dark:via-purple-500/15 dark:to-pink-500/15"
                  >
                    <div className="rounded-[13px] border border-white/10 dark:border-white/10 bg-[#050110] dark:bg-[#050110] p-5">
                      <i className={`${item.icon} text-2xl ${item.color}`} />
                      <h3 className="mt-3 font-semibold text-black dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl p-px bg-linear-to-br from-indigo-500/25 via-purple-500/15 to-pink-500/20 dark:from-indigo-500/20 dark:via-purple-500/15 dark:to-pink-500/15"
            >
              <div className="rounded-[15px] bg-[#0b0b24] dark:bg-[#0b0b24] border border-white/10 p-7">
                <h2 className="text-2xl font-bold text-black dark:text-white">
                  Send a message
                </h2>
                <p className="text-gray-700 dark:text-gray-300 mt-2">
                  This is a UI demo — connect it to your backend later.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-black dark:text-white">
                      Name
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-[#1a1a3d] text-white outline-none border border-white/10 focus:border-indigo-400"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-black dark:text-white">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-[#1a1a3d] text-white outline-none border border-white/10 focus:border-indigo-400"
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-black dark:text-white">
                      Message
                    </label>
                    <textarea
                      rows={6}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-[#1a1a3d] text-white outline-none border border-white/10 focus:border-indigo-400"
                      placeholder="Write your message..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-linear-to-r from-indigo-500 to-pink-500 px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition disabled:opacity-50"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </div>
            </form>

            <aside className="rounded-2xl p-px bg-linear-to-br from-indigo-500/25 via-purple-500/15 to-pink-500/20 dark:from-indigo-500/20 dark:via-purple-500/15 dark:to-pink-500/15">
              <div className="rounded-[15px] border border-white/10 bg-[#0b0b24] p-7">
                <h2 className="text-2xl font-bold text-black dark:text-white">
                  Why contact us?
                </h2>
                <p className="text-gray-700 dark:text-gray-300 mt-2">
                  We’re here to help you build better stories.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="rounded-xl border border-white/10 bg-[#050110] p-5">
                    <i className="ri-sparkling-line text-2xl text-indigo-300 dark:text-indigo-300" />
                    <h3 className="mt-3 font-semibold text-black dark:text-white">
                      Feature requests
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">
                      Tell us what you want to see in Bloggy.
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#050110] p-5">
                    <i className="ri-bug-line text-2xl text-purple-300 dark:text-purple-300" />
                    <h3 className="mt-3 font-semibold text-black dark:text-white">
                      Bug reports
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">
                      Share issues so we can fix them faster.
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#050110] p-5">
                    <i className="ri-hand-heart-line text-2xl text-pink-300 dark:text-pink-300" />
                    <h3 className="mt-3 font-semibold text-black dark:text-white">
                      Partnerships
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">
                      Let’s collaborate on content and tools.
                    </p>
                  </div>
                </div>

                <div className="mt-7 rounded-xl bg-linear-to-r from-indigo-500/15 to-pink-500/15 border border-white/10 p-5">
                  <p className="text-gray-700 dark:text-gray-300 text-sm">
                    Tip: You can connect this form to Supabase (table insert) or
                    to an email service.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ContactPage;

