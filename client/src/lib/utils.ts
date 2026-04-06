import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// cn() merges Tailwind classes safely, resolving conflicts like
// "px-2 px-4" → "px-4" instead of leaving both (which Tailwind can't deduplicate)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
