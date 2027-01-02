import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../Home";

describe("Home", () => {
  it("communicates the lead frontend positioning and primary actions", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: /lead frontend engineer building scalable enterprise applications/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view featured work/i })).toHaveAttribute("href", "/case-studies");
    expect(screen.getByRole("link", { name: /download jitendra mishra's resume/i })).toHaveAttribute("href", "/Jitendra_Mishra_Europe_Frontend_Lead_CV.pdf");
    expect(screen.getByRole("heading", { name: /enterprise systems, explained clearly/i })).toBeInTheDocument();
  });
});
