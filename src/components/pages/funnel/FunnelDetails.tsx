"use client";

import BackButton from "@/components/elements/buttons/BackButton";
import TaskBoard from "@/components/elements/taskBoard";
import { useSalesFunnelsList } from "@/hooks/service/useSalesFunnelsList";
import { useSingleUser } from "@/hooks/service/useSingleUser";
import { Stack } from "@mui/material";
import React, { useEffect } from "react";

export default function FunnelDetails({ id }: { id: string }) {
  const { data, fetch } = useSalesFunnelsList({}, false);
  const { data: user } = useSingleUser(id);

  console.log("FunnelDetails data:", id);

  const userName = `${user?.first_name ?? ""} ${user?.last_name ?? ""}`;

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = () => {
    fetch({ manager: id });
  };

  return (
    <Stack gap="1rem">
      <BackButton label={userName} />

      <TaskBoard data={data} fetch={fetchData} />
    </Stack>
  );
}
