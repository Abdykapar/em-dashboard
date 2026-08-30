"use client";

import { Box, IconButton } from "@mui/material";
import React, { ElementType, useCallback, useMemo } from "react";
import ArrowLeft from "./icons/ArrowLeft";
import {
  ADMIN_LINKS,
  menuItems,
  OWNER_LINKS,
  PERMISSIONS,
} from "@/utils/contstants";
import LogoutIcon from "./icons/LogoutIcon";
import SettingsIcon from "./icons/SettingsIcon";
import ProfileIcon from "./icons/ProfileIcon";
import theme from "@/theme";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import usePathHook from "@/hooks/usePathHook";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useLocalStorage } from "usehooks-ts";
import {
  selectSelectedModules,
  setCurrentUser,
  setSidebarSettings,
  setUserModules,
  setUserRole,
} from "@/store/slices/userSlice";
import useThemeMode from "@/hooks/useThemeMode";
import { useUnreadChatCount } from "@/hooks/useUnreadChatCount";

function SidebarItem({
  name,
  Icon,
  href,
  childItems,
  badgeCount,
}: {
  name: string;
  Icon: ElementType;
  href: string;
  childItems: Array<{ href: string; name: string }>;
  badgeCount?: number;
}) {
  const pathname = usePathname();
  const { isActive } = usePathHook();

  const hasChilren = useMemo(() => !!childItems?.length, [childItems]);

  const active = useMemo(() => isActive(href), [href, isActive]);

  const selected = useMemo(() => {
    return active && !childItems?.length;
  }, [active, childItems]);

  return (
    <>
      <Link href={`/${hasChilren ? childItems[0].href : href}`}>
        <div
          className={`em-sidebar__menu-item ${active && "active"} ${selected && "selected"}`}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <Icon
                color={
                  active
                    ? "var(--mui-palette-info-main)"
                    : "var(--mui-palette-grey-100)"
                }
              />
              {name}
              {!!badgeCount && (
                <Box
                  sx={{
                    minWidth: "20px",
                    height: "20px",
                    padding: "0 6px",
                    borderRadius: "10px",
                    backgroundColor: "var(--mui-palette-info-main)",
                    color: "#fff",
                    fontSize: "12px",
                    lineHeight: "20px",
                    textAlign: "center",
                  }}
                >
                  {badgeCount > 99 ? "99+" : badgeCount}
                </Box>
              )}
            </Box>

            {!!childItems?.length && (
              <Box
                sx={{
                  transform: active ? "rotate(270deg)" : "rotate(180deg)",
                  path: {
                    stroke: active
                      ? "var(--mui-palette-info-main)"
                      : "var(--mui-palette-grey-100)",
                  },
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <ArrowLeft />
              </Box>
            )}
          </Box>
        </div>
      </Link>

      {active &&
        childItems?.map((child) => (
          <Link href={`/${child.href}`} key={child?.name + " child"}>
            <div
              className={
                pathname === `/${child.href}`
                  ? "em-sidebar__menu-item primary selected"
                  : "em-sidebar__menu-item"
              }
            >
              {child.name}
            </div>
          </Link>
        ))}
    </>
  );
}

export default function Sidebar() {
  const { isActive } = usePathHook();
  const user = useAppSelector((state) => state.user.currentUser);
  const selectedModules = useAppSelector(selectSelectedModules);
  const isAdminMenu = useAppSelector(
    (state) => state.user.sidebarSettings?.isAdminMode,
  );
  const { isDarkMode } = useThemeMode();
  const unreadChatCount = useUnreadChatCount();

  const [, , removeAuth] = useLocalStorage("auth", null);
  const [, , removeUser] = useLocalStorage("user", null);
  const dispatch = useAppDispatch();
  const route = useRouter();

  const validPath = useCallback(
    (path: string) =>
      selectedModules.some((module) => {
        if (module.code_name === PERMISSIONS.BUILDINGS) {
          return module.permissions?.some?.find(
            (i) => i.codename === "manage_buildings",
          )?.value && path === "objects"
            ? true
            : module.permissions?.full?.value && path === "buildings"
              ? true
              : false;
        }
        if (module.code_name === PERMISSIONS.CLIENTS) {
          return module.permissions?.some?.find(
            (i) => i.codename === "manage_clients",
          )?.value && path === "admin_clients"
            ? true
            : module.permissions?.full?.value && path === "owner_clients"
              ? true
              : false;
        }
        if (module.code_name === PERMISSIONS.BUILDINGS) {
          return module.permissions?.some?.find(
            (i) => i.codename === "manage_buildings",
          )?.value && path === "objects"
            ? true
            : module.permissions?.full?.value && path === "buildings"
              ? true
              : false;
        }
        return path === module.code_name;
      }),
    [selectedModules],
  );

  const filteredMenus = useMemo(() => {
    if (user?.is_owner) {
      if (isAdminMenu) {
        return menuItems.filter((item) =>
          ADMIN_LINKS.includes(`/${item.href}`),
        );
      }
      return menuItems.filter((item) => OWNER_LINKS.includes(`/${item.href}`));
    } else if (user?.is_administrator)
      return menuItems.filter((item) => ADMIN_LINKS.includes(`/${item.href}`));
    return menuItems.filter((item) => {
      return validPath(item.key);
    });
  }, [isAdminMenu, user?.is_administrator, user?.is_owner, validPath]);

  const handleLogout = () => {
    removeAuth();
    removeUser();
    dispatch(setCurrentUser(null));
    dispatch(setUserModules([]));
    dispatch(setUserRole(null));
    dispatch(setSidebarSettings({ isAdminMode: false }));

    route.push("/login");
  };

  const handleChangeMenu = useCallback(
    (value: boolean) => {
      dispatch(setSidebarSettings({ isAdminMode: value }));
    },
    [dispatch],
  );

  return (
    <div className="em-sidebar">
      <div className="em-sidebar__logo-wrapper">
        <div className="em-sidebar__logo">
          {isDarkMode ? (
            <img
              src="/logo-2.png"
              alt="Nurkeldi Kurulush"
              width={104}
              height={35}
            />
          ) : (
            <img
              src="/logo.png"
              alt="Nurkeldi Kurulush"
              width={104}
              height={35}
            />
          )}
        </div>
        {/* <IconButton>
          <ArrowLeft />
        </IconButton> */}
      </div>

      <div className="em-sidebar__menu">
        {isAdminMenu ? (
          <Box sx={{ display: "flex" }}>
            <IconButton onClick={() => handleChangeMenu(false)}>
              <ArrowLeft />
            </IconButton>
          </Box>
        ) : null}
        {filteredMenus.map(({ name, Icon, href, key, children }, index) => (
          <SidebarItem
            key={`${href}` + index}
            name={name}
            href={`${href ?? key}`}
            Icon={Icon}
            childItems={children ?? []}
            badgeCount={key === PERMISSIONS.CHAT ? unreadChatCount : undefined}
          />
        ))}
      </div>

      <div className="em-sidebar__footer">
        <div className="em-sidebar__footer-item">
          <IconButton onClick={handleLogout}>
            <LogoutIcon />
          </IconButton>
        </div>
        <div className="em-sidebar__footer-item">
          <IconButton onClick={() => route.push("/settings")}>
            <SettingsIcon
              color={
                isActive("settings")
                  ? theme.palette.text.secondary
                  : theme.palette.grey[100]
              }
            />
          </IconButton>
        </div>
        {/* <div className='em-sidebar__footer-item'>
          <ChatIcon />
        </div> */}
        {user?.is_owner && (
          <div className="em-sidebar__footer-item">
            <IconButton onClick={() => handleChangeMenu(true)}>
              <ProfileIcon
                color={
                  isAdminMenu
                    ? "var(--mui-palette-info-main)"
                    : "var(--mui-palette-grey-100)"
                }
              />
            </IconButton>
          </div>
        )}
      </div>
    </div>
  );
}
