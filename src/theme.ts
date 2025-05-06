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
        background: {
          default: "#EEEFF2",
        },
        grey: {
          100: "#8C929D",
        },
        text: {
          primary: "#303651",
        },
      },
    },
    dark: {
      palette: {
        primary: {
          main: "#E0C2FF",
        },
        background: {
          default: "#EEEFF2",
        },
        grey: {
          100: "#8C929D",
        },
        text: {
          primary: "#303651",
        },
      },
    },
  },
});

export default theme;
