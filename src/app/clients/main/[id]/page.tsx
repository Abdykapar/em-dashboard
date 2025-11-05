'use client';

import MainLayout from '@/components/layouts/MainLayout';
import ClientInfoPage from '@/components/pages/client/ClientInfoPage';
import Auth from '@/utils/Auth';
import React from 'react';

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <ClientInfoPage />
      </MainLayout>
    </Auth>
  );
}
