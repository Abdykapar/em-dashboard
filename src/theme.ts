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
        info: {
          main: "#2664EB",
        },
        success: {
          main: "#A3F1B7",
        },
        warning: {
          main: "#2BA81D",
        },
        background: {
          default: "#EEEFF2",
          paper: "#FFFFFF",
        },
        grey: {
          100: "#8C929D",
          200: "#EEEFF2",
          300: "#303651",
          400: "#303651",
        },
        text: {
          primary: "#303651",
          secondary: "#2664EB",
        },
        textSecondary: {
          main: "#303651",
        },
        text3: {
          main: "#ffffff",
        },
        text4: {
          main: "#2664EB",
        },
        text5: {
          main: "#ffffff",
        },
        text6: {
          main: "#303651",
        },
        red: {
          main: "#C52525",
        },
        green: {
          main: "#2BA81D",
        },
        graygGreen: {
          main: "#8C929D",
        },
        backgroundSecondary: {
          main: "#ffffff",
        },
        whiteGrey: {
          main: "#EEEFF2",
        },
        blackBlue: {
          main: "#303651",
        },
        whiteDark: {
          main: "#ffffff",
        },
        border: {
          light: "#8C929D",
          main: "#8C929D",
          dark: "#8C929D",
          contrastText: "#8C929D",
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
        info: {
          main: "#5081F2",
        },
        warning: {
          main: "#2BA81D",
        },
        background: {
          default: "#060910",
          paper: "#0E1118",
        },
        grey: {
          100: "#8C929D",
          200: "#191E29",
          300: "#8C929D",
          400: "#191E29",
        },
        text: {
          primary: "#8C929D",
          secondary: "#2664EB",
        },
        textSecondary: {
          main: "#060910",
        },
        text3: {
          main: "#8C929D",
        },
        text4: {
          main: "#ffffff",
        },
        text5: {
          main: "#060910",
        },
        text6: {
          main: "#ffffff",
        },
        red: {
          main: "#F56764",
        },
        green: {
          main: "#A3F1B7",
        },
        graygGreen: {
          main: "#A3F1B7",
        },
        backgroundSecondary: {
          main: "#191E29",
        },
        whiteGrey: {
          main: "#8C929D",
        },
        blackBlue: {
          main: "#5081F2",
        },
        whiteDark: {
          main: "#303651",
        },
        border: {
          light: "#0E1118",
          main: "#0E1118",
          dark: "#0E1118",
          contrastText: "#0E1118",
        },
        error: {
          main: "#C52525",
        },
      },
    },
  },
});

export default theme;
