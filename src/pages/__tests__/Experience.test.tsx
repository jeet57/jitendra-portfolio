import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Experience from "../Experience";

describe("Experience", () => {
  it("keeps employer and client assignments distinct", () => {
    render(<Experience />);

    expect(screen.getByText(/Cognizant · Client: TD Bank/i)).toBeInTheDocument();
    expect(screen.getByText(/Cognizant · Client: JPMorgan Chase/i)).toBeInTheDocument();
    expect(screen.getByText(/Mar 2026 – Present/i)).toBeInTheDocument();
    expect(screen.getByText(/Jun 2023 – Feb 2026/i)).toBeInTheDocument();
  });
});
