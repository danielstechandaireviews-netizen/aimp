"use client";

import { usePathname } from "next/navigation";

/** Renders its children everywhere except on the given paths (used to drop the site header/footer on standalone sales pages). */
export function HideOnPaths({ paths, children }: { paths: string[]; children: React.ReactNode }) {
  const pathname = usePathname();
  if (paths.some((p) => pathname.toLowerCase() === p.toLowerCase())) return null;
  return children;
}
