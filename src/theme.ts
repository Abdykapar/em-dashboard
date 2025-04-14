"use client";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "var(--font-roboto)",
  },
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#FF5733",
        },
        // ...other tokens
      },
    },
    dark: {
      palette: {
        primary: {
          main: "#E0C2FF",
        },
        // ...other tokens
      },
    },
  },
});

export default theme;
