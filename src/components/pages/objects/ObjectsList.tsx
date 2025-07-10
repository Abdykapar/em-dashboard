import BaseText, { BaseText2 } from "@/components/elements/Texts";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function ObjectList({ Actions }: { Actions?: React.ReactNode }) {
  return (
    <table className='objects-list-table'>
      <tbody>
        <tr>
          <td width='200px'>
            <Box
              sx={{
                gap: "1rem",
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                width='56px'
                height='56px'
                src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMXbAQ7OJU0FFE6OfKZBmzmWh09fSABzuGiA&s'
              />

              <Stack spacing={2}>
                <BaseText2>Комната:</BaseText2>
                <BaseText>1</BaseText>
              </Stack>
            </Box>
          </td>
          <td>
            <Stack spacing={2}>
              <BaseText2>кв2м:</BaseText2>
              <BaseText>54</BaseText>
            </Stack>
          </td>
          <td>
            <Stack spacing={2}>
              <BaseText2>Цена:</BaseText2>
              <BaseText>1450 000</BaseText>
            </Stack>
          </td>
          <td>
            <Stack spacing={2}>
              <BaseText2>Подъезд:</BaseText2>
              <BaseText>6</BaseText>
            </Stack>
          </td>
          <td>
            <Stack spacing={2}>
              <BaseText2>Блок:</BaseText2>
              <BaseText>Блок А</BaseText>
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
              sx={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}
            >
              {Actions}
            </Box>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
