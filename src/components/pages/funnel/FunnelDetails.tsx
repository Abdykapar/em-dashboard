"use client";

import BackButton from "@/components/elements/buttons/BackButton";
import TaskBoard from "@/components/elements/taskBoard";
import { useSalesFunnelsList } from "@/hooks/service/useSalesFunnelsList";
import { useSingleUser } from "@/hooks/service/useSingleUser";
import { Stack } from "@mui/material";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";

export default function FunnelDetails() {
  const params = useParams<{ id: string }>();
  const { data, fetch } = useSalesFunnelsList({}, false);
  const { data: user } = useSingleUser(params.id);

  const userName = `${user?.first_name ?? ""} ${user?.last_name ?? ""}`;

  useEffect(() => {
    fetchData();
  }, [params.id]);

  const fetchData = () => {
    fetch({ manager: params.id });
  };

  return (
    <Stack gap="1rem">
      <BackButton label={userName} />

      <TaskBoard data={data} fetch={fetchData} />
    </Stack>
  );
}
