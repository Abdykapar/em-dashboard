/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import DocumentText from "@/components/icons/DocumentText";
import SearchIcon from "@/components/icons/SearchIcon";
import TwotoneFrame from "@/components/icons/TwotoneFrame";
import CardLayout from "@/components/layouts/CardLayout";
import { formatDate } from "@/utils/helpers";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";

export default function DocumentsListCard({
  Actions,
  searchable,
  data
}: {
  searchable?: boolean;
  Actions: any;
  data: any;
}) {
  return (
    <CardLayout>
      <Stack spacing={2}>
        {searchable && (
          <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
            <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <InputForm fullWidth Icon={SearchIcon} placeholder="Название документа" />

              <IconButton>
                <TwotoneFrame />
              </IconButton>
            </Box>
          </FormikForm>
        )}

        <table className="documents-list-table">
          <tbody>
            {data.map((d: any) => (
              <tr key={d.id}>
                <td>
                  <Box
                    sx={{
                      gap: "1rem",
                      display: "flex",
                      alignItems: "center"
                    }}
                  >
                    <DocumentText />
                    {d.name}
                  </Box>
                </td>
                <td>{d.description}</td>
                <td>{formatDate(d.created)}</td>
                <td>
                  <Actions item={d} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Stack>
    </CardLayout>
  );
}
