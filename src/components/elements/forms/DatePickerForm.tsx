import * as React from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers";
import { IconButton, InputAdornment } from "@mui/material";
import CalendarIcon from "@/components/icons/CalendarIcon";

export default function DatePickerForm() {
  const [open, setOpen] = React.useState(false);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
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
                <InputAdornment>
                  <IconButton onClick={() => setOpen(true)} edge='start'>
                    <CalendarIcon />
                  </IconButton>
                </InputAdornment>
              ),
            },
          },
        }}
      />
    </LocalizationProvider>
  );
}
