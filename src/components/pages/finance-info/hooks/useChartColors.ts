import { Palette, useColorScheme } from "@mui/material";
import theme from "@/theme";

// colorSchemes exists at runtime on a cssVariables theme but isn't on the public Theme type
const schemes = (theme as unknown as { colorSchemes?: Partial<Record<"light" | "dark", { palette: Palette }>> }).colorSchemes;

/**
 * Chart series colours as concrete hex values (x-charts writes them into SVG
 * attributes, where CSS variables don't resolve). Accent/neutrals follow the
 * active colour scheme from src/theme.ts; status colours are fixed.
 */
export function useChartColors() {
  const { mode, systemMode } = useColorScheme();
  const dark = (mode === "system" ? systemMode : mode) === "dark";
  const p = schemes?.[dark ? "dark" : "light"]?.palette;
  return {
    dark,
    blue: p?.info?.main ?? "#2664EB",
    muted: p?.grey?.[100] ?? "#8C929D",
    green: "#16a34a",
    greenSoft: dark ? "#166534" : "#86efac",
    orange: "#d97706",
    red: "#dc2626",
    purple: "#7c3aed",
  };
}
