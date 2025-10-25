// app/services/http.ts
import { ApiError } from "./errors";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/`;

type Init = RequestInit & {
  auth?: { token?: string } | false;
};

export async function apiFetch<T>(path: string, init: Init = {}): Promise<T> {
  let token = "";

  // auth handling
  if (init.auth !== false) {
    if (init.auth?.token) {
      token = init.auth.token;
    } else {
      // Check if we're on server or client side
      if (typeof window === "undefined") {
        // Server side - use Next.js cookies with dynamic import
        try {
          const { cookies } = await import("next/headers");
          const cookieStore = await cookies();
          console.log("cookies", cookieStore);
          token = cookieStore.get("auth_token")?.value ?? "";
        } catch {
          // Fallback if next/headers is not available
          token = "";
        }
      } else {
        // Client side - use localStorage
        try {
          const auth = localStorage.getItem("auth");
          token = auth ? JSON.parse(auth).token : "";
        } catch {
          token = "";
        }
      }
    }
  }
  const url = path.startsWith("http") ? path : `${API_URL}${path}`;

  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");

  console.log("token", token);

  if (token) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(url, {
    ...init,
    headers,
    credentials: "include",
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
    if (res.status === 401) {
      // you could also handle a 401 error globally here
      // e.g. log out the user, redirect to login, etc.
      console.warn("Unauthorized - perhaps redirect to login?");
      localStorage.removeItem("auth");
      localStorage.removeItem("user");
      window.location.href = "/login";
    } else throw new ApiError(res.status, res.statusText, detail);
  }

  // empty body?
  if (res.status === 204) return undefined as unknown as T;

  return (await res.json()) as T;
}
