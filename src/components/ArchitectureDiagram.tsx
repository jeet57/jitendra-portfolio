import type { DiagramKind } from "../features/portfolio/caseStudies.data";

type Props = {
  kind: DiagramKind;
};

const palette = {
  border: "#3f4b62",
  accent: "#2563eb",
  muted: "#94a3b8",
  text: "#cbd5e1",
  surface: "#111827",
};

function Box({ x, y, width, label, detail, accent = false }: { x: number; y: number; width: number; label: string; detail: string; accent?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="58" rx="6" fill={accent ? "#172554" : palette.surface} stroke={accent ? palette.accent : palette.border} />
      <text x={x + 14} y={y + 23} fill={palette.text} fontSize="13" fontWeight="600">{label}</text>
      <text x={x + 14} y={y + 42} fill={palette.muted} fontSize="11">{detail}</text>
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={palette.accent} strokeWidth="2" markerEnd="url(#arrow)" />;
}

export default function ArchitectureDiagram({ kind }: Props) {
  const labels = {
    microfrontend: "Sanitized architecture diagram showing a banking host shell integrating independently deployed payment micro-frontends.",
    "form-engine": "Sanitized architecture diagram showing configuration, rendering, state and API boundaries in a form engine.",
    "multi-region": "Sanitized architecture diagram showing a headless CMS feeding regional Next.js storefronts.",
  };

  return (
    <figure className="mt-8 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 p-3 sm:p-5">
      <svg role="img" aria-label={labels[kind]} viewBox="0 0 760 220" className="h-auto w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill={palette.accent} />
          </marker>
        </defs>

        {kind === "microfrontend" && (
          <>
            <Box x={24} y={81} width={158} label="Banking host shell" detail="navigation · auth · composition" accent />
            <Box x={282} y={25} width={180} label="Wire Payment MFE" detail="independent squad release" />
            <Box x={282} y={137} width={180} label="Account Transfer MFE" detail="independent squad release" />
            <Box x={560} y={81} width={176} label="Banking APIs" detail="payments · accounts" accent />
            <Arrow x1={182} y1={102} x2={282} y2={54} />
            <Arrow x1={182} y1={118} x2={282} y2={166} />
            <Arrow x1={462} y1={54} x2={560} y2={102} />
            <Arrow x1={462} y1={166} x2={560} y2={118} />
            <text x="218" y="101" fill={palette.muted} fontSize="11">Module Federation</text>
          </>
        )}

        {kind === "form-engine" && (
          <>
            <Box x={24} y={81} width={158} label="Form configuration" detail="rules · defaults · visibility" accent />
            <Box x={282} y={81} width={180} label="Rendering engine" detail="reusable React components" />
            <Box x={560} y={25} width={176} label="Redux Toolkit" detail="form · validation · submit" />
            <Box x={560} y={137} width={176} label="REST / GraphQL APIs" detail="data and submission" accent />
            <Arrow x1={182} y1={110} x2={282} y2={110} />
            <Arrow x1={462} y1={96} x2={560} y2={54} />
            <Arrow x1={462} y1={124} x2={560} y2={166} />
            <text x="203" y="101" fill={palette.muted} fontSize="11">interprets</text>
          </>
        )}

        {kind === "multi-region" && (
          <>
            <Box x={24} y={81} width={158} label="Contentful CMS" detail="regional content" accent />
            <Box x={282} y={81} width={180} label="GraphQL delivery" detail="typed content queries" />
            <Box x={560} y={25} width={176} label="Next.js storefront" detail="SSR · ISR · shared UI" />
            <Box x={560} y={137} width={176} label="Regional markets" detail="German market surfaces" accent />
            <Arrow x1={182} y1={110} x2={282} y2={110} />
            <Arrow x1={462} y1={96} x2={560} y2={54} />
            <Arrow x1={462} y1={124} x2={560} y2={166} />
            <text x="205" y="101" fill={palette.muted} fontSize="11">content API</text>
          </>
        )}
      </svg>
      <figcaption className="mt-3 text-xs text-zinc-500">Sanitized architecture overview. Client-specific implementation details are intentionally omitted.</figcaption>
    </figure>
  );
}
