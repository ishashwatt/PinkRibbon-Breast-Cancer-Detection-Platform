import { queryClient } from "./queryClient";

/**
 * Generic API request wrapper
 */
export async function apiRequest<T>(
  method: "GET" | "POST" | "PATCH" | "DELETE",
  endpoint: string,
  options?: {
    body?: unknown;
    headers?: Record<string, string>;
  }
): Promise<T> {
  const url = new URL(endpoint, import.meta.env.VITE_API_URL || "http://localhost:5000");

  const response = await fetch(url.toString(), {
    method,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    body: options?.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || `API Error: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Make POST request and invalidate cache
 */
export async function mutateAPI<T>(
  endpoint: string,
  body: unknown,
  invalidateKeys?: string[]
): Promise<T> {
  const result = await apiRequest<T>("POST", endpoint, { body });
  
  if (invalidateKeys) {
    invalidateKeys.forEach(key => {
      queryClient.invalidateQueries({ queryKey: [key] });
    });
  }

  return result;
}
