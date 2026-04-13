/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import MainLayout from "@/components/layouts/MainLayout";
import React, { useEffect } from "react";
import Auth from "@/utils/Auth";
import FunnelPage from "@/components/pages/funnel/FunnelPage";
import { useAppSelector } from "@/store/hooks";
import { getCurrentUser } from "@/services/auth.service";
import { useSalesFunnelsList } from "@/hooks/service/useSalesFunnelsList";
import TaskBoard from "@/components/elements/taskBoard";

function ShowFunnelDetails() {
  const [current, setCurrent] = React.useState<any>(null);
  const { data, fetch } = useSalesFunnelsList({}, false);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurrentUser();
      setCurrent(user);
      fetch({ manager: user.id });
    };
    fetchUser();
  }, []);

  const fetchData = () => {
    if (current) {
      fetch({ manager: current?.id });
    }
  };

  return (
    <Auth>
      <MainLayout>
        <TaskBoard data={data} fetch={fetchData} />
      </MainLayout>
    </Auth>
  );
}

function HandleFunnelPage() {
  const user = useAppSelector((state) => state.user.currentUser);

  if (!user?.is_owner) {
    return <ShowFunnelDetails />;
  }

  return (
    <Auth>
      <MainLayout>
        <FunnelPage />
      </MainLayout>
    </Auth>
  );
}

export default function page() {
  return <HandleFunnelPage />;
}
