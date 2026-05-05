import BaseText from "@/components/elements/Texts";
import CardLayout from "@/components/layouts/CardLayout";
import { ApartmentInterface } from "@/services/apartment.service";
import { FormatNumberWithSpaces } from "@/utils/helpers";
import { Box, Stack } from "@mui/material";
import React, { useMemo } from "react";

export default function ObjectCard({
  Actions,
  data,
  handleClick,
}: {
  Actions?: React.ReactNode;
  data: ApartmentInterface;
  handleClick?: () => void;
}) {
  const rowInfo = useMemo(() => {
    return [
      { value1: "Комната", value2: data.room },
      { value1: "кв2:", value2: data.area },
      { value1: "Цена:", value2: FormatNumberWithSpaces(data.price) },
      { value1: "Блок:", value2: data.block },
      { value1: "Подъезд:", value2: data.entrance },
      { value1: "Этаж:", value2: data.floor },
      {
        value1: "Бронь:",
        value2: [data?.reserved_by?.first_name, data?.reserved_by?.last_name]
          .filter((i) => i)
          .join(" "),
      },
    ];
  }, [data]);
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          {data?.apartment_layout?.images?.length ? (
            <img
              onClick={handleClick}
              style={{
                maxWidth: "245px",
                objectFit: "contain",
                maxHeight: "245px"
              }}
              src={data?.apartment_layout?.images?.[0]?.file}
            />
          ) : (
            <Box
              sx={{
                width: "245px",
                height: "245px",
                backgroundColor: "var(--mui-palette-grey-300)",
                borderRadius: "4px"
              }}
            ></Box>
          )}
        </Box>

        {rowInfo.map((info) => (
          <Box
            key={info.value1}
            sx={{
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: "70px 1fr"
            }}
          >
            <BaseText>{info.value1}</BaseText>
            <BaseText>{info.value2}</BaseText>
          </Box>
        ))}

        <Box sx={{ display: "flex", gap: "1rem" }}>{Actions}</Box>
      </Stack>
    </CardLayout>
  );
}
