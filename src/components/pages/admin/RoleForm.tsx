/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import SelectForm from '@/components/elements/forms/SelectForm';
import CardLayout from '@/components/layouts/CardLayout';
import { getList } from '@/services/role.service';
import { Stack } from '@mui/material';
import React, { useEffect } from 'react';

export default function RoleForm() {
  const [roles, setRoles] = React.useState<{ value: string; label: string }[]>([]);

  useEffect(() => {
    fetchRoles();
  }, []);

  async function fetchRoles() {
    const roles = await getList();
    setRoles(roles.results.map((role: any) => ({ value: role.id, label: role.name ?? '' })));
  }

  return (
    <CardLayout>
      <Stack spacing={2}>
        {/* <CheckboxForm name="is_administrator" label="Админ" /> */}
        <SelectForm label='Роль' options={roles} name='role' />
      </Stack>
    </CardLayout>
  );
}
