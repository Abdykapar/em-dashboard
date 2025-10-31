import PrimaryButton, { RedButton } from '@/components/elements/buttons/Buttons';
import FormikForm from '@/components/elements/forms/FormikForm';
import InputForm from '@/components/elements/forms/InputForm';
import { BaseTitle } from '@/components/elements/Texts';
import CopyIcon from '@/components/icons/CopyIcon';
import CardLayout from '@/components/layouts/CardLayout';
import { Box, Stack } from '@mui/material';
import React from 'react';

export default function ClientCredencialsForm() {
  return (
    <CardLayout>
      <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
        <Stack spacing={2}>
          <BaseTitle>Аккаунт</BaseTitle>
          <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
            <InputForm label='Логин:' SuffixIcon={CopyIcon} />
            <PrimaryButton label='Сгенерировать' />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
            <InputForm label='Пароль:' inputProps={{ type: 'password' }} SuffixIcon={CopyIcon} />
            <PrimaryButton label='Сгенерировать' />
          </Box>

          <RedButton label='Деактивировать' sx={{ maxWidth: '150px' }} />
        </Stack>
      </FormikForm>
    </CardLayout>
  );
}
