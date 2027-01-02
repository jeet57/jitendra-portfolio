import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CASE_STUDIES } from "../../features/portfolio/caseStudies.data";
import { SKILL_CATEGORIES } from "../../content/skills";
import { ROUTES } from "../../routes/paths";

const SITEMAP_URLS = ["/about", "/experience", "/skills", "/case-studies", "/architecture", "/leadership", "/contact"];

function renderWithRouter(ui: React.ReactElement, path = "/") {
  return render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>);
}

describe("content integrity", () => {
  it("exposes all seven case studies", () => {
    expect(CASE_STUDIES).toHaveLength(7);
  });

  it("uses the employer—client distinction across experience data", async () => {
    const { EXPERIENCE } = await import("../../data/experience.data");
    const clients = EXPERIENCE.map((role) => role.client).filter(Boolean);
    expect(clients).toContain("TD Bank");
    expect(clients).toContain("JPMorgan Chase");
    expect(clients).toContain("United Airlines");
  });

  it("keeps TypeScript in the skills data pending user-confirmed level", () => {
    const ts = SKILL_CATEGORIES.flatMap((c) => c.skills).find((s) => s.name === "TypeScript");
    expect(ts).toBeDefined();
  });
});

describe("resume PDF asset", () => {
  it("is linked from the home page and points at the real CV file", async () => {
    const { default: Home } = await import("../../pages/Home");
    renderWithRouter(<Home />);
    const link = await screen.findByRole("link", { name: /resume|cv/i });
    expect(link).toHaveAttribute("href", expect.stringContaining(".pdf"));
  });

  it("exists as a served asset in the public directory", () => {
    expect(existsSync(join(process.cwd(), "public", "Jitendra_Mishra_Europe_Frontend_Lead_CV.pdf"))).toBe(true);
  });
});

describe("sitemap coverage", () => {
  it("includes every primary route", () => {
    const xml = readFileSync(join(process.cwd(), "public", "sitemap.xml"), "utf-8");
    expect(xml).toContain("<loc>https://jitendramishra.vercel.app/</loc>");
    for (const route of SITEMAP_URLS) {
      expect(xml).toContain(`<loc>https://jitendramishra.vercel.app${route}</loc>`);
    }
    expect(xml).toContain(ROUTES.caseStudyDetail.replace(":id", CASE_STUDIES[0]?.id ?? ""));
  });
});
