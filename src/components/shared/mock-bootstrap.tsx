"use client";

import { useEffect } from "react";
import { enableMockAdapter } from "@/lib/mock/adapter";

/**
 * Bootstraps the mock API adapter in the browser when no real backend URL
 * is configured. The services layer then resolves through axios against the
 * in-memory database with realistic latency.
 */
export function MockBootstrap() {
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_API_URL) {
      enableMockAdapter();
    }
  }, []);

  return null;
}
