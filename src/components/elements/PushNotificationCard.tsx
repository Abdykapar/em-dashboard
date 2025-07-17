import ContainerTitle from "@/components/elements/ContainerTitle";
import RadioForm from "@/components/elements/forms/RadioForm";
import CardLayout from "@/components/layouts/CardLayout";
import { Stack } from "@mui/material";
import React from "react";
import { NotificationIconV2 } from "../icons/NotificationIcon";

export default function PushNotificationCard() {
  const notificationTypes = [
    {
      key: "kg",
      title: "Включено с звуком",
    },
    {
      key: "ru",
      title: "Включено без звука",
    },
    {
      key: "en",
      title: "Выключить уведомлении",
    },
  ];
  return (
    <CardLayout>
      <Stack spacing={1}>
        <ContainerTitle
          title='Push уведомления'
          Icon={<NotificationIconV2 />}
        />
        <RadioForm options={notificationTypes} name='notification_type' />
      </Stack>
    </CardLayout>
  );
}
