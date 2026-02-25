import { useColorScheme } from "@mui/material";

export default function useThemeMode() {
  const { mode, systemMode } = useColorScheme();
  const isDarkMode = (mode === "system" ? systemMode : mode) === "dark";

  console.log("mode", mode, systemMode);

  return { isDarkMode, mode: systemMode ?? mode };
}
