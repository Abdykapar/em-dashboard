/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers";
import { IconButton, InputAdornment, Stack } from "@mui/material";
import BaseText from "../Texts";
import { getIn, useFormikContext } from "formik";
import dayjs from "dayjs";
import CustomErrorMessage from "./CustomErrorMessage";
import ClockIcon from "@/components/icons/ClockIcon";

export default function TimePickerForm({
  fullWidth,
  label,
  name,
  format,
  disabled,
}: {
  fullWidth?: boolean;
  label?: string;
  name: string;
  format?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const formikContext = useFormikContext<Record<string, any>>();
  const { setFieldValue, values, errors } = formikContext ?? {};

  const fieldValue = values ? getIn(values, name) : null;

  return (
    <Stack
      spacing={1}
      sx={{
        width: fullWidth ? "100%" : "auto",
      }}
    >
      {label && <BaseText>{label}</BaseText>}
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <TimePicker
          disabled={disabled}
          open={open}
          onOpen={() => setOpen(true)}
          onClose={() => setOpen(false)}
          format={format || "HH:mm"}
          onChange={(newValue) => setFieldValue(name, newValue)}
          value={dayjs(fieldValue)}
          slots={{
            openPickerIcon: () => null,
          }}
          slotProps={{
            textField: {
              variant: "filled",
              size: "small",
              hiddenLabel: true,
              InputProps: {
                sx: {
                  backgroundColor: `var(--mui-palette-secondary-main) !important`,
                  borderRadius: "8px",
                  "&:before, &:after, &:hover:before": {
                    display: "none !important",
                  },
                },
                startAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      disabled={disabled}
                      onClick={() => setOpen(true)}
                      edge="start"
                    >
                      <ClockIcon color="var(--mui-palette-grey-300)" />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            },
          }}
        />
      </LocalizationProvider>
      {errors?.[name || ""] && (
        <CustomErrorMessage message={errors[name ?? ""]} />
      )}
    </Stack>
  );
}
