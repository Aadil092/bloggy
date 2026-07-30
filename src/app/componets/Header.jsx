"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Slot } from "@radix-ui/react-slot";

import { Dialog, DialogContent, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
} from "@/components/ui/menubar";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import ThemeToggle from "./ThemeToggle";
import SearchArticlesDialog from "./SearchArticlesDialog";
import { ClerkButtons } from "../components/ClerkButtons";

export default function Header() {
  
  return (
    <header className="sticky top-0 z-50 max-w-full flex flex-row justify-between items-center my-2 mx-2 sm:mx-3 lg:mx-33 px-2 sm:px-3 py-2 sm:py-3 rounded-3xl sm:rounded-full">
      <Link href="/">
        <h1 className="text-3xl sm:text-4xl lg:text-3xl font-semibold tracking-wide ms-1 sm:ms-3">
          Bloggy
        </h1>
      </Link>

      <Menubar className="hidden lg:flex flex-row gap-2 bg-transparent border-none shadow-none">
        <MenubarMenu>
          <MenubarTrigger className="group relative px-4 py-2 rounded-full font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none ring-1 ring-white/0 hover:ring-white/60 hover:ring-offset-2 hover:ring-offset-transparent">
            <Link href="/">Home</Link>
          </MenubarTrigger>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger className="group relative px-4 py-2 rounded-full font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none ring-1 ring-white/0 hover:ring-white/60 hover:ring-offset-2 hover:ring-offset-transparent">
            <Link href="/categories/all" className="relative z-10">
              Categories
            </Link>
          </MenubarTrigger>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger className="group relative px-4 py-2 rounded-md font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none ring-1 ring-white/0 hover:ring-white/60 hover:ring-offset-2 hover:ring-offset-transparent">
            <span className="inline-block relative z-10">Dashboard</span>
          </MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              <Link
                href="/dashboard/overview"
                className="block rounded-md px-2 py-1 transition-all hover:bg-white/10"
              >
                Overview
              </Link>
            </MenubarItem>
            <MenubarItem>
              <Link
                href="/dashboard/article"
                className="block rounded-md px-2 py-1 transition-all hover:bg-white/10"
              >
                Create Article
              </Link>
            </MenubarItem>
            <MenubarItem>
              <Link
                href="/dashboard/article/all"
                className="block rounded-md px-2 py-1 transition-all hover:bg-white/10"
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
          <MenubarTrigger className="group relative px-4 py-2 rounded-md font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none ring-1 ring-white/0 hover:ring-white/60 hover:ring-offset-2 hover:ring-offset-transparent">
            <span className="inline-block relative z-10">Pages</span>
          </MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              <Link
                href="/pages/about"
                className="block rounded-md px-2 py-1 transition-all hover:bg-white/10"
              >
                About
              </Link>
            </MenubarItem>
            <MenubarItem>
              <Link
                href="/pages/contact"
                className="block rounded-md px-2 py-1 transition-all hover:bg-white/10"
              >
                Contact
              </Link>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>

      <div className="flex gap-2 sm:gap-3 items-center">
        <ThemeToggle />

        
          <Dialog>
            <DialogTrigger asChild>
              <Slot>
                <Link href="/bookmarks" className="btn">
                  <i className="ri-bookmark-line text-2xl" />
                </Link>
              </Slot>
            </DialogTrigger>

            <DialogContent className="text-2xl bg-[#050110] border border-gray-800">
              <DialogHeader>
                <h3>Bookmarked Articles</h3>
              </DialogHeader>

              <div className="overflow-y-auto mt-6 space-y-4 pr-2 w-full">
                <div className="mb-2 text-sm text-gray-400">
                  Click “Bookmark” on an article to see it here.
                </div>
              </div>
            </DialogContent>
          </Dialog>
        

        <SearchArticlesDialog />

        {/* Mobile: hamburger + menu items */}
        <Sheet>
          <SheetTrigger>
            <i className="fas fa-bars text-2xl me-3" aria-label="Open menu" />
          </SheetTrigger>
          <SheetContent className="border border-[#110c1f]" suppressHydrationWarning>
            <SheetHeader>
              <SheetTitle>Bloggy</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-4 mt-6">
              <Link href="/"> 
                <div className="flex items-center gap-3"><i className="fas fa-home" /> Home</div>
              </Link>
              <Link href="/categories/all">
                <div className="flex items-center gap-3"><i className="fas fa-list" /> Categories</div>
              </Link>
              <Link href="/dashboard/overview">
                <div className="flex items-center gap-3"><i className="fas fa-tachometer-alt" /> Dashboard</div>
              </Link>
              <Link href="/pages/about">
                <div className="flex items-center gap-3"><i className="fas fa-info-circle" /> About</div>
              </Link>
              <Link href="/pages/contact">
                <div className="flex items-center gap-3"><i className="fas fa-envelope" /> Contact</div>
              </Link>
              <div>
                <ClerkButtons />
              </div>
            </nav>
          </SheetContent>
        </Sheet>

        <div className="hidden lg:flex items-center gap-3">
          <ClerkButtons />
        </div>

      </div>
    </header>
  );
}

