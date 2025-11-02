"use client";

import { getCurrentUser } from "@/services/auth.service";
import { getRoleModules } from "@/services/role.service";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCurrentUser,
  setUserModules,
  setUserRole,
} from "@/store/slices/userSlice";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useLocalStorage } from "usehooks-ts";
import { PERMISSIONS_LINKS } from "./contstants";
import { string } from "yup";

export default function Auth({ children }: { children: React.ReactNode }) {
  const [auth] = useLocalStorage("auth", { token: "", refresh: "" });
  const navigate = useRouter();
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const user = useAppSelector((state) => state.user.currentUser);

  useEffect(() => {
    if (!auth.token && typeof window !== "undefined") {
      navigate.push("/login");
    } else {
      fetchData();
    }
  }, [auth.token, navigate]);

  if (!auth.token) {
    return null;
  }

  const fetchData = async () => {
    let currentUser = user;
    if (!user) {
      currentUser = await getCurrentUser();
    }

    const role = await getRoleModules(currentUser?.role.id ?? "");

    dispatch(setUserRole(role));
    dispatch(setUserModules(role.modules));

    const firstModule = role.modules[0];

    if (
      !Object.values((v: string) => pathname.startsWith(v)) &&
      PERMISSIONS_LINKS[firstModule.code_name]
    ) {
      navigate.push(PERMISSIONS_LINKS[firstModule.code_name]);
    }
  };

  return <>{children}</>;
}
