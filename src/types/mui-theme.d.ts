import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    textSecondary: Palette["primary"];
  }

  interface PaletteOptions {
    textSecondary?: PaletteOptions["primary"];
  }
}

// For sx prop and styled components support
declare module "@mui/material/styles/createPalette" {
  interface CommonColors {
    textSecondary: string;
  }
}
