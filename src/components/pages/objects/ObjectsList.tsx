/* eslint-disable @typescript-eslint/no-explicit-any */
import BaseText, { BaseText2 } from "@/components/elements/Texts";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { FormatNumberWithSpaces } from "@/utils/helpers";
import { Box, Stack } from "@mui/material";
import React, { useContext } from "react";

export default function ObjectList({
  Actions,
}: {
  Actions?: React.ComponentType<{ data?: any }>;
}) {
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};

  const { apartments = [] } = value ?? {};

  return (
    <table className="objects-list-table">
      <tbody>
        {apartments?.map((a: any) => (
          <tr key={a.id}>
            <td width="200px">
              <Box
                sx={{
                  gap: "1rem",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <img
                  width="56px"
                  height="56px"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMXbAQ7OJU0FFE6OfKZBmzmWh09fSABzuGiA&s"
                />

                <Stack spacing={2}>
                  <BaseText2>Комната:</BaseText2>
                  <BaseText>{a.room}</BaseText>
                </Stack>
              </Box>
            </td>
            <td>
              <Stack spacing={2}>
                <BaseText2>кв2м:</BaseText2>
                <BaseText>{a.area}</BaseText>
              </Stack>
            </td>
            <td>
              <Stack spacing={2}>
                <BaseText2>Цена:</BaseText2>
                <BaseText>{FormatNumberWithSpaces(a.price)}</BaseText>
              </Stack>
            </td>
            <td>
              <Stack spacing={2}>
                <BaseText2>Подъезд:</BaseText2>
                <BaseText>{a.entrance}</BaseText>
              </Stack>
            </td>
            <td>
              <Stack spacing={2}>
                <BaseText2>Блок:</BaseText2>
                <BaseText>{a.block}</BaseText>
              </Stack>
            </td>
            <td>
              <Stack spacing={2}>
                <BaseText2>Бронь:</BaseText2>
                <BaseText>...</BaseText>
              </Stack>
            </td>
            <td>
              <Box
                sx={{
                  display: "flex",
                  gap: "1rem",
                  justifyContent: "flex-end",
                }}
              >
                {Actions && <Actions data={a} />}
              </Box>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
