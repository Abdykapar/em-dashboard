// app/services/http.ts
import { NOT_NEEDED_TOKEN_LINKS } from "@/utils/contstants";
import { ApiError } from "./errors";

export const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/`;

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
      if (typeof window === "undefined") {
        try {
          const { cookies } = await import("next/headers");
          const cookieStore = await cookies();
          token = cookieStore.get("auth_token")?.value ?? "";
        } catch {
          token = "";
        }
      } else {
        // Client side - use localStorage
        try {
          const auth = localStorage?.getItem("auth");
          token = auth ? JSON.parse(auth).token : "";
        } catch {
          token = "";
        }
      }
    }
  }
  const url = path.startsWith("http") ? path : `${API_URL}${path}`;

  const headers = new Headers(init.headers);
  const isFormData = init.body instanceof FormData;
  if (!headers.has("Content-Type") && !isFormData)
    headers.set("Content-Type", "application/json");

  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "";
  const shouldAttachAuth =
    token &&
    (pathname
      ? !NOT_NEEDED_TOKEN_LINKS.some((l) => pathname.startsWith(l))
      : true);

  if (shouldAttachAuth) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(url, {
    ...init,
    headers,
    credentials: "include",
  });

  if (!res.ok) {
    let detail: unknown;
    try {
      detail = await res.json();
    } catch {
      /* ignore */
    }
    if (res.status === 401) {
      console.log("Unauthorized access detected in apiFetch", res, detail);
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth");
        localStorage.removeItem("user");
        window.location.replace("/login");
      } else {
        throw new ApiError(res.status, res.statusText, detail);
      }
    } else throw new ApiError(res.status, res.statusText, detail);
  }

  // empty body?
  if (res.status === 204) return undefined as unknown as T;

  return (await res.json()) as T;
}
