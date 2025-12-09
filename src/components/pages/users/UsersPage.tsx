/* eslint-disable @typescript-eslint/no-explicit-any */
import { Stack } from '@mui/material';
import React from 'react';
import UsersHeader from './UsersHeader';
import UsersContent from './UsersContent';
import { useClientsList } from '@/hooks/service/useClientsList';

export default function UsersPage() {
  const { data, count, fetch, isLoading, currentPage } = useClientsList();

  return (
    <Stack spacing={3}>
      <UsersHeader />
      <UsersContent fetch={fetch} data={data} count={count} isLoading={isLoading} currentPage={currentPage} />
    </Stack>
  );
}
