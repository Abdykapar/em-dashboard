"use client";

import ObjectPage from "@/components/pages/finance-info/ObjectPage";
import Auth from "@/utils/Auth";
import { useParams } from "next/navigation";
import React from "react";

export default function ObjectRoute() {
  const { id } = useParams<{ id: string }>();
  return (
    <Auth>
      <ObjectPage objectId={id} />
    </Auth>
  );
}
