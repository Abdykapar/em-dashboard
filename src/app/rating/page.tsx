"use client";
import MainLayout from "@/components/layouts/MainLayout";
import RatingCards from "@/components/pages/rating/RatingCards";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <RatingCards />
      </MainLayout>
    </Auth>
  );
}
