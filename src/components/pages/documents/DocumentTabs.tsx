"use client";

import Tabs, { Tab } from "@/components/elements/Tabs";
import React, { useEffect } from "react";

export default function DocumentTabs({
  tabs,
  setTab
}: {
  tabs: { name: string; value: string }[];
  setTab: (tab: Tab) => void;
}) {
  const [selectedTab, setSelectedTab] = React.useState<Tab | null>(null);

  useEffect(() => {
    if (!selectedTab && tabs?.length) {
      setSelectedTab(tabs[0]);
      setTab(tabs[0]);
    }
  }, [tabs]);

  return (
    <Tabs
      tabs={tabs ?? []}
      selectedTab={selectedTab?.value}
      onTabChange={(tab) => {
        setSelectedTab(tab);
        setTab(tab);
      }}
    />
  );
}
