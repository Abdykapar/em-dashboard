/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import BaseSelectForm from '@/components/elements/forms/BaseSelectForm';
import Tabs, { Tab } from '@/components/elements/Tabs';
import SinglePageContext from '@/utils/context/SinglePageContext';
import { statusTabs } from '@/utils/contstants';
import { Box } from '@mui/material';
import React, { useContext } from 'react';

export default function UsersHeader({ tabs, menus }: { tabs: Tab[]; menus: Tab[] }) {
  const context = useContext(SinglePageContext);
  const { value, setValue } = context ?? {};

  const handleTabChange = (tab: Tab) => {
    setValue?.({ ...value, tab });
    value?.fetch({ search: value?.search, data_source: tab?.value, page: 0, status: value?.status?.value });
  };

  const onStatusChange = (e: any) => {
    setValue?.({ ...value, status: e });
    value?.fetch({ search: value?.search, data_source: value?.tab?.value, page: 0, status: e?.value });
  };

  const options = statusTabs.map((tab) => ({
    label: tab.name,
    value: tab.value
  }));

  return (
    <Box sx={{ display: 'flex', gap: '1rem', justifyContent: 'space-between' }}>
      <Tabs tabs={tabs} selectedTab={value?.tab?.value} onTabChange={handleTabChange} />

      <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <BaseSelectForm
          handleChange={onStatusChange}
          options={options}
          width='240px'
          backgroundSecondary
          value={value?.status || options[0]}
        />
        <Tabs
          type='icon'
          tabs={menus}
          selectedTab={value?.view?.value}
          onTabChange={(view) => setValue?.({ ...value, view })}
        />
      </Box>
    </Box>
  );
}
