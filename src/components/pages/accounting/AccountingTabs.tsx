/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import BaseInputForm from '@/components/elements/forms/BaseInputForm';
import Tabs, { Tab } from '@/components/elements/Tabs';
import { Box } from '@mui/material';
import React, { useCallback, useEffect, useRef } from 'react';
import debounce from 'lodash.debounce';

export default function AccountingTabs({
  tabs,
  setSelectedTab,
  selectedTab,
  fetch,
  setSearch,
  dataSource
}: {
  fetch: (data: any) => void;
  tabs: Tab[];
  selectedTab: Tab;
  setSelectedTab: (tab: Tab) => void;
  setSearch: (s: string) => void;
  dataSource: string;
}) {
  const fetchRef = useRef(fetch);
  const statusRef = useRef(selectedTab.value);
  const dataSourceRef = useRef(dataSource);

  useEffect(() => {
    fetchRef.current = fetch;
  }, [fetch]);

  useEffect(() => {
    statusRef.current = selectedTab.value;
  }, [selectedTab.value]);

  useEffect(() => {
    dataSourceRef.current = dataSource;
  }, [dataSource]);

  // create debounced fn once
  const debouncedRef = useRef(
    debounce((value: string) => {
      fetchRef.current?.({ status: statusRef.current, search: value, data_source: dataSourceRef.current });
    }, 500)
  );

  useEffect(() => {
    return () => {
      debouncedRef.current.cancel();
    };
  }, []);

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(e.target.value);
      debouncedRef.current(e.target.value);
    },
    [setSearch]
  );

  return (
    <Box sx={{ display: 'flex', gap: '1rem', justifyContent: 'space-between' }}>
      <Tabs tabs={tabs} selectedTab={selectedTab.value} onTabChange={(tab) => setSelectedTab(tab)} />

      <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <BaseInputForm
          placeholder='Поиск...'
          inputProps={{
            style: {
              background: 'var(--mui-palette-backgroundSecondary-main)'
            }
          }}
          handleChange={handleSearch}
        />
        {/* <WhiteButton label="Напоминание" /> */}
      </Box>
    </Box>
  );
}
