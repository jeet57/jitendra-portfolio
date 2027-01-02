import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../../features/theme/themeSlice";
import Navbar from "../Navbar";

function renderNavbar() {
  return render(
    <Provider store={configureStore({ reducer: { theme: themeReducer } })}>
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    </Provider>,
  );
}

describe("Navbar", () => {
  it("opens and closes the mobile navigation", async () => {
    const user = userEvent.setup();
    renderNavbar();

    const menuButton = screen.getByRole("button", { name: /open navigation menu/i });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await user.click(menuButton);
    expect(screen.getByRole("button", { name: /close navigation menu/i })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("link", { name: "Projects" })).toHaveLength(2);

    await user.click(screen.getByRole("button", { name: /close navigation menu/i }));
    expect(screen.getByRole("button", { name: /open navigation menu/i })).toHaveAttribute("aria-expanded", "false");
  });
});
