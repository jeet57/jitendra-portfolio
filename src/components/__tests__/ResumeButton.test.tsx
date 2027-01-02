import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ResumeButton from "../ResumeButton";

describe("ResumeButton", () => {
  it("points to the supplied CV PDF", () => {
    render(<ResumeButton />);

    const resume = screen.getByRole("link", { name: /download jitendra mishra's resume/i });
    expect(resume).toHaveAttribute("href", "/Jitendra_Mishra_Europe_Frontend_Lead_CV.pdf");
    expect(resume).toHaveAttribute("download", "Jitendra-Mishra-Resume.pdf");
  });
});
