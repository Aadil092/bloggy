import { clsx } from "clsx";

// Lightweight `cn` helper used by shadcn/ui components.
// If you prefer not to add deps, replace clsx usage with a simple join.
export function cn(...inputs) {
  return clsx(inputs);
}

