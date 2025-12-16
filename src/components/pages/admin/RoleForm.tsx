/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import CheckboxForm from "@/components/elements/forms/CheckboxForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import CardLayout from "@/components/layouts/CardLayout";
import { getList } from "@/services/role.service";
import { Stack } from "@mui/material";
import { useFormikContext } from "formik";
import React, { useEffect } from "react";

export default function RoleForm() {
  const [roles, setRoles] = React.useState<{ value: string; label: string }[]>(
    []
  );
  const { values } = useFormikContext<Record<string, any>>();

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
        <CheckboxForm name="is_administrator" label="Админ" />
        {!values?.is_administrator && (
          <SelectForm label="Роль" options={roles} name="role" />
        )}
      </Stack>
    </CardLayout>
  );
}
