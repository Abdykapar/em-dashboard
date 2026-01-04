/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton from "@/components/elements/buttons/Buttons";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseInputForm from '@/components/elements/forms/BaseInputForm';
import AdminIcon from '@/components/icons/AdminIcon';
import CardLayout from '@/components/layouts/CardLayout';
import { createRole } from '@/services/role.service';
import { Box, Stack } from '@mui/material';
import { enqueueSnackbar } from 'notistack';
import React, { useState } from 'react';

export default function NewRoleForm({ fetchRoles }: { fetchRoles: () => Promise<void> }) {
  const [name, setName] = useState('');
  const handleSubmit = () => {
    createRole({ name, permissions: [] })
      .then(() => {
        enqueueSnackbar('Роль успешно создан', {
          variant: 'success',
          anchorOrigin: { vertical: 'top', horizontal: 'right' }
        });
        fetchRoles();
      })
      .catch(() => {
        enqueueSnackbar('Ошибка при создание', {
          variant: 'error',
          anchorOrigin: { vertical: 'top', horizontal: 'right' }
        });
      });
  };
  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title='Новый Роль' Icon={<AdminIcon color='var(--mui-palette-primary-main)' />} />

        <BaseInputForm
          handleChange={(e) => setName(e.target.value)}
          label='Наименование'
          fullWidth
          name='new_role'
        />

        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <PrimaryButton onClick={handleSubmit} label='Добавить' sx={{ maxWidth: '150px' }} />;
        </Box>
      </Stack>
    </CardLayout>
  );
}
