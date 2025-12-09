/* eslint-disable @typescript-eslint/no-explicit-any */
import { Stack } from '@mui/material';
import React, { useCallback } from 'react';
import UsersHeader from './UsersHeader';
import UsersContent from './UsersContent';
import { useClientsList } from '@/hooks/service/useClientsList';

export default function UsersPage() {
  const { data, count, fetch } = useClientsList();

  const handlePagination = useCallback((e: any, page: number) => {
    fetch({ page: page - 1 });
  }, []);

  return (
    <Stack spacing={3}>
      <UsersHeader />
      <UsersContent data={data} count={count} handlePagination={handlePagination} />
    </Stack>
  );
}
