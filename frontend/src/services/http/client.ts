import axios from 'axios';

/**
 * Pre-configured axios instance. Today it points at a placeholder base URL and
 * is unused by the mock services; it exists so the network seam is ready to be
 * wired to the real backend without touching feature code.
 */
export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  timeout: 15000,
});

/** Simulates network latency for mock services. */
export function delay<T>(value: T, ms = 400): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
