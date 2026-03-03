import MainLayout from "@/components/layouts/MainLayout";
import AnalyticsDetail from "@/components/pages/analytics/AnalyticsDetail";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <AnalyticsDetail />
      </MainLayout>
    </Auth>
  );
}
