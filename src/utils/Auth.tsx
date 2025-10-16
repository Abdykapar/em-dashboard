"use client";

import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useLocalStorage } from "usehooks-ts";

export default function Auth({ children }: { children: React.ReactNode }) {
  const [auth] = useLocalStorage("auth", { token: "", refresh: "" });
  const navigate = useRouter();

  useEffect(() => {
    if (!auth.token && typeof window !== 'undefined') {
      navigate.push("/login");
    }
  }, [auth.token, navigate]);

  if (!auth.token) {
    return null;
  }

  return <>{children}</>;
}
