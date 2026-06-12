"use client";

import { Dialog, DialogContent, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
} from "@/components/ui/menubar";
import Link from "next/link";
import React from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Slot } from "@radix-ui/react-slot";
import ThemeToggle from "./ThemeToggle";
import { ClerkButtons } from "../components/ClerkButtons";
import SearchArticlesDialog from "./SearchArticlesDialog";

export default function Header() {
  return (
    <header
      className="sticky top-0 z-50 max-w-full flex flex-row justify-between items-center my-2 mx-2 sm:mx-3 lg:mx-33 px-2 sm:px-3 py-2 sm:py-3 rounded-3xl sm:rounded-full"
    >
      <Link href="/">
        <h1 className="text-3xl sm:text-4xl lg:text-3xl font-semibold tracking-wide ms-1 sm:ms-3 ">
          Bloggy
        </h1>
      </Link>

      <Menubar className="hidden lg:flex flex-row gap-2 bg-transparent border-none shadow-none">
        <MenubarMenu>
          <MenubarTrigger className="group relative px-4 py-2  rounded-full font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none ring-1 ring-white/0 hover:ring-white/60 hover:ring-offset-2 hover:ring-offset-transparent">
            <Link href="/">Home</Link>
          </MenubarTrigger>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger className="group relative px-4 py-2  rounded-full font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none ring-1 ring-white/0 hover:ring-white/60 hover:ring-offset-2 hover:ring-offset-transparent">
            <Link
              href="/categories/all"
              className="relative z-10 "
            >
              Categories
            </Link>
          </MenubarTrigger>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger className="group relative px-4 py-2  rounded-full font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none ring-1 ring-white/0 hover:ring-white/60 hover:ring-offset-2 hover:ring-offset-transparent">
            <span className="inline-block relative z-10">
              Dashboard
            </span>
          </MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              <Link
                href="/dashboard/overview"
                className="block rounded-md px-2 py-1 transition-all hover:bg-white/10 "
              >
                Overview
              </Link>
            </MenubarItem>
            <MenubarItem>
              <Link
                href="/dashboard/article"
                className="block rounded-md px-2 py-1 transition-all hover:bg-white/10 "
              >
                Create Article
              </Link>
            </MenubarItem>
            <MenubarItem>
              <Link
                href="/dashboard/article/all"
                className="block rounded-md px-2 py-1 transition-all hover:bg-white/10 "
              >
                Articles
              </Link>
            </MenubarItem>
            <MenubarItem>
              <Link
                href="/dashboard/profile"
                className="block rounded-md px-2 py-1 transition-all hover:bg-white/10"
              >
                Edit Profile
              </Link>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger className="group relative px-4 py-2  rounded-md font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none ring-1 ring-white/0 hover:ring-white/60 hover:ring-offset-2 hover:ring-offset-transparent">
            <span className="inline-block relative z-10">
              Pages
            </span>
          </MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              <Link
                href="/pages/about"
                className="block rounded-md px-2 py-1 transition-all hover:bg-white/10 "
              >
                About
              </Link>
            </MenubarItem>
            <MenubarItem>
              <Link
                href="/pages/contact"
                className="block rounded-md px-2 py-1 transition-all hover:bg-white/10 "
              >
                Contact
              </Link>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>

      {/* Right section (icons + dialogs) */}
      <div className="flex gap-2 sm:gap-3 items-center">
        <ThemeToggle />

        <Dialog>
          <DialogTrigger>
            <Slot>
              <Link href="/bookmarks" className="btn">
                <i className="ri-bookmark-line text-2xl" />
              </Link>
            </Slot>
          </DialogTrigger>
          <DialogContent className="text-2xl  bg-[#050110] border border-gray-800">
            <DialogHeader>
              <h3>Bookmarked Articles</h3>
            </DialogHeader>

            <div className="overflow-y-auto mt-6 space-y-4 pr-2 w-full">
              <div className="mb-2 text-sm text-gray-400">
                Click “Bookmark” on an article to see it here.
              </div>
              {/* <div className="flex items-center justify-between bg-[#0f0f0f] p-3 rounded-md">
                <div className="flex items-center gap-3">
                  <Link href="/">
                    <div className="flex items-center gap-3 bg-[#08081a] p-3 rounded-lg">
                      <img
                        width="100"
                        height="100"
                        src="https://img.icons8.com/plasticine/100/image.png"
                        alt="image"
                      />
                      <div>
                        <p className="font-medium">Example Article Title</p>
                        <p className="text-sm text-gray-400 flex items-center gap-1">
                          <i className="ri-eye-line" /> 123 Views
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
                <button className="bg-red-200 text-red-600 px-3 py-2 rounded-sm hover:text-red-700">
                  <i className="ri-delete-bin-line text-xl" />
                </button>
              </div> */}
            </div>
          </DialogContent>
        </Dialog>

        <SearchArticlesDialog />

        <div className="hidden lg:flex items-center gap-3">
          <ClerkButtons />
        </div>

        <Sheet>
          <SheetTrigger className="lg:hidden flex ">
            <i className="fas fa-bars text-2xl me-3" />
          </SheetTrigger>
          <SheetContent className=" border border-[#110c1f]" suppressHydrationWarning>
            <SheetHeader>
              <SheetTitle>Bloggy</SheetTitle>
              
            </SheetHeader>
            <nav className="flex flex-col gap-4 mt-6">
              <Link href="/dashboard/overview" className="flex items-center gap-3">
                <i className="fas fa-home" /> Dashboard
              </Link>
              <Link href="/dashboard/article/all" className="flex items-center gap-3">
                <i className="fas fa-book" /> Articles
              </Link>
              <Link href="/dashboard/profile" className="flex items-center gap-3">
                <i className="fas fa-user" /> Profile
              </Link>
              <Link href="/" className="flex items-center gap-3">
                <i className="fas fa-house" /> Home
              </Link>
              <i>
              <ClerkButtons/>
              </i>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

