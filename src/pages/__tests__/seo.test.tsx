import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import Home from "../Home";
import { CASE_STUDIES } from "../../features/portfolio/caseStudies.data";

function renderPage(path: string, element: React.ReactElement) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      {element}
    </MemoryRouter>,
  );
}

const SITE_NAME = "Jitendra Mishra";

describe("SEO metadata (useSEO effect)", () => {
  beforeEach(() => {
    document.head.innerHTML = "";
    document.title = "";
  });

  it("sets title, description and canonical for the home page after render", async () => {
    renderPage("/", <Home />);
    await waitFor(() => expect(document.title).toContain(SITE_NAME));
    const description = document.querySelector('meta[name="description"]');
    expect(description?.getAttribute("content")).toBeTruthy();
    const canonical = document.querySelector('link[rel="canonical"]');
    expect(canonical?.getAttribute("href")).toBe("https://jitendramishra.vercel.app/");
  });

  it("sets a case-study-specific title for a detail route", async () => {
    const study = CASE_STUDIES[0];
    if (!study) throw new Error("CASE_STUDIES should not be empty");
    const { default: CaseStudyDetail } = await import("../CaseStudyDetail");
    renderPage(`/case-studies/${study.id}`, <CaseStudyDetail />);
    await waitFor(() => expect(document.title).toContain(SITE_NAME));
    expect(document.title).not.toBe(`${SITE_NAME}`);
    const canonical = document.querySelector('link[rel="canonical"]');
    expect(canonical?.getAttribute("href")).toContain(`/case-studies/${study.id}`);
  });

  it("resets metadata when moving to an unknown case-study id", async () => {
    const { default: CaseStudyDetail } = await import("../CaseStudyDetail");
    renderPage("/case-studies/does-not-exist", <CaseStudyDetail />);
    await waitFor(() => expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument());
    await waitFor(() => expect(document.title).toContain(SITE_NAME));
  });
});
