"use client";

import TableContent from "@/components/elements/table/TableContent";
import TableHeader from "@/components/elements/table/TableHeader";
import SettingsIcon from "@/components/icons/SettingsIcon";
import CardLayout from "@/components/layouts/CardLayout";
import theme from "@/theme";
import { Chip } from "@mui/material";
import { useRouter } from "next/navigation";
import React from "react";

export default function AdminMain() {
  const router = useRouter();
  const columns = [
    { key: "name", title: "ФИО" },
    { key: "p", title: "Почта" },
    { key: "d", title: "Должность" },
    { key: "n", title: "Номер" },
    { key: "pa", title: "Пароль" },
    { key: "s", title: "Статус" },
    { key: "ac", title: "", width: "60px" },
  ];
  const rows = [
    {
      name: "Иванов Иван Иванович",
      p: "nurkeldikurulus@gma",
      d: "Консультант",
      n: "+996 555 555 555",
      pa: "024568145",
      s: <Chip label="Активен" color="success" size="small" />,
      ac: <SettingsIcon color={theme.palette.primary.main} />,
    },
  ];
  const handleClick = (row: any) => {
    router.push(`/admin/profile`);
  };
  return (
    <CardLayout>
      <TableHeader columns={columns} />
      <TableContent columns={columns} rows={rows} handleClick={handleClick} />
    </CardLayout>
  );
}
