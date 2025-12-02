'use client';
import MainLayout from '@/components/layouts/MainLayout';
import UsersPage from '@/components/pages/users/UsersPage';
import Auth from '@/utils/Auth';
import React from 'react';

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <UsersPage />
      </MainLayout>
    </Auth>
  );
}
