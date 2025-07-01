import ContainerTitle from "@/components/elements/ContainerTitle";
import CheckboxForm from "@/components/elements/forms/CheckboxForm";
import BaseText from "@/components/elements/Texts";
import { NotificationIconV2 } from "@/components/icons/NotificationIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Stack } from "@mui/material";
import React from "react";

export default function ClientRememberForm() {
  const rememberOptions = [
    {
      key: "3_days",
      title: "3 дней до платежа",
    },
    {
      key: "5_days",
      title: "5 дней до платежа",
    },
    {
      key: "1_days",
      title: "1 дней до платежа",
    },
  ];
  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle
          title='Напоминание клиентам об оплате'
          Icon={<NotificationIconV2 />}
        />
        <BaseText>Напоминание до даты платежа:</BaseText>
        <Stack>
          {rememberOptions.map((option) => (
            <CheckboxForm
              key={option.key}
              label={option.title}
              name='remember_client'
            />
          ))}
        </Stack>
      </Stack>
    </CardLayout>
  );
}
