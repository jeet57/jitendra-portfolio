import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/theme/themeSlice";
import type { RootState } from "../store";

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const mode = useSelector((state: RootState) => state.theme.mode);

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
      className="px-3 py-1 border rounded text-sm text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white"
    >
      {mode === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}

