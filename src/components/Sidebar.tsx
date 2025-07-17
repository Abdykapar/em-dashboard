"use client";

import { Box, IconButton } from "@mui/material";
import React, { ElementType, useMemo } from "react";
import ArrowLeft from "./icons/ArrowLeft";
import { menuItems } from "@/utils/contstants";
import LogoutIcon from "./icons/LogoutIcon";
import SettingsIcon from "./icons/SettingsIcon";
import ChatIcon from "./icons/ChatIcon";
import ProfileIcon from "./icons/ProfileIcon";
import theme from "@/theme";
import Link from "next/link";
import { usePathname } from "next/navigation";
import usePathHook from "@/hooks/usePathHook";

function SidebarItem({
  name,
  Icon,
  href,
  childItems,
}: {
  name: string;
  Icon: ElementType;
  href: string;
  childItems: Array<{ key: string; name: string }>;
}) {
  const pathname = usePathname();
  const { isActive } = usePathHook();

  const hasChilren = useMemo(() => !!childItems?.length, [childItems]);

  const active = useMemo(() => isActive(href), [href]);

  const selected = useMemo(() => {
    return active && !childItems?.length;
  }, [active, childItems]);

  return (
    <>
      <Link href={`/${hasChilren ? childItems[0].key : href}`}>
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

            {!!childItems?.length && (
              <Box
                sx={{
                  transform: active ? "rotate(270deg)" : "rotate(180deg)",
                  path: {
                    stroke: active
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

      {active &&
        childItems?.map((child) => (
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
  const { isActive } = usePathHook();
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
            childItems={children ?? []}
          />
        ))}
      </div>

      <div className='em-sidebar__footer'>
        <div className='em-sidebar__footer-item'>
          <Link href='/logout'>
            <LogoutIcon />
          </Link>
        </div>
        <div className='em-sidebar__footer-item'>
          <Link href='/settings'>
            <SettingsIcon
              color={
                isActive("settings")
                  ? theme.palette.text.secondary
                  : theme.palette.grey[100]
              }
            />
          </Link>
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
