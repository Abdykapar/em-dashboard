"use client";

import { IconButton } from "@mui/material";
import React, { useState } from "react";
import ArrowLeft from "./icons/ArrowLeft";
import { menuItems } from "@/utils/contstants";
import LogoutIcon from "./icons/LogoutIcon";
import SettingsIcon from "./icons/SettingsIcon";
import ChatIcon from "./icons/ChatIcon";
import ProfileIcon from "./icons/ProfileIcon";
import theme from "@/theme";

export default function Sidebar() {
  const [selected, setSelected] = useState("main");
  return (
    <div className='em-sidebar'>
      <div className='em-sidebar__logo-wrapper'>
        <div className='em-sidebar__logo'>EM16</div>
        <IconButton>
          <ArrowLeft />
        </IconButton>
      </div>

      <div className='em-sidebar__menu'>
        {menuItems.map(({ name, Icon, key }) => (
          <div
            className={
              selected === key
                ? "em-sidebar__menu-item active"
                : "em-sidebar__menu-item"
            }
            key={name}
            onClick={() => setSelected(key)}
          >
            <Icon
              color={
                selected === key
                  ? theme.palette.text.secondary
                  : theme.palette.grey[100]
              }
            />
            {name}
          </div>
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
