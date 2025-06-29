import BackButton from "@/components/elements/buttons/BackButton";
import ProfileCard from "@/components/elements/cards/ProfileCard";
import MainLayout from "@/components/layouts/MainLayout";
import React from "react";

export default function page() {
  return (
    <MainLayout>
      <BackButton />

      <ProfileCard />
    </MainLayout>
  );
}
