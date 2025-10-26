"use client";

import SelectForm from "@/components/elements/forms/SelectForm";
import CardLayout from "@/components/layouts/CardLayout";
import { getList } from "@/services/role.service";
import { Stack } from "@mui/material";
import React, { useEffect } from "react";

export default function RoleForm() {
  const [roles, setRoles] = React.useState<{ value: string; label: string }[]>(
    []
  );

  useEffect(() => {
    fetchRoles();
  }, []);

  async function fetchRoles() {
    const roles = await getList();
    setRoles(
      roles.results.map((role) => ({ value: role.id, label: role.name ?? "" }))
    );
  }

  return (
    <CardLayout>
      <Stack spacing={2}>
        <SelectForm label="Роль" options={roles} />
      </Stack>
    </CardLayout>
  );
}
