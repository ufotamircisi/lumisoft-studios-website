"use client";

import { useEffect } from "react";
import { getStoreDestination, REDIRECT_FLAG } from "@/lib/midchainRelease";

export default function MidchainStoreRedirect() {
  useEffect(() => {
    const state = window as unknown as Record<string, unknown>;
    if (state[REDIRECT_FLAG]) return;
    const destination = getStoreDestination(navigator.userAgent, navigator.maxTouchPoints);
    if (destination) {
      state[REDIRECT_FLAG] = true;
      window.location.replace(destination);
    }
  }, []);

  return null;
}
