/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Stack } from "@mui/material";
import React, { useEffect } from "react";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import NoteIcon from "@/components/icons/NoteIcon";
import MainUsersList from "./MainUsersList";
import { useApplicationList } from "@/hooks/service/useApplicationList";
import { useRouter } from "next/navigation";
import ApplicationItem from "../applications/ApplicationItem";

function ApplicationsCard() {
  const router = useRouter();
  const { data, fetch } = useApplicationList(false);
  useEffect(() => {
    fetch({ pageSize: 3 });
  }, []);

  const handleClick = () => {
    router.push("/applications");
  };

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title="Заявки" Icon={<NoteIcon />} />
        {data.map((d: any) => (
          <ApplicationItem key={d.id} item={d} handleClick={handleClick} />
        ))}
      </Stack>
    </CardLayout>
  );
}

export default function MainUsersCards({
  clientsData,
}: {
  clientsData: any[];
}) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "3fr 1fr", gap: "1rem" }}>
      <MainUsersList clientsData={clientsData} />

      <ApplicationsCard />
    </Box>
  );
}
