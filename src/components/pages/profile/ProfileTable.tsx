"use client";

import TableContent from "@/components/elements/table/TableContent";
import TableHeader from "@/components/elements/table/TableHeader";
import { Stack } from "@mui/material";
import React from "react";

const columns = [
  { key: "name", title: "ФИО" },
  { key: "action", title: "Действия", width: "100%" },
];
const rows = [
  {
    name: "Иванов Иван Иванович",
    action:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's",
  },
  {
    name: "Петров Петр Петрович",
    action:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's",
  },
];

export default function ProfileTable() {
  return (
    <Stack className='profile-card'>
      <TableHeader columns={columns} />
      <TableContent columns={columns} rows={rows} />
    </Stack>
  );
}
