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
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          {data?.photo?.file ? (
            <img
              style={{
                maxWidth: '245px',
                objectFit: 'contain',
                maxHeight: '245px'
              }}
              src={data?.photo?.file}
            />
          ) : (
            <Box
              sx={{
                width: '245px',
                height: '145px',
                backgroundColor: 'var(--mui-palette-grey-300)',
                borderRadius: '4px'
              }}
            ></Box>
          )}
        </Box>

        <RowInfo data={rowInfo} KeyWrapper={BaseText2} ValueWrapper={BaseText} />

        <Box sx={{ display: 'flex', gap: '1rem' }}>{Actions}</Box>
      </Stack>
    </CardLayout>
  );
}
