import { httpClient, apiGet } from "./client";

/** Real backend endpoints bound to the axios instance. */
export const apiRoutes = {
  get: <T,>(path: string, config?: { params?: unknown }) => apiGet<T>(path, config),
  post: async <T,>(path: string, body?: unknown) => (await httpClient.post<T>(path, body)).data,
  put: async <T>(path: string, body?: unknown) => (await httpClient.put<T>(path, body)).data,
  delete: async <T>(path: string) => (await httpClient.delete<T>(path)).data,
};
