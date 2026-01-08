import { useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

export function useTheme() {
  const mode = useSelector((state: RootState) => state.theme.mode);

  useEffect(() => {
    const root = window.document.documentElement;

    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [mode]);

  useEffect(() => {
    localStorage.setItem("theme", mode);
  }, [mode]);
  

  return mode;
}
