"use client";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "class",
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#FF5733",
        },
        background: {
          default: "#EEEFF2",
          paper: "#FFFFFF",
        },
        grey: {
          100: "#8C929D",
          200: "#EEEFF2",
        },
        text: {
          primary: "#303651",
          secondary: "#2664EB",
        },
      },
    },
    dark: {
      palette: {
        primary: {
          main: "#E0C2FF",
        },
        background: {
          default: "#060910",
          paper: "#0E1118",
        },
        grey: {
          100: "#8C929D",
          200: "#191E29",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#2664EB",
        },
      },
    },
  },
});

export default theme;
