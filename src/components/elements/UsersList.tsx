/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import DefaultTable, {
  DefaultTableColumnType,
  DefaultTableRowType,
} from "@/components/elements/table/DefaultTable";
import BaseText from "@/components/elements/Texts";
import DollarSignIcon from "@/components/icons/DollarSignIcon";
import { NotificationIconV2 } from "@/components/icons/NotificationIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { paymentAmount } from "@/utils/helpers";
import { Box, PaginationProps, Stack } from '@mui/material';
import React, { useMemo } from 'react';
import PaymentStatus from './PaymentStatus';
import CompletionDate from './CompletionDate';
import PeopleIcon from '../icons/PeopleIcon';

export default function UsersList({
  handleClick,
  data,
  isLoading,
  paginationProps,
  count,
  loadingType
}: {
  data?: any[];
  paginationProps?: PaginationProps;
  isLoading?: boolean;
  handleClick?: (r: DefaultTableRowType) => void;
  count?: number;
  loadingType?: string;
}) {
  const columns: DefaultTableColumnType[] = [
    { key: 'name', title: 'ФИО' },
    { key: 'date', title: 'Дата' },
    { key: 'phone', title: 'Номер' },
    { key: 'payment', title: 'Оплата' },
    {
      key: 'status',
      title: 'Статус'
    },
    { key: 'ac', title: '' }
  ];
  const rows: any = useMemo(() => {
    return data?.map((item) => ({
      id: item.id,
      name: item.full_name,
      date: <CompletionDate date={item.completion_date} />,
      phone: item.phone_numbers?.join(", "),
      payment: paymentAmount(item.monthly_payment),
      data: item,
      status: (
        <PaymentStatus
          status={item.payment_status}
          count={item.overdue_status_count}
          frequency={item.payment_frequency}
        />
      ),
      ac: (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <NotificationIconV2 />
        </Box>
      )
    }));
  }, [data]);
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
          <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <DollarSignIcon />
            <BaseText>Оплата Клиентов</BaseText>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <PeopleIcon />
            <span>{count}</span>
          </Box>
        </Box>
        <DefaultTable
          rows={rows}
          columns={columns}
          handleClick={handleClick}
          isLoading={isLoading}
          paginationProps={paginationProps}
          loadingType={loadingType}
        />
      </Stack>
    </CardLayout>
  );
}
