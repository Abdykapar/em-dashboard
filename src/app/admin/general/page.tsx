'use client';

import MainLayout from '@/components/layouts/MainLayout';
import AdminMain from '@/components/pages/admin/main/index';
import Auth from '@/utils/Auth';

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <AdminMain />
      </MainLayout>
    </Auth>
  );
}
