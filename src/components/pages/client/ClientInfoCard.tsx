import RowInfo from "@/components/elements/RowInfo";
import { BaseTitle } from "@/components/elements/Texts";
import CardLayout from "@/components/layouts/CardLayout";
import { Stack } from "@mui/material";
import React from "react";

const data = [
  { value1: "ФИО", value2: "Иманалиева A" },
  { value1: "кв2:", value2: "47кв2м" },
  { value1: "ID:", value2: "ID021236" },
  { value1: "мес. оплата:", value2: "+996 777 555 555" },
  { value1: "Номер:", value2: "68 000" },
  { value1: "Общая сумма:", value2: "1 500 000" },
  { value1: "В процентах", value2: "78%" },
  { value1: "Менеджер:", value2: "Иманалиев Б" },
  { value1: "Завершение:", value2: "02.08.2025" },
];

export default function ClientInfoCard() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <BaseTitle>Информация</BaseTitle>

        <RowInfo data={data} />
      </Stack>
    </CardLayout>
  );
}
