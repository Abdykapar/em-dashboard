import * as React from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers";
import { IconButton, InputAdornment, Stack } from "@mui/material";
import CalendarIcon from "@/components/icons/CalendarIcon";
import BaseText from "../Texts";

export default function DateTimePickerForm({
  fullWidth,
  label,
}: {
  fullWidth?: boolean;
  label?: string;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <Stack
      spacing={1}
      sx={{
        width: fullWidth ? '100%' : 'auto',
      }}
    >
      {label && <BaseText>{label}</BaseText>}
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateTimePicker
          open={open}
          onOpen={() => setOpen(true)}
          onClose={() => setOpen(false)}
          format='DD.MM.YYYY HH:mm'
          slots={{
            openPickerIcon: () => null,
          }}
          slotProps={{
            textField: {
              variant: 'filled',
              size: 'small',
              hiddenLabel: true,
              InputProps: {
                sx: {
                  backgroundColor: `var(--mui-palette-secondary-main) !important`,
                  borderRadius: '8px',
                  '&:before, &:after, &:hover:before': {
                    display: 'none !important',
                  },
                },
                startAdornment: (
                  <InputAdornment position='start'>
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
    </Stack>
  );
}
