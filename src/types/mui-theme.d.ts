import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    textSecondary: Palette["primary"];
    backgroundSecondary: Palette["primary"];
  }

  interface PaletteOptions {
    textSecondary?: PaletteOptions["primary"];
    backgroundSecondary?: PaletteOptions["primary"];
  }
}

// For sx prop and styled components support
declare module "@mui/material/styles/createPalette" {
  interface CommonColors {
    textSecondary: string;
    backgroundSecondary: string;
  }
}
