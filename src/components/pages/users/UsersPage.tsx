import { Stack } from '@mui/material';
import React from 'react';
import UsersHeader from './UsersHeader';
import UsersContent from './UsersContent';
import { useClientsList } from '@/hooks/service/useClientsList';

export default function UsersPage() {
  const { data, count } = useClientsList();

  return (
    <Stack spacing={3}>
      <UsersHeader />
      <UsersContent data={data} count={count} />
    </Stack>
  );
}
