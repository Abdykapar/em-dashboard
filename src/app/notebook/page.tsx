"use client";
import MainLayout from "@/components/layouts/MainLayout";
import NoteBookContent from "@/components/pages/notebook/NoteBookContent";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout contentSx={{ padding: "0 !important" }}>
        <NoteBookContent />
      </MainLayout>
    </Auth>
  );
}
