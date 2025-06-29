"use client";

import React from "react";
import CardLayout from "../layouts/CardLayout";
import TableHeader from "../elements/table/TableHeader";
import TableContent from "../elements/table/TableContent";
import { Box } from "@mui/material";
import PrimaryButton, {
  SecondaryButton,
} from "../elements/buttons/PrimaryButton";

export default function JournalPage() {
  const columns = [
    { key: "name", title: "ФИО" },
    { key: "action", title: "Действия" },
  ];
  const rows = [
    { name: "Иванов Иван Иванович", action: "Редактировать" },
    { name: "Петров Петр Петрович", action: "Редактировать" },
  ];
  return (
    <CardLayout>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <TableHeader columns={columns} />
        <Box sx={{ display: "flex", gap: "16px" }}>
          <PrimaryButton label="Активные" />
          <SecondaryButton label="Подозрительные" />
        </Box>
      </Box>
      <TableContent columns={columns} rows={rows} handleClick={() => {}} />
    </CardLayout>
  );
}
