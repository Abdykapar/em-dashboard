import { useColorScheme } from "@mui/material";

export default function useThemeMode() {
  const { mode, systemMode } = useColorScheme();
  const isDarkMode = (mode === "system" ? systemMode : mode) === "dark";

  return { isDarkMode, mode };
}
