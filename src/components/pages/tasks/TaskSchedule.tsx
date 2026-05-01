/* eslint-disable @typescript-eslint/no-explicit-any */
import SimpleSchedule from "@/components/elements/schedule/SimpleSchedule";
import { Box } from "@mui/material";
import React from "react";

export default function TaskSchedule(props: any) {
  return (
    <Box>
      <SimpleSchedule {...props} />
    </Box>
  );
}
