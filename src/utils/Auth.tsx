"use client";

import { useRouter } from "next/navigation";
import React from "react";
import { useLocalStorage } from "usehooks-ts";

export default function Auth({ children }: { children: React.ReactNode }) {
  const [auth] = useLocalStorage("auth", { token: "", refresh: "" });
  const navigate = useRouter();

  if (!auth.token) {
    navigate.push("/login");
    return;
  }

  return <>{children}</>;
}
