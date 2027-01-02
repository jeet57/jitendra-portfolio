import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Navbar from "../Navbar";

function renderNavbar() {
  return render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>,
  );
}

describe("Navbar mobile menu", () => {
  it("opens and closes the mobile menu via the toggle button", async () => {
    const user = userEvent.setup();
    renderNavbar();
    const toggle = screen.getByRole("button", { name: /open navigation menu/i });
    await user.click(toggle);
    expect(screen.getByRole("navigation")).toHaveTextContent("Case Studies");
    await user.click(screen.getByRole("button", { name: /close navigation menu/i }));
    expect(screen.queryByRole("navigation")).toHaveTextContent("");
  });

  it("closes the mobile menu when Escape is pressed", async () => {
    const user = userEvent.setup();
    renderNavbar();
    await user.click(screen.getByRole("button", { name: /open navigation menu/i }));
    const menu = document.getElementById("mobile-menu");
    expect(menu).not.toBeNull();
    await user.keyboard("{Escape}");
    expect(document.getElementById("mobile-menu")).toBeNull();
  });

  it("closes the mobile menu when a route link is selected", async () => {
    const user = userEvent.setup();
    renderNavbar();
    await user.click(screen.getByRole("button", { name: /open navigation menu/i }));
    await user.click(screen.getAllByRole("link", { name: /contact/i })[0]);
    expect(document.getElementById("mobile-menu")).toBeNull();
  });
});
