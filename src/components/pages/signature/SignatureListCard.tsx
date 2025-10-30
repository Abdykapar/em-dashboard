'use client';

import PrimaryButton, { TextButton } from '@/components/elements/buttons/Buttons';
import FormikForm from '@/components/elements/forms/FormikForm';
import InputForm from '@/components/elements/forms/InputForm';
import BaseText, { BaseText2 } from '@/components/elements/Texts';
import DocumentText from '@/components/icons/DocumentText';
import SearchIcon from '@/components/icons/SearchIcon';
import CardLayout from '@/components/layouts/CardLayout';
import { Box, Stack } from '@mui/material';
import React from 'react';

function SignatureListItem({ active }: { active?: boolean }) {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
        padding: '8px',
        borderRadius: '8px',
        ...(active ? { backgroundColor: 'grey.200', color: 'info.main' } : {})
      }}
    >
      <DocumentText />

      <Stack spacing={1}>
        <BaseText>Название документа</BaseText>
        <BaseText2>02.02.2025 14:45</BaseText2>
      </Stack>
    </Box>
  );
}

export default function SignatureListCard() {
  return (
    <Box sx={{ position: 'relative', pb: '1rem', height: 'max-content' }}>
      <CardLayout>
        <Stack spacing={3}>
          <Stack spacing={2}>
            <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
              <InputForm fullWidth placeholder='Поиск документа' Icon={SearchIcon} />
            </FormikForm>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem'
              }}
            >
              <PrimaryButton label='Новые' />
              <TextButton label='Подписанные' />
            </Box>
          </Stack>

          <Stack spacing={1} sx={{ height: 'calc(100vh - 300px)', overflow: 'auto' }}>
            <SignatureListItem active />
            <SignatureListItem />
            <SignatureListItem />
            <SignatureListItem />
            <SignatureListItem />
            <SignatureListItem />
            <SignatureListItem />
            <SignatureListItem />
            <SignatureListItem />
          </Stack>
        </Stack>
      </CardLayout>
      <Box className='board-summary' sx={{ position: 'absolute', left: '0', right: '0', bottom: '0' }}>
        <BaseText2>23 документов</BaseText2>
      </Box>
    </Box>
  );
}
