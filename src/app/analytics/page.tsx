"use client";
import MainLayout from "@/components/layouts/MainLayout";
import Analytics from "@/components/pages/main/Analytics";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Analytics />
      </MainLayout>
    </Auth>
  );
}
