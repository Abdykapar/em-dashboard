import RowInfo from "@/components/elements/RowInfo";
import BaseText, { BaseText2 } from "@/components/elements/Texts";
import CardLayout from "@/components/layouts/CardLayout";
import { ApartmentInterface } from "@/services/apartment.service";
import { FormatNumberWithSpaces } from "@/utils/helpers";
import { Box, Stack } from "@mui/material";
import React, { useMemo } from "react";

export default function ObjectCard({
  Actions,
  data,
}: {
  Actions?: React.ReactNode;
  data: ApartmentInterface;
}) {
  const rowInfo = useMemo(() => {
    return [
      { value1: "Комната", value2: data.room },
      { value1: "кв2:", value2: data.area },
      { value1: "Цена:", value2: FormatNumberWithSpaces(data.price) },
      { value1: "Блок:", value2: data.block },
      { value1: "Подъезд:", value2: data.entrance },
      { value1: "Этаж:", value2: data.floor },
      { value1: "Бронь:", value2: "" },
    ];
  }, [data]);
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
            src="https://static.vecteezy.com/system/resources/previews/055/512/413/non_2x/plan-of-studio-apartment-with-kitchen-and-bedroom-floor-plan-with-furniture-placement-color-drawing-of-the-room-interior-design-in-top-view-vector.jpg"
          />
        </Box>

        <RowInfo
          data={rowInfo}
          KeyWrapper={BaseText2}
          ValueWrapper={BaseText}
        />

        <Box sx={{ display: "flex", gap: "1rem" }}>{Actions}</Box>
      </Stack>
    </CardLayout>
  );
}
