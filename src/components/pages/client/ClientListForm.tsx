'use client';

import { Box, Chip, Stack } from '@mui/material';
import React, { useCallback } from 'react';
import PrimaryButton, { TextButton } from '@/components/elements/buttons/Buttons';
import Table from '@/components/elements/table/Table';
import CardLayout from '@/components/layouts/CardLayout';
import SearchIcon from '@/components/icons/SearchIcon';
import { useRouter } from 'next/navigation';
import BaseInputForm from '@/components/elements/forms/BaseInputForm';

const columns = [
  { key: 'name', title: 'ФИО' },
  { key: 'p', title: 'Номер' },
  { key: 'd', title: 'Клиент' },
  { key: 'n', title: 'Логин' },
  { key: 's', title: 'Статус' }
];
const rows = [
  {
    name: 'Иманалиева А',
    p: '+996 777 555 555',
    d: 'Ана де Армас',
    n: '+996 555 555 555',
    s: <Chip label='Просрочено +4' color='error' size='small' />
  }
];

export default function ClientListForm() {
  const router = useRouter();
  const handleClick = useCallback(() => {
    router.push(`/clients/main/info`);
  }, [router]);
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

        <Table columns={columns} rows={rows} handleClick={handleClick} />
      </Stack>
    </CardLayout>
  );
}
