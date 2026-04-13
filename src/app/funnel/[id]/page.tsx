"use client";

import MainLayout from "@/components/layouts/MainLayout";
import FunnelDetails from "@/components/pages/funnel/FunnelDetails";
import Auth from "@/utils/Auth";
import { useParams } from "next/navigation";
import React from "react";

function ShowFunnelDetails() {
  const params = useParams<{ id: string }>();
  return (
    <Auth>
      <MainLayout>
        <FunnelDetails id={params.id} />
      </MainLayout>
    </Auth>
  );
}

export default function page() {
  return <ShowFunnelDetails />;
}
