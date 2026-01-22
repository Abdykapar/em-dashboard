/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import MainLayout from '@/components/layouts/MainLayout';
import Employee from "@/components/pages/admin/Employee";
import Auth from "@/utils/Auth";
import React from "react";



export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Employee />
      </MainLayout>
    </Auth>
  );
}
