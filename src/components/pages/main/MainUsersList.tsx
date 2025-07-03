"use client";

import DefaultTable, {
  DefaultTableColumnType,
  DefaultTableRowType,
} from "@/components/elements/table/DefaultTable";
import BaseText from "@/components/elements/Texts";
import DollarSignIcon from "@/components/icons/DollarSignIcon";
import { NotificationIconV2 } from "@/components/icons/NotificationIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Chip, Stack } from "@mui/material";
import React from "react";

export default function MainUsersList() {
  const columns: DefaultTableColumnType[] = [
    { key: "name", title: "ФИО" },
    { key: "p", title: "Дата" },
    { key: "d", title: "Номер" },
    { key: "n", title: "Оплата" },
    { key: "s", title: "Статус" },
    { key: "ac", title: "" },
  ];
  const rows: DefaultTableRowType[] = [
    {
      name: "Иманалиева А",
      p: "12.02.2025",
      d: "+996 777 555 555",
      n: "68 000 сом",
      s: <Chip label='Просрочено +4' color='error' size='small' />,
      ac: <NotificationIconV2 />,
    },
    {
      name: "Иманалиева А",
      p: "12.02.2025",
      d: "+996 777 555 555",
      n: "68 000 сом",
      s: <Chip label='Просрочено +4' color='error' size='small' />,
      ac: <NotificationIconV2 />,
    },
    {
      name: "Иманалиева А",
      p: "12.02.2025",
      d: "+996 777 555 555",
      n: "68 000 сом",
      s: <Chip label='Просрочено +4' color='error' size='small' />,
      ac: <NotificationIconV2 />,
    },
  ];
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
          <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <DollarSignIcon />
            <BaseText>Оплата Клиентов</BaseText>
          </Box>

          <BaseText>10.02.2025</BaseText>
        </Box>

        <DefaultTable rows={rows} columns={columns} />
      </Stack>
    </CardLayout>
  );
}
