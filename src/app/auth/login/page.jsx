"use client";

import React from "react";
import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#050110] text-white flex items-center justify-center px-5">
      <div className="w-full max-w-md">
        <SignIn routing="hash" />
      </div>
    </main>
  );
}



