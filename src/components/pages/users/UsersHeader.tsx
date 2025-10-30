'use client';

import BaseSelectForm from '@/components/elements/forms/BaseSelectForm';
import Tabs from '@/components/elements/Tabs';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setUsersPage } from '@/store/slices/pagesSlice';
import { usersPageMenu, usersPageTabs } from '@/utils/pages';
import { Box } from '@mui/material';
import React from 'react';

export default function UsersHeader() {
  const dispatch = useAppDispatch();
  const { tab, menu } = useAppSelector((state) => state.pages.usersPage);

  return (
    <Box sx={{ display: 'flex', gap: '1rem', justifyContent: 'space-between' }}>
      <Tabs
        tabs={usersPageTabs}
        selectedTab={tab}
        onTabChange={(t) => dispatch(setUsersPage({ menu, tab: t.value }))}
      />

      <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <BaseSelectForm width='240px' backgroundSecondary />
        <Tabs
          type='icon'
          tabs={usersPageMenu}
          selectedTab={menu}
          onTabChange={(t) => dispatch(setUsersPage({ menu: t.value, tab }))}
        />
      </Box>
    </Box>
  );
}
