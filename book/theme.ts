import { useEffect, useState } from "react";

export type ThemeChoice = "system" | "light" | "dark";

const key = "vendlinc.uix.theme";

function stored(): ThemeChoice {
  const value = localStorage.getItem(key);
  return value === "light" || value === "dark" ? value : "system";
}

/** Follows the system unless a theme is picked; the choice survives reloads. */
export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>(stored);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = choice === "dark" || (choice === "system" && media.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    };
    apply();
    if (choice === "system") localStorage.removeItem(key);
    else localStorage.setItem(key, choice);
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [choice]);
  return [choice, setChoice] as const;
}
