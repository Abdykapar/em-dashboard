import MainLayout from "@/components/layouts/MainLayout";
import ObjectsCrud from "@/components/pages/objects/ObjectsCrud";
import ObjectsView from "@/components/pages/objects/ObjectsView";
import React from "react";

export default function page() {
    const isEdit = false;
    return (
      <MainLayout>{isEdit ? <ObjectsCrud /> : <ObjectsView />}</MainLayout>
    );
}
