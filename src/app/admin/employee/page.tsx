/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import FormikForm from '@/components/elements/forms/FormikForm';
import MainLayout from '@/components/layouts/MainLayout';
import EmailForm from '@/components/pages/admin/EmailForm';
import RoleForm from '@/components/pages/admin/RoleForm';
import UserForm from '@/components/pages/admin/UserForm';
import { create } from '@/services/auth.service';
import Auth from '@/utils/Auth';
import { Box, Stack } from '@mui/material';
import { enqueueSnackbar } from 'notistack';
import React from 'react';
import * as yup from 'yup';

const schema = yup.object().shape({
  first_name: yup.string().required('Обязательное поле'),
  last_name: yup.string().required('Обязательное поле'),
  phone: yup.string().required('Обязательное поле'),
  email: yup.string().email('Неверный формат почты').required('Обязательное поле'),
  role: yup.string().when('is_administrator', (isAdmin: any, schema: any) => {
    return isAdmin ? schema.notRequired() : schema.required('Обязательное поле');
  }),
  is_administrator: yup.boolean()
});

export default function page() {
  async function handleSubmit(data: any, { resetForm }: { resetForm: () => void }) {
    try {
      await create(data);
      resetForm();
      enqueueSnackbar('Сотрудник успешно создан', {
        variant: 'success',
        anchorOrigin: { vertical: 'top', horizontal: 'right' }
      });
    } catch {
      enqueueSnackbar('Ошибка при создание', {
        variant: 'error',
        anchorOrigin: { vertical: 'top', horizontal: 'right' }
      });
    }
  }

  return (
    <Auth>
      <MainLayout>
        <Box sx={{ display: 'grid', gap: '1rem', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          <FormikForm
            schema={schema}
            init={{
              first_name: '',
              last_name: '',
              phone: '',
              email: '',
              role: ''
            }}
            handleSubmit={(...props) => {
              console.log('props', ...props);
              handleSubmit(...props);
            }}
          >
            <Stack spacing={2}>
              <UserForm />
              <RoleForm />
              <EmailForm />
            </Stack>

            {/* <FormikErrorMessage /> */}
          </FormikForm>
        </Box>
      </MainLayout>
    </Auth>
  );
}
