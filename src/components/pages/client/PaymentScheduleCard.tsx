/* eslint-disable @typescript-eslint/no-explicit-any */
import BaseText, { BaseTitle } from "@/components/elements/Texts";
import CardLayout from "@/components/layouts/CardLayout";
import { paymentAmount } from "@/utils/helpers";
import { Box, Stack } from "@mui/material";
import moment from "moment";
import React from "react";

export function PaymentScheduleTable({ paymentSchedule }: { paymentSchedule?: any[] }) {
  const checkPaymentStatus = (data: any) => {
    const { status, payment_date } = data;
    const currentDate = new Date();
    const paymentDate = new Date(payment_date);
    if (status === "paid") return "green";
    if (status === "overpay") return "blue";
    if (currentDate > paymentDate) return "red";
    return "";
  };

  const formatDate = (date: string) => {
    return moment(date, "YYYY-MM-DD").format("DD.MM.YYYY");
  };

  return (
    <Box sx={{ display: "block", maxHeight: "70vh", overflowY: "auto", marginTop: "1rem" }}>
      <table className="payment-schedule-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Дата</th>
            <th>Сумма</th>
            <th>Оплачено</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {paymentSchedule && paymentSchedule.length > 0 ? (
            paymentSchedule.map((item, index) => (
              <tr key={index} className={checkPaymentStatus(item)}>
                <td>{index + 1}</td>
                <td>{formatDate(item.payment_date)}</td>
                <td>{paymentAmount(item.amount_income)}</td>
                <td>{paymentAmount(item.amount_expense)}</td>
                <td>{["overpay", "paid"].includes(item.status) ? "Оплачен" : "Не оплачен"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} style={{ textAlign: "center" }}>
                Нет данных
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Box>
  );
}

export default function PaymentScheduleCard({ data }: { data: any }) {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <BaseTitle>График оплаты</BaseTitle>
          <BaseText>08/13</BaseText>
        </Box>
        <PaymentScheduleTable paymentSchedule={data} />
      </Stack>
    </CardLayout>
  );
}
