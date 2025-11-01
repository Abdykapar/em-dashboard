"use client";
import MainLayout from "@/components/layouts/MainLayout";
import ApplicationsCards from "@/components/pages/applications/ApplicationsCards";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <ApplicationsCards />
      </MainLayout>
    </Auth>
  );
}
