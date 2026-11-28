"use client";

import { useEffect } from "react";
import { getStoreDestination, REDIRECT_FLAG } from "@/lib/ogrenimoDownload";

export default function OgrenimoStoreRedirect() {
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
