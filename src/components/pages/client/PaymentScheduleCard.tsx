import BaseText, { BaseTitle } from "@/components/elements/Texts";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React from "react";

export function PaymentScheduleTable() {
  return (
    <table className='payment-schedule-table'>
      <thead>
        <tr>
          <th>#</th>
          <th>Дата</th>
          <th>Сумма</th>
          <th>Статус</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>0</td>
          <td>02.01.2025</td>
          <td>45000</td>
          <td>Оплачен</td>
        </tr>
        <tr>
          <td>0</td>
          <td>02.01.2025</td>
          <td>45000</td>
          <td>Оплачен</td>
        </tr>
        <tr className='red'>
          <td>0</td>
          <td>02.01.2025</td>
          <td>45000</td>
          <td>Не опл</td>
        </tr>
        <tr>
          <td>0</td>
          <td>02.01.2025</td>
          <td>45000</td>
          <td>Оплачен</td>
        </tr>
        <tr>
          <td>0</td>
          <td>02.01.2025</td>
          <td>45000</td>
          <td>Оплачен</td>
        </tr>
        <tr>
          <td>0</td>
          <td>02.01.2025</td>
          <td>45000</td>
          <td>Оплачен</td>
        </tr>
        <tr>
          <td>0</td>
          <td>02.01.2025</td>
          <td>45000</td>
          <td>Оплачен</td>
        </tr>
      </tbody>
    </table>
  );
}

export default function PaymentScheduleCard() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <BaseTitle>График оплаты</BaseTitle>
          <BaseText>08/13</BaseText>
        </Box>
        <PaymentScheduleTable />
      </Stack>
    </CardLayout>
  );
}
