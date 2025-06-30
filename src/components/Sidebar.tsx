"use client";

import { Box, IconButton, Stack } from "@mui/material";
import React, { useMemo } from "react";
import ArrowLeft from "./icons/ArrowLeft";
import { menuItems } from "@/utils/contstants";
import LogoutIcon from "./icons/LogoutIcon";
import SettingsIcon from "./icons/SettingsIcon";
import ChatIcon from "./icons/ChatIcon";
import ProfileIcon from "./icons/ProfileIcon";
import theme from "@/theme";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BaseText from "./elements/Texts";

function SidebarItem({
  name,
  Icon,
  href,
  children,
}: {
  name: string;
  Icon: any;
  href: string;
  children: Array<{ key: string; name: string }>;
}) {
  const pathname = usePathname();

  const active = useMemo(() => {
    return pathname === `/${href}` || pathname.startsWith(`/${href}`);
  }, [href]);

  const selected = useMemo(() => {
    return active && !children?.length;
  }, [active, children]);

  return (
    <>
      <Link href={`/${href}`}>
        <div
          className={`em-sidebar__menu-item ${active && "active"} ${
            selected && "selected"
          }`}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Box sx={{ display: "flex", gap: "1rem" }}>
              <Icon
                color={
                  active
                    ? theme.palette.text.secondary
                    : theme.palette.grey[100]
                }
              />
              {name}
            </Box>

            {!!children?.length && (
              <Box
                sx={{
                  transform:
                    pathname === `/${href}`
                      ? "rotate(270deg)"
                      : "rotate(180deg)",
                  path: {
                    stroke:
                      pathname === `/${href}`
                        ? "var(--mui-palette-text-primary)"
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

      {children?.map((child) => (
        <Link href={`/${child.key}`} key={child?.name + " child"}>
          <div
            className={
              pathname === `/${child.key}`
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
  return (
    <div className='em-sidebar'>
      <div className='em-sidebar__logo-wrapper'>
        <div className='em-sidebar__logo'>EM16</div>
        <IconButton>
          <ArrowLeft />
        </IconButton>
      </div>

      <div className='em-sidebar__menu'>
        {menuItems.map(({ name, Icon, key, children }) => (
          <SidebarItem
            key={key}
            name={name}
            href={key}
            Icon={Icon}
            children={children}
          />
        ))}
      </div>

      <div className='em-sidebar__footer'>
        <div className='em-sidebar__footer-item'>
          <LogoutIcon />
        </div>
        <div className='em-sidebar__footer-item'>
          <SettingsIcon />
        </div>
        <div className='em-sidebar__footer-item'>
          <ChatIcon />
        </div>
        <div className='em-sidebar__footer-item'>
          <ProfileIcon />
        </div>
      </div>
    </div>
  );
}
