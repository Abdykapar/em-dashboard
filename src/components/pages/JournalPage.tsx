import React from "react";
import CardLayout from "../layouts/CardLayout";
import TableHeader from "../elements/table/TableHeader";
import TableContent from "../elements/table/TableContent";
import { Box } from "@mui/material";
import PrimaryButton from "../elements/buttons/PrimaryButton";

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
      <div>
        <TableHeader columns={columns} />
        <Box>
          <PrimaryButton label='Активные' />
        </Box>
      </div>
      <TableContent columns={columns} rows={rows} />
    </CardLayout>
  );
}
