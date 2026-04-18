/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, CircularProgress, Stack } from "@mui/material";
import React from "react";
import SimpleSlider from "./forms/SimpleSlider";
import { FormatNumberWithSpaces } from "@/utils/helpers";
import BasePagination from "./BasePagination";

export default function UsersListSlider({
  handleClick,
  data,
  isLoading,
  paginationProps,
}: {
  handleClick: (user: any) => void;
  data: any[];
  isLoading?: boolean;
  paginationProps?: {
    count: number;
    page: number;
    onChange: (event: React.ChangeEvent<unknown>, page: number) => void;
  };
}) {
  return (
    <Stack spacing={2}>
      {data &&
        data?.map((user, index) => (
          <SimpleSlider
            key={index}
            value={user.paid_amount_percentage}
            handleClick={() => handleClick(user)}
            firstMark={user.full_name}
            lastMark={`${FormatNumberWithSpaces(user.total_amount)} 100%`}
            midTrack={{
              label: `${FormatNumberWithSpaces(user.sum_of_amount_expense)} ${user.paid_amount_percentage}%`,
              position: user.paid_amount_percentage,
            }}
            disabled
          />
        ))}

      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <CircularProgress color="inherit" enableTrackSlot size="30px" />
        </Box>
      )}
      {paginationProps?.count ? <BasePagination {...paginationProps} /> : null}
    </Stack>
  );
}
