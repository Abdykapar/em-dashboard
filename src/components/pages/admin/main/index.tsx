'use client';

import InfoCard from '@/components/elements/cards/InfoCard';
import { Box, Stack } from '@mui/material';
import React, { useCallback } from 'react';
import AdminMain from './AdminMain';
import { useUsersQuery } from '@/hooks/service/useUsersQuery';

export default function Main() {
  const { data, fetch } = useUsersQuery();
  const [status, setStatus] = React.useState<string | null>(null);

  const handleStatusChange = useCallback(
    (status: string) => {
      setStatus(status);
      fetch({ status });
    },
    [fetch]
  );

  const fetchData = useCallback(() => {
    fetch({ status: status ?? '' });
  }, [fetch, status]);

  return (
    <Stack spacing={3}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-start', gap: '1rem' }}>
        <InfoCard
          active={status === 'all' || status === null}
          handleClick={() => handleStatusChange('all')}
          status='Пользователи'
          count={63}
        />
        <InfoCard
          active={status === 'active'}
          handleClick={() => handleStatusChange('active')}
          status='Активные'
          count={34}
        />
        <InfoCard
          active={status === 'suspended'}
          handleClick={() => handleStatusChange('suspended')}
          status='Приостановленные'
          count={24}
        />
        <InfoCard
          active={status === 'archived'}
          handleClick={() => handleStatusChange('archived')}
          status='Удаленные'
          count={4}
        />
      </Box>

      <AdminMain data={data} fetch={fetchData} />
    </Stack>
  );
}
