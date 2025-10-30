'use client';

import InfoCard from '@/components/elements/cards/InfoCard';
import BaseInputForm from '@/components/elements/forms/BaseInputForm';
import BaseSelectForm from '@/components/elements/forms/BaseSelectForm';
import SearchIcon from '@/components/icons/SearchIcon';
import { Box } from '@mui/material';
import React from 'react';

function ClientBaseSearch() {
  return (
    <BaseInputForm
      placeholder='Кого ищите?'
      value=''
      handleChange={() => {}}
      Icon={SearchIcon}
      fullWidth
      inputProps={{
        style: {
          backgroundColor: 'var(--mui-palette-backgroundSecondary-main)'
        }
      }}
    />
  );
}

function ClientBaseSelect() {
  return <BaseSelectForm backgroundSecondary />;
}

export default function ClientBaseCards() {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
      <ClientBaseSearch />
      <ClientBaseSelect />
      <Box sx={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
        <InfoCard status='Новые' count={122} active />
        <InfoCard status='В обработке' count={43} />
        <InfoCard status='Корзина' count={43} />
        <InfoCard status='Отложеные' count={122} />
      </Box>
      <Box sx={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
        <InfoCard status='Подготовка документов' count={122} />
        <InfoCard status='Закрытие сделки' count={43} />
        <InfoCard status='Провальные' count={43} />
        <InfoCard status='Успешные сделки' count={122} />
      </Box>
    </Box>
  );
}
