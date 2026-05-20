import { PAYMENT_STATUSES } from "@/utils/contstants";
import { OverdueCount } from "@/utils/helpers";
import { Chip } from "@mui/material";
import React from "react";

export default function PaymentStatus({
  status,
  count,
}: {
  status: string;
  count: number;
}) {
  return status === PAYMENT_STATUSES.PAID ? (
    <Chip
      label="Оплачено"
      size="small"
      color="success"
      sx={{ fontSize: "0.75rem", fontWeight: 500 }}
    />
  ) : status === PAYMENT_STATUSES.PARTIAL ? (
    <Chip
      label="Частично оплачено"
      size="small"
      color="secondary"
      sx={{ fontSize: "0.75rem", fontWeight: 500 }}
    />
  ) : status === PAYMENT_STATUSES.OVERDUE ? (
    <Chip
      label={`Просрочено +${OverdueCount(count, "День")}`}
      size="small"
      color="error"
      sx={{ fontSize: "0.75rem", fontWeight: 500 }}
    />
  ) : status === PAYMENT_STATUSES.OVERPAYMENT ? (
    <Chip
      label="Переплата"
      size="small"
      color="info"
      sx={{ fontSize: "0.75rem", fontWeight: 500 }}
    />
  ) : status === PAYMENT_STATUSES.COMPLETED ? (
    <Chip
      label="Завершено"
      size="small"
      color="primary"
      sx={{ fontSize: "0.75rem", fontWeight: 500 }}
    />
  ) : (
    status
  );
}
