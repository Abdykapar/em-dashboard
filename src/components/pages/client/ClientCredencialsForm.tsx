import { RedButton } from '@/components/elements/buttons/Buttons';
import BaseInputForm from '@/components/elements/forms/BaseInputForm';
import { BaseTitle } from '@/components/elements/Texts';
import CopyIcon from '@/components/icons/CopyIcon';
import CardLayout from '@/components/layouts/CardLayout';
import { Box, Stack } from '@mui/material';
import React from 'react';

export default function ClientCredencialsForm({ email }: { email?: string }) {
  const handleSuffixClick = async () => {
    await navigator.clipboard.writeText(email ?? '');
  };
  return (
    <CardLayout>
      <Stack spacing={2}>
        <BaseTitle>Аккаунт</BaseTitle>
        <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', flex: 1 }}>
          <BaseInputForm
            fullWidth
            label='Логин:'
            SuffixIcon={CopyIcon}
            value={email}
            handleSuffixClick={handleSuffixClick}
          />
          {/* <PrimaryButton disabled={email} label='Сгенерировать' /> */}
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
          <BaseInputForm fullWidth label='Пароль:' inputProps={{ type: 'password' }} SuffixIcon={CopyIcon} />
          {/* <PrimaryButton label='Сгенерировать' /> */}
        </Box>

        <RedButton label='Деактивировать' sx={{ maxWidth: '150px' }} />
      </Stack>
    </CardLayout>
  );
}
