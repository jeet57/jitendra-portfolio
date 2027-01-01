import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { CASE_STUDIES } from "../src/features/portfolio/caseStudies.data";
import { ROUTES } from "../src/routes/paths";

const __dirname = dirname(fileURLToPath(import.meta.url));

const SITE_URL = "https://jitendra-portfolio-ten.vercel.app";

const staticPaths = [
  ROUTES.home,
  ROUTES.about,
  ROUTES.experience,
  ROUTES.skills,
  ROUTES.caseStudies,
  ROUTES.architecture,
  ROUTES.leadership,
  ROUTES.contact,
];

const caseStudyPaths = CASE_STUDIES.map((study) => `/case-studies/${study.id}`);

const allPaths = [...staticPaths, ...caseStudyPaths];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n")}
</urlset>
`;

const outputPath = resolve(__dirname, "../public/sitemap.xml");
writeFileSync(outputPath, xml, "utf-8");

console.log(`Generated sitemap.xml with ${allPaths.length} URLs -> ${outputPath}`);
