"use client";
import MainLayout from "@/components/layouts/MainLayout";
import MainPage from "@/components/pages/main/MainPage";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <MainPage />
      </MainLayout>
    </Auth>
  );
}
