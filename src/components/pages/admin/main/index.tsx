'use client';

import InfoCard from '@/components/elements/cards/InfoCard';
import { Box, Stack } from '@mui/material';
import React, { useEffect, useState } from 'react';
import AdminMain from './AdminMain';
import { UserInterface, usersList } from '@/services/user.service';

export default function Main() {
  const [users, setUsers] = useState<UserInterface[] | []>([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  function fetchUsers() {
    usersList()
      .then((res) => {
        setUsers(res.results);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <Stack spacing={3}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-start', gap: '0.5rem' }}>
        <InfoCard status='Пользователи' count={63} />
        <InfoCard status='Активные' active count={34} />
        <InfoCard status='Не активные' count={24} />
        <InfoCard status='Заблокирован' count={4} />
      </Box>

      <AdminMain data={users} />
    </Stack>
  );
}
