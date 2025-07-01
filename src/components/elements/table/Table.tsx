"use client";

import { Box } from "@mui/material";
import React from "react";
import TableHeader from "./TableHeader";
import TableContent from "./TableContent";

export default function Table({
  columns,
  rows,
}: {
  columns: { key: string; title: string; width?: string }[];
  rows: { [key: string]: React.ReactNode }[];
}) {
  return (
    <Box>
      <TableHeader columns={columns} />
      <TableContent columns={columns} rows={rows} />
    </Box>
  );
}
