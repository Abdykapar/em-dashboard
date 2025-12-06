"use client";

import DefaultTable, {
  DefaultTableColumnType,
  DefaultTableRowType,
} from "@/components/elements/table/DefaultTable";
import BaseText from "@/components/elements/Texts";
import DollarSignIcon from "@/components/icons/DollarSignIcon";
import { NotificationIconV2 } from "@/components/icons/NotificationIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { useClientsList } from "@/hooks/service/useClientsList";
import { Box, Chip, Stack } from "@mui/material";
import React, { useMemo } from "react";

export default function MainUsersList() {
  const { data } = useClientsList();
  const today = new Date();
  const columns: DefaultTableColumnType[] = [
    { key: "name", title: "ФИО" },
    { key: "date", title: "Дата" },
    { key: "phone", title: "Номер" },
    { key: "payment", title: "Оплата" },
    { key: "status", title: "Статус" },
    { key: "ac", title: "" },
  ];
  [
    {
      name: "Иманалиева А",
      p: "12.02.2025",
      d: "+996 777 555 555",
      n: "68 000 сом",
      s: <Chip label="Просрочено +4" color="error" size="small" />,
      ac: <NotificationIconV2 />,
    },
  ];
  const rows: DefaultTableRowType[] = useMemo(() => {
    return data.map((item) => ({
      id: item.id,
      name: item.full_name,
      date: item.completion_date,
      phone: item.phone_numbers?.join(", "),
      payment: item.monthly_payment ? `${item.monthly_payment} сом` : "0 сом",
      status: item.status ? (
        <Chip
          label="Оплачено"
          size="small"
          color="success"
          sx={{ fontSize: "0.75rem", fontWeight: 500 }}
        />
      ) : (
        <Chip
          label="Просрочено +4"
          size="small"
          color="error"
          sx={{ fontSize: "0.75rem", fontWeight: 500 }}
        />
      ),
      ac: (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <NotificationIconV2 />
        </Box>
      ),
    }));
  }, [data]);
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

          <BaseText>{today.toLocaleDateString()}</BaseText>
        </Box>

        <DefaultTable rows={rows} columns={columns} />
      </Stack>
    </CardLayout>
  );
}
