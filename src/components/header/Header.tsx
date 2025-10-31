'use client';

import React from 'react';
import Search from './Search';
import Notification from './Notification';
import { Avatar } from '@mui/material';

export default function Header() {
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
          <Avatar>A</Avatar>
        </li>
      </ul>
    </div>
  );
}
