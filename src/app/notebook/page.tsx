import MainLayout from "@/components/layouts/MainLayout";
import NoteBookContent from "@/components/pages/notebook/NoteBookContent";
import React from "react";

export default function page() {
  return (
    <MainLayout contentSx={{ padding: "0 !important" }}>
      <NoteBookContent />
    </MainLayout>
  );
}
