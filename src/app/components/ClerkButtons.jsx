"use client";

import React, { useState } from "react";
import {
  SignInButton,
  SignOutButton,
  UserButton,
  useAuth,
} from "@clerk/nextjs";

export function ClerkButtons() {
  const { isSignedIn } = useAuth();
  const [showLogout, setShowLogout] = useState(false);

  // When user signs out, reset UI back to only UserButton.
  React.useEffect(() => {
    if (!isSignedIn) setShowLogout(false);
  }, [isSignedIn]);

  return (
    <div className="flex items-center gap-3">
      {isSignedIn ? (
        <>
          <UserButton />

          {!showLogout ? (
            <button
              type="button"
              onClick={() => setShowLogout(true)}
              className="bg-linear-to-r from-purple-500 to-pink-500 cursor-pointer text-[15px] font-bold px-6 py-3 rounded-full border-0"
            >
              Log out
            </button>
          ) : (
            <SignOutButton>
              <button
                type="button"
                className="bg-linear-to-r from-purple-500 to-pink-500 cursor-pointer text-[15px] font-bold px-6 py-3 rounded-full border-0"
              >
                Sign out
              </button>
            </SignOutButton>
          )}
        </>
      ) : (
        // Show Login button when signed out
        <SignInButton>
          <button
            type="button"
            className="bg-linear-to-r from-purple-500 to-pink-500 cursor-pointer text-[15px] font-bold px-6 py-3 rounded-full border-0"
          >
            Login
          </button>
        </SignInButton>
      )}
    </div>
  );
}




