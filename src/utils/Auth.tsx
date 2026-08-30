"use client";

import { getCurrentUser } from "@/services/auth.service";
import { getRoleModules } from "@/services/role.service";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectSelectedModules,
  setCurrentUser,
  setUserModules,
  setUserRole,
} from "@/store/slices/userSlice";
import { usePathname, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLocalStorage } from "usehooks-ts";
import {
  ADMIN_LINKS,
  filterModulesByMainPermissions,
  OWNER_LINKS,
  PERMISSIONS,
  PERMISSIONS_LINKS,
} from "./contstants";

export default function Auth({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [auth] = useLocalStorage("auth", { token: "", refresh: "" });
  const navigate = useRouter();
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const user = useAppSelector((state) => state.user.currentUser);
  const selectedModules = useAppSelector(selectSelectedModules);
  const modulesFetchedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fetchData = useCallback(async () => {
    let currentUser = user;
    if (!user) {
      currentUser = await getCurrentUser();
      dispatch(setCurrentUser(currentUser));
    }

    if (currentUser?.is_owner) {
      if (
        [...OWNER_LINKS, ...ADMIN_LINKS].some((link) =>
          pathname.startsWith(link),
        ) === false
      ) {
        navigate.push(OWNER_LINKS[0]);
      }
      return;
    }

    let modulesForCheck = selectedModules;
    let firstModule = modulesForCheck[0];

    if (modulesForCheck.length === 0 && !modulesFetchedRef.current) {
      modulesFetchedRef.current = true;
      const role = await getRoleModules(currentUser?.role?.id ?? "");

      dispatch(setUserRole(role));

      const nextSelectedModules = filterModulesByMainPermissions(role.modules);

      dispatch(setUserModules(nextSelectedModules));

      modulesForCheck = nextSelectedModules;
      firstModule = nextSelectedModules[0];
    }

    const validPath = [...modulesForCheck, { code_name: "settings" }].some(
      (module) => {
        const link = PERMISSIONS_LINKS[module.code_name];
        return link ? pathname.startsWith(link) : false;
      },
    );

    if (!validPath) {
      if (
        modulesForCheck.some(
          (i) =>
            i.code_name === "buildings" &&
            i.permissions?.some?.find((s) => s.codename === "manage_buildings")
              ?.value,
        )
      ) {
        navigate.push(PERMISSIONS_LINKS[PERMISSIONS.OBJECTS]);
      } else if (
        modulesForCheck.some(
          (i) => i.code_name === "clients" && i.permissions?.full?.value,
        )
      ) {
        navigate.push(PERMISSIONS_LINKS[PERMISSIONS.OWNER_CLIENTS]);
      } else if (firstModule?.code_name)
        navigate.push(PERMISSIONS_LINKS[firstModule.code_name]);
    }
  }, [dispatch, navigate, pathname, selectedModules, user]);

  useEffect(() => {
    if (mounted) {
      if (!auth.token) {
        navigate.push("/login");
      } else if (auth.token) {
        fetchData();
      }
    }
  }, [auth.token, navigate, mounted, fetchData]);

  if (!mounted || !auth.token) {
    return null;
  }

  return <>{children}</>;
}
