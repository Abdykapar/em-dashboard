"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Notification from "./Notification";
import { Avatar } from "@mui/material";
import { useAppSelector } from "@/store/hooks";
import PrimaryButton from "../elements/buttons/Buttons";
import { useSyncAll } from "@/hooks/service/useSyncAll";
// import LinearLoader from "../elements/LinearLoader";

export default function Header() {
  const { isLoading, fetch } = useSyncAll();
  const pathname = usePathname();

  const user = useAppSelector((state) => state.user.currentUser);

  return (
    <div className="em-header">
      <div className="em-header__company">Nurkeldi Kurulush</div>
      <ul className="em-header__menus">
        {/* <li className='em-header__menu-item'>
          <Search />
        </li> */}
        {/* <li className='em-header__menu-item'>14:45</li> */}
        {(user?.is_owner || pathname === "/users") && (
          <li className="em-header__menu-item">
            <PrimaryButton
              label="Обновить"
              onClick={fetch}
              loading={isLoading}
            />
          </li>
        )}
        <li className="em-header__menu-item">
          <Notification />
        </li>
        <li className="em-header__menu-item">
          {/* <IconButton
            size='large'
            aria-label='account of current user'
            aria-controls='menu-appbar'
            aria-haspopup='true'
            onClick={handleMenu}
            color='inherit'
          > */}
          <Avatar>{user?.email?.at(0)?.toUpperCase()}</Avatar>
          {/* </IconButton> */}
          {/* <Menu
            id='menu-appbar'
            anchorEl={anchorEl}
            keepMounted
            open={Boolean(anchorEl)}
            onClose={handleClose}
          > */}
          {/* <Box sx={{ display: 'flex', flexDirection: 'column', padding: '1rem 0.7rem', gap: '0.5rem' }}> */}
          {/* <MenuItem onClick={handleLogout}>
              <BaseText sxStyle={{ p: '0.5rem' }}>Log out</BaseText>
            </MenuItem> */}
          {/* </Box> */}
          {/* </Menu> */}
        </li>
      </ul>

      {/* <Box sx={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
        <LinearLoader />
      </Box> */}
    </div>
  );
}
