// app/services/http.ts
import { cookies } from 'next/headers';
import { ApiError } from './errors';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

type Init = RequestInit & {
  auth?: { token?: string } | false; // false = explicitly no auth header
};

export async function apiFetch<T>(path: string, init: Init = {}): Promise<T> {
  const url = path.startsWith('http') ? path : `${API_URL}${path}`;

  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json');

  // auth handling (server)
  if (init.auth !== false) {
    const cookieStore = await cookies();
    const token = init.auth?.token ?? cookieStore.get('auth_token')?.value;
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(url, {
    ...init,
    headers,
    // You can pass Next.js caching hints from callers if you want:
    // cache: "no-store", next: { revalidate: 0 }
  });

  if (!res.ok) {
    let detail: unknown;
    try {
      detail = await res.json();
    } catch {
      /* ignore */
    }
    throw new ApiError(res.status, res.statusText, detail);
  }

  // empty body?
  if (res.status === 204) return undefined as unknown as T;

  return (await res.json()) as T;
}
