'use client';

import React from 'react';
import Search from './Search';
import Notification from './Notification';
import { Avatar, IconButton, Menu, MenuItem } from '@mui/material';
import BaseText from '../elements/Texts';
import { useLocalStorage } from 'usehooks-ts';
import { useAppDispatch } from '@/store/hooks';
import { setCurrentUser, setUserModules, setUserRole } from '@/store/slices/userSlice';

export default function Header() {
  const [, , removeAuth] = useLocalStorage('auth', null);
  const [, , removeUser] = useLocalStorage('user', null);
  const dispatch = useAppDispatch();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    removeAuth();
    removeUser();
    dispatch(setCurrentUser(null));
    dispatch(setUserModules([]));
    dispatch(setUserRole(null));

    window.location.href = '/login';
  };

  return (
    <div className='em-header'>
      <div className='em-header__company'>Nurkeldi Kurulush</div>
      <ul className='em-header__menus'>
        <li className='em-header__menu-item'>
          <Search />
        </li>
        <li className='em-header__menu-item'>14:45</li>
        <li className='em-header__menu-item'>
          <Notification />
        </li>
        <li className='em-header__menu-item'>
          {/* <IconButton
            size='large'
            aria-label='account of current user'
            aria-controls='menu-appbar'
            aria-haspopup='true'
            onClick={handleMenu}
            color='inherit'
          > */}
            <Avatar>A</Avatar>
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
    </div>
  );
}
