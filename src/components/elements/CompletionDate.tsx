import { Box } from "@mui/material";
import React, { useMemo } from "react";
import moment from "moment";

export default function CompletionDate({ date }: { date: string }) {
  const formatDate = useMemo(
    () => moment(date, "YYYY-MM-DD").format("DD.MM.YYYY"),
    [date]
  );
  return <Box sx={{ width: "100px" }}>{formatDate}</Box>;
}
