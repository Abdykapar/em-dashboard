"use client";

import SelectForm from "@/components/elements/forms/SelectForm";
import CardLayout from "@/components/layouts/CardLayout";
import { Stack } from "@mui/material";
import React from "react";

export default function RoleForm() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <SelectForm label='Роль' />
      </Stack>
    </CardLayout>
  );
}
