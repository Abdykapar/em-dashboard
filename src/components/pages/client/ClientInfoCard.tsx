import RowInfo from '@/components/elements/RowInfo';
import { BaseTitle } from '@/components/elements/Texts';
import CardLayout from '@/components/layouts/CardLayout';
import { ClientWithUser } from "@/services/user.service";
import { Stack } from '@mui/material';
import React from 'react';
import { currentMonthlyPayment } from '@/utils/helpers';

export default function ClientInfoCard({ data }: { data: ClientWithUser | null }) {
  const infoData = [
    { value1: "ФИО", value2: data?.full_name },
    { value1: "кв2:", value2: data?.square_meters ? `${data?.square_meters}кв2м` : "" },
    { value1: "Номер:", value2: data?.phone_numbers?.join(", ") || "" },
    { value1: "мес. оплата:", value2: currentMonthlyPayment(data) },
    { value1: "Общая сумма:", value2: data?.total_amount },
    { value1: "Оплачено:", value2: data?.paid_amount },
    { value1: "Менеджер:", value2: data?.manager || "" },
    { value1: "Завершение:", value2: data?.completion_date || "" }
  ];

  return (
    <CardLayout>
      <Stack spacing={2}>
        <BaseTitle>Информация</BaseTitle>

        <RowInfo data={infoData} />
      </Stack>
    </CardLayout>
  );
}
