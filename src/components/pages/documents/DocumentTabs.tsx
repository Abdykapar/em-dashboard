"use client";

import Tabs, { Tab } from "@/components/elements/Tabs";
import React from "react";

const tabs = [
  { name: "Док Компании", value: "all" },
  { name: "Для клиентов", value: "objects" },
  { name: "Алинур 3", value: "documents" },
  { name: "Эверест", value: "folders" },
];

export default function DocumentTabs() {
  const [selectedTab, setSelectedTab] = React.useState<Tab>(tabs[0]);
  return (
    <Tabs
      tabs={tabs}
      selectedTab={selectedTab.value}
      onTabChange={(tab) => setSelectedTab(tab)}
    />
  );
}
