/* eslint-disable @typescript-eslint/no-explicit-any */
import ContainerTitle from "@/components/elements/ContainerTitle";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import { BaseText2 } from "@/components/elements/Texts";
import SearchIcon from "@/components/icons/SearchIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React, { ReactNode } from "react";
import ApplicationItem, { Application } from "./ApplicationItem";
import { WhiteButton } from "@/components/elements/buttons/Buttons";

export default function ApplicationCard({
  title,
  Icon,
  subtitle,
  search,
  data,
  Actions,
  loadMore,
  hasNext,
  setData
}: {
  title: string;
  Icon: ReactNode;
  subtitle: string;
  search?: boolean;
  data: any;
  Actions?: any;
  loadMore?: () => void;
  hasNext?: boolean;
  setData?: (d: any) => void;
}) {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <ContainerTitle title={title} Icon={Icon} base />
          <BaseText2>{subtitle}</BaseText2>
        </Box>

        {search && (
          <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
            <InputForm Icon={SearchIcon} fullWidth placeholder="Поиск документа" />
          </FormikForm>
        )}

        <Stack
          spacing={2}
          sx={{
            flex: 1,
            minHeight: 0,
            overflow: "auto",
            pr: "10px",
            // Firefox
            scrollbarWidth: "thin",
            scrollbarColor: `grey.200 grey.100`,
            // Webkit (Chrome, Edge, Safari)
            "&::-webkit-scrollbar": {
              width: "8px"
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: "grey.100",
              borderRadius: 1
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "grey.200",
              borderRadius: 1
            }
          }}
        >
          {data?.map((d: Application) => (
            <ApplicationItem setData={setData} key={d.id} item={d} Actions={Actions} />
          ))}
        </Stack>

        {hasNext ? (
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <WhiteButton onClick={loadMore} label="Загрузить ещё" />
          </Box>
        ) : null}
      </Stack>
    </CardLayout>
  );
}
