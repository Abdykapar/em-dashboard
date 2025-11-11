'use client';

import React from 'react';
import Sidebar from '../Sidebar';
import Header from '../header/Header';
import { Box } from '@mui/material';

export default function MainLayout({
  children,
  contentSx
}: {
  children: React.ReactNode;
  contentSx?: object;
}) {
  return (
    <div className='main-layout'>
      <Sidebar />
      <Header />
      <Box sx={contentSx} className='main-layout__content'>
        {children}
      </Box>
    </div>
  );
}
