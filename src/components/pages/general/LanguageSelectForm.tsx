import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseRadioForm from '@/components/elements/forms/BaseRadioForm';
import TranslateIcon from '@/components/icons/TranslateIcon';
import CardLayout from '@/components/layouts/CardLayout';
import { Stack } from '@mui/material';
import React from 'react';

export default function LanguageSelectForm() {
  const languageOptions = [
    {
      key: 'kg',
      title: 'Кыргызча'
    },
    {
      key: 'ru',
      title: 'Русский'
    },
    {
      key: 'en',
      title: 'Английский'
    }
  ];
  return (
    <CardLayout>
      <Stack spacing={1}>
        <ContainerTitle title='Выбор языка' Icon={<TranslateIcon />} />
        <BaseRadioForm options={languageOptions} name='language' />
      </Stack>
    </CardLayout>
  );
}
