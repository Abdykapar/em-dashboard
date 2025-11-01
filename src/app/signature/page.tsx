"use client";
import MainLayout from "@/components/layouts/MainLayout";
import SignatureContent from "@/components/pages/signature/SignatureContent";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <SignatureContent />
      </MainLayout>
    </Auth>
  );
}
