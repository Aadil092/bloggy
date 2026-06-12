"use client";

import { ClerkProvider as ClerkProviderBase } from "@clerk/nextjs";

export default function AppClerkProvider({ children }) {
  return <ClerkProviderBase>{children}</ClerkProviderBase>;
}




