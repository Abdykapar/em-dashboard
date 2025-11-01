"use client";
import MainLayout from "@/components/layouts/MainLayout";
import JournalPage from "@/components/pages/JournalPage";
import Auth from "@/utils/Auth";
import React from "react";

export default function journal() {
  return (
    <Auth>
      <MainLayout>
        <JournalPage />
      </MainLayout>
    </Auth>
  );
}
