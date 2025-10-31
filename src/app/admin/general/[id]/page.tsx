'use client';

import MainLayout from '@/components/layouts/MainLayout';
import AdminProfile from '@/components/pages/admin/AdminProfile';
import Auth from '@/utils/Auth';
import React from 'react';

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <AdminProfile />
      </MainLayout>
    </Auth>
  );
}
