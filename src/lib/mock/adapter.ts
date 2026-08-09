import { httpClient } from "@/lib/api/client";
import type { AxiosAdapter, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { MOCK_ALL } from "./data";
import { resolveMock } from "./resolver";

/**
 * A custom axios adapter that serves the mock database in-place.
 * When NEXT_PUBLIC_API_URL is not set, requests to '/products', '/stores',
 * etc. resolve against MOCK_ALL so the production build works fully offline.
 */
function buildMockResponse(data: unknown, status = 200): AxiosResponse {
  return {
    data,
    status,
    statusText: "OK",
    headers: {},
    config: {} as InternalAxiosRequestConfig,
    request: {},
  };
}

export const mockAdapter: AxiosAdapter = async (config) => {
  const { url = "", method = "get", params, data } = config;
  const path = url.split("?")[0].replace(/\/+$/, "") || "/";

  // Allow a tiny artificial latency to feel real
  await new Promise((r) => setTimeout(r, 150 + Math.random() * 200));

  const query = { ...(params as Record<string, unknown>) };
  if (url.includes("?")) {
    // naive qs parse for server-mock parity
    new URLSearchParams(url.split("?")[1]).forEach((v, k) => (query[k] = v));
  }

  try {
    const resolved = resolveMock(path, query, data);
    if (resolved === undefined) {
      return buildMockResponse({ message: `Mock endpoint not found: ${path}` }, 404);
    }
    return buildMockResponse(resolved, 200);
  } catch (err) {
    return buildMockResponse({ message: String(err) }, 500);
  }
};

/** Enable the mock adapter — call once at module load in dev/demo. */
export function enableMockAdapter() {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_API_URL) {
    // no-op logging
  }
  httpClient.defaults.adapter = mockAdapter;
}
