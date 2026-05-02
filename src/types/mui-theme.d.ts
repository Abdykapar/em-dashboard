import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    textSecondary: Palette["primary"];
    backgroundSecondary: Palette["primary"];
    text3: Palette["primary"];
    text4: Palette["primary"];
    text5: Palette["primary"];
    text6: Palette["primary"];
    red: Palette["primary"];
    green: Palette["primary"];
    whiteGrey: Palette["primary"];
    blackBlue: Palette["primary"];
    whiteDark: Palette["primary"];
    graygGreen: Palette["primary"];
    border: Palette["primary"];
  }

  interface PaletteOptions {
    textSecondary?: PaletteOptions["primary"];
    backgroundSecondary?: PaletteOptions["primary"];
    text3?: PaletteOptions["primary"];
    text4?: PaletteOptions["primary"];
    text5?: PaletteOptions["primary"];
    red?: PaletteOptions["primary"];
    green?: PaletteOptions["primary"];
    whiteGrey?: PaletteOptions["primary"];
    blackBlue?: PaletteOptions["primary"];
    whiteDark?: PaletteOptions["primary"];
    graygGreen?: PaletteOptions["primary"];
    text6?: PaletteOptions["primary"];
    border?: Palette["primary"];
  }
}

// For sx prop and styled components support
declare module "@mui/material/styles/createPalette" {
  interface CommonColors {
    textSecondary: string;
    backgroundSecondary: string;
    text3: string;
    text4: string;
    text5: string;
    red: string;
    green: string;
    whiteGrey: string;
    blackBlue: string;
    whiteDark: string;
    text6: string;
    border: string;
    graygGreen: string;
  }
}
