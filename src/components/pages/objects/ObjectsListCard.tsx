import BaseText, { BaseText2 } from "@/components/elements/Texts";
import CopyIcon from "@/components/icons/CopyIcon";
import EditIcon from "@/components/icons/EditIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";

export default function ObjectListCard() {
  return (
    <CardLayout>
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
              <IconButton>
                <TrashIcon />
              </IconButton>
              <IconButton>
                <CopyIcon />
              </IconButton>
              <IconButton>
                <EditIcon color='var(--mui-palette-primary-main)' />
              </IconButton>
            </td>
          </tr>
          <tr>
            <td>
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
              <IconButton>
                <TrashIcon />
              </IconButton>
              <IconButton>
                <CopyIcon />
              </IconButton>
              <IconButton>
                <EditIcon color='var(--mui-palette-primary-main)' />
              </IconButton>
            </td>
          </tr>
          <tr>
            <td>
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
            <td width='150px'>
              <IconButton>
                <TrashIcon />
              </IconButton>
              <IconButton>
                <CopyIcon />
              </IconButton>
              <IconButton>
                <EditIcon color='var(--mui-palette-primary-main)' />
              </IconButton>
            </td>
          </tr>
        </tbody>
      </table>
    </CardLayout>
  );
}
