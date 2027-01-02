import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import CaseStudyCard from "../CaseStudyCard";
import { CASE_STUDIES } from "../caseStudies.data";

describe("CaseStudyCard", () => {
  it("links the TD Bank project to its detailed case study", () => {
    const study = CASE_STUDIES[0];
    if (!study) throw new Error("TD Bank case study is missing");

    render(
      <MemoryRouter>
        <CaseStudyCard study={study} />
      </MemoryRouter>,
    );

    expect(screen.getByText("TD Bank")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /read case study/i })).toHaveAttribute("href", "/case-studies/td-bank-payment-micro-app");
  });
});
