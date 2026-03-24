"use client";
import MainLayout from "@/components/layouts/MainLayout";
import BuildingPage from "@/components/pages/objects/BuildingPage";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <BuildingPage />
      </MainLayout>
    </Auth>
  );
}
