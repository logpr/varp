"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { clearTravelling, noteIntent } from "@/components/shared-title";

/*
  Pressing an internal link notes which title, if any, should travel into
  the next page (see components/shared-title.tsx). The listeners capture, so
  they run before the link starts the navigation. Landing clears it.
*/
export function Navigated() {
  const pathname = usePathname();

  useEffect(() => {
    document.addEventListener("pointerdown", noteIntent, true);
    document.addEventListener("click", noteIntent, true);
    return () => {
      document.removeEventListener("pointerdown", noteIntent, true);
      document.removeEventListener("click", noteIntent, true);
    };
  }, []);

  useEffect(() => {
    clearTravelling();
  }, [pathname]);

  return null;
}
