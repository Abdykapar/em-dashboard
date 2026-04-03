"use client";
import MainLayout from "@/components/layouts/MainLayout";
import React from "react";
import Auth from "@/utils/Auth";
import FunnelPage from "@/components/pages/funnel/FunnelPage";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <FunnelPage />
      </MainLayout>
    </Auth>
  );
}
