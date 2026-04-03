import MainLayout from "@/components/layouts/MainLayout";
import FunnelDetails from "@/components/pages/funnel/FunnelDetails";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <FunnelDetails />
      </MainLayout>
    </Auth>
  );
}
