import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../../features/theme/themeSlice";
import ThemeToggle from "../ThemeToggle";

function renderWithStore() {
  const store = configureStore({ reducer: { theme: themeReducer } });
  render(
    <Provider store={store}>
      <ThemeToggle />
    </Provider>
  );
  return store;
}

describe("ThemeToggle", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("shows the option to switch to dark mode by default", () => {
    renderWithStore();
    expect(screen.getByRole("button", { name: /switch to dark mode/i })).toBeInTheDocument();
  });

  it("toggles theme mode when clicked", async () => {
    const user = userEvent.setup();
    const store = renderWithStore();

    expect(store.getState().theme.mode).toBe("light");

    await user.click(screen.getByRole("button", { name: /switch to dark mode/i }));

    expect(store.getState().theme.mode).toBe("dark");
    expect(
      screen.getByRole("button", { name: /switch to light mode/i })
    ).toBeInTheDocument();
  });
});
