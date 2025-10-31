import PrimaryButton, { GreenButton } from '@/components/elements/buttons/Buttons';
import InputForm from '@/components/elements/forms/InputForm';
import CardLayout from '@/components/layouts/CardLayout';
import { Box, Stack } from '@mui/material';
import { useFormikContext } from 'formik';
import React from 'react';

export default function EmailForm() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box
          sx={{
            display: 'flex',
            gap: '1rem',
            alignItems: 'flex-end',
            width: '100%'
          }}
        >
          <InputForm label='Почта:' fullWidth name='email' />
          <PrimaryButton label='Отправить' />
        </Box>
        <GreenButton type='submit' sx={{ width: '150px' }} label='Сохранить' />
      </Stack>
    </CardLayout>
  );
}
