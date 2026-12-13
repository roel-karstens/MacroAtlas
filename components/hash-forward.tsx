"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const forwarded = new Set([
  "overview",
  "system",
  "value",
  "dynamics",
  "economy",
  "outlook",
  "indicators",
  "data-centers",
  "networks",
  "chips",
  "capabilities",
  "activity",
]);

/** Old theme-page fragments now live on the grid article. The hash is not sent to the server. */
export function DigitalHashForward() {
  const router = useRouter();
  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (!forwarded.has(id)) return;
    router.replace(`/topics/digital-infrastructure/can-the-grid-keep-up#${id}`);
  }, [router]);
  return null;
}
