/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import DefaultTable, {
  DefaultTableColumnType,
  DefaultTableRowType
} from '@/components/elements/table/DefaultTable';
import BaseText from '@/components/elements/Texts';
import DollarSignIcon from '@/components/icons/DollarSignIcon';
import { NotificationIconV2 } from '@/components/icons/NotificationIcon';
import CardLayout from '@/components/layouts/CardLayout';
import { useClientsList } from '@/hooks/service/useClientsList';
import { Box, Chip, Stack } from '@mui/material';
import React, { useCallback, useMemo } from 'react';

export default function MainUsersList() {
  const { data, count, isLoading, fetch } = useClientsList();
  const today = new Date();
  const columns: DefaultTableColumnType[] = [
    { key: 'name', title: 'ФИО' },
    { key: 'date', title: 'Дата' },
    { key: 'phone', title: 'Номер' },
    { key: 'payment', title: 'Оплата' },
    { key: 'status', title: 'Статус' },
    { key: 'ac', title: '' }
  ];
  const rows: DefaultTableRowType[] = useMemo(() => {
    return data.map((item) => ({
      id: item.id,
      name: item.full_name,
      date: item.completion_date,
      phone: item.phone_numbers?.join(', '),
      payment: item.monthly_payment ? `${item.monthly_payment} сом` : '0 сом',
      status: item.status ? (
        <Chip label='Оплачено' size='small' color='success' sx={{ fontSize: '0.75rem', fontWeight: 500 }} />
      ) : (
        <Chip
          label='Просрочено +4'
          size='small'
          color='error'
          sx={{ fontSize: '0.75rem', fontWeight: 500 }}
        />
      ),
      ac: (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <NotificationIconV2 />
        </Box>
      )
    }));
  }, [data]);

  const handlePagination = useCallback(
    (e: any, page: number) => {
      fetch({ page: page - 1 });
    },
    [fetch]
  );
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <DollarSignIcon />
            <BaseText>Оплата Клиентов</BaseText>
          </Box>

          <BaseText>{today.toLocaleDateString()}</BaseText>
        </Box>

        <DefaultTable
          rows={rows}
          columns={columns}
          isLoading={isLoading}
          paginationProps={{ count: Math.ceil(count / 10), onChange: handlePagination }}
        />
      </Stack>
    </CardLayout>
  );
}
