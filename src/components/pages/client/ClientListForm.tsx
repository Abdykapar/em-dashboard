/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Box, Stack } from '@mui/material';
import React, { useCallback, useMemo } from 'react';
import PrimaryButton, { TextButton } from '@/components/elements/buttons/Buttons';
import CardLayout from '@/components/layouts/CardLayout';
import SearchIcon from '@/components/icons/SearchIcon';
import { useRouter } from 'next/navigation';
import BaseInputForm from '@/components/elements/forms/BaseInputForm';
import { useClientsList } from '@/hooks/service/useClientsList';
import DefaultTable from '@/components/elements/table/DefaultTable';

const columns = [
  { key: 'manager', title: 'Менеджер' },
  { key: 'phone', title: 'Номер' },
  { key: 'client', title: 'Клиент' },
  { key: 'email', title: 'Логин' },
  { key: 'status', title: 'Статус' }
];

export default function ClientListForm() {
  const router = useRouter();
  const { data } = useClientsList();

  const rows = useMemo(() => {
    return data.map((item) => ({
      manager: item?.manager,
      phone: item.phone_numbers?.join(', '),
      client: item.full_name,
      email: item.email,
      id: item.id
      // status: <Chip label={item.status} color={item.status === 'active' ? 'success' : 'default'} size='small' />
    }));
  }, [data]);

  const handleClick = useCallback(
    (r: any) => {
      router.push(`/clients/main/${r.id}`);
    },
    [router]
  );

  return (
    <CardLayout>
      <Stack spacing={4}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Box sx={{ display: 'flex', gap: '1rem' }}>
            <PrimaryButton label='Все' />
            <TextButton label='Эверест' />
            <TextButton label='Алинур 2' />
            <TextButton label='Алинур 1' />
          </Box>

          <BaseInputForm placeholder='Кого ищите?' Icon={SearchIcon} />
        </Box>

        <DefaultTable columns={columns} rows={rows} handleClick={handleClick} />
      </Stack>
    </CardLayout>
  );
}
