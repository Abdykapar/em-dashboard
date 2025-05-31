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
          main: "#2664EB",
        },
        secondary: {
          main: "#EEEFF2",
        },
        background: {
          default: "#EEEFF2",
          paper: "#FFFFFF",
        },
        grey: {
          100: "#8C929D",
          200: "#EEEFF2",
          300: "#303651",
        },
        text: {
          primary: "#303651",
          secondary: "#2664EB",
        },
        error: {
          main: "#C52525",
        },
      },
    },
    dark: {
      palette: {
        primary: {
          main: "#E0C2FF",
        },
        secondary: {
          main: "#191E29",
        },
        background: {
          default: "#060910",
          paper: "#0E1118",
        },
        grey: {
          100: "#8C929D",
          200: "#191E29",
          300: "#8C929D",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#2664EB",
        },
        error: {
          main: "#C52525",
        },
      },
    },
  },
});

export default theme;
