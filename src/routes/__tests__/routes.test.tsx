import { Suspense, lazy } from "react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ROUTES } from "../../routes/paths";
import { CASE_STUDIES } from "../../features/portfolio/caseStudies.data";

const pages = {
  home: lazy(() => import("../../pages/Home")),
  about: lazy(() => import("../../pages/About")),
  experience: lazy(() => import("../../pages/Experience")),
  skills: lazy(() => import("../../pages/Skills")),
  caseStudies: lazy(() => import("../../pages/CaseStudies")),
  caseStudyDetail: lazy(() => import("../../pages/CaseStudyDetail")),
  architecture: lazy(() => import("../../pages/Architecture")),
  leadership: lazy(() => import("../../pages/Leadership")),
  contact: lazy(() => import("../../pages/Contact")),
  notFound: lazy(() => import("../../pages/NotFound")),
};

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Suspense fallback="Loading…">
        <Routes>
          <Route path={ROUTES.home} element={<pages.home />} />
          <Route path={ROUTES.about} element={<pages.about />} />
          <Route path={ROUTES.experience} element={<pages.experience />} />
          <Route path={ROUTES.skills} element={<pages.skills />} />
          <Route path={ROUTES.caseStudies} element={<pages.caseStudies />} />
          <Route path={ROUTES.caseStudyDetail} element={<pages.caseStudyDetail />} />
          <Route path={ROUTES.architecture} element={<pages.architecture />} />
          <Route path={ROUTES.leadership} element={<pages.leadership />} />
          <Route path={ROUTES.contact} element={<pages.contact />} />
          <Route path="*" element={<pages.notFound />} />
        </Routes>
      </Suspense>
    </MemoryRouter>,
  );
}

const routeExpectations: Array<{ path: string; heading: RegExp }> = [
  { path: "/", heading: /lead frontend engineer/i },
  { path: "/about", heading: /about/i },
  { path: "/experience", heading: /experience/i },
  { path: "/skills", heading: /frontend toolkit/i },
  { path: "/case-studies", heading: /case studies/i },
  { path: "/architecture", heading: /architecture/i },
  { path: "/leadership", heading: /leadership/i },
  { path: "/contact", heading: /contact/i },
];

describe("routing", () => {
  it.each(routeExpectations)("renders $path", async ({ path, heading }) => {
    renderRoute(path);
    expect(await screen.findByRole("heading", { level: 1, name: heading })).toBeInTheDocument();
  });

  it("renders a case-study detail route for a valid id", async () => {
    const study = CASE_STUDIES[0];
    if (!study) throw new Error("CASE_STUDIES should not be empty");
    renderRoute(`/case-studies/${study.id}`);
    expect(await screen.findByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("renders the not-found page for an invalid case-study id", async () => {
    renderRoute("/case-studies/does-not-exist");
    expect(await screen.findByRole("heading", { level: 1, name: /case study not found/i })).toBeInTheDocument();
  });

  it("renders the not-found page for an unknown route", async () => {
    renderRoute("/no-such-page");
    expect(await screen.findByRole("heading", { level: 1, name: /not found|page not/i })).toBeInTheDocument();
  });
});
