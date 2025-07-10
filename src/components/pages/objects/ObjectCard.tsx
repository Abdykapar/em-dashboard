import RowInfo from "@/components/elements/RowInfo";
import BaseText, { BaseText2 } from "@/components/elements/Texts";
import DotsIcon from "@/components/icons/DotsIcon";
import ExportIcon from "@/components/icons/ExportIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";

const data = [
  { value1: "Комната", value2: "1 комнатная" },
  { value1: "кв2:", value2: "56" },
  { value1: "Цена:", value2: "1500 000" },
  { value1: "Торг:", value2: "1450 000" },
  { value1: "Подъезд:", value2: "А блок" },
  { value1: "Этаж:", value2: "6 этаж" },
  { value1: "Бронь:", value2: "Анна Де Армас" },
];

export default function ObjectCard({ Actions }: { Actions?: React.ReactNode }) {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <img
            style={{
              maxWidth: "245px",
              objectFit: "contain",
              maxHeight: "245px",
            }}
            src='https://static.vecteezy.com/system/resources/previews/055/512/413/non_2x/plan-of-studio-apartment-with-kitchen-and-bedroom-floor-plan-with-furniture-placement-color-drawing-of-the-room-interior-design-in-top-view-vector.jpg'
          />
        </Box>

        <RowInfo data={data} KeyWrapper={BaseText2} ValueWrapper={BaseText} />

        <Box sx={{ display: "flex", gap: "1rem" }}>{Actions}</Box>
      </Stack>
    </CardLayout>
  );
}
