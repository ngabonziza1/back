// // src/lib/utils.ts
// import { type ClassValue, clsx } from "clsx";
// import { twMerge } from "tailwind-merge";

// /**
//  * Combines class names using clsx and tailwind-merge.
//  * This is the standard `cn` utility used in shadcn/ui.
//  */
// export function cn(...inputs: ClassValue[]) {
//   return twMerge(clsx(inputs));
// }

// src/lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}