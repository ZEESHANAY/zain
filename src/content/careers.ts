import type { JobOpening } from "./types";

/**
 * §9.6 Careers → Job Openings. Sample roles illustrating the filterable
 * list mechanic, not confirmed live openings. Marked in UI as sample.
 */
export const jobOpenings: JobOpening[] = [
  {
    slug: "export-coordinator",
    title: "Export Coordinator",
    department: "Trade & Export",
    location: "Toronto, ON",
    type: "Full-time",
  },
  {
    slug: "quality-assurance-specialist",
    title: "Quality Assurance Specialist",
    department: "Quality & Operations",
    location: "Toronto, ON",
    type: "Full-time",
  },
  {
    slug: "gcc-sales-representative",
    title: "GCC Sales Representative",
    department: "Sales",
    location: "Dubai, UAE",
    type: "Full-time",
  },
];

export const departments = Array.from(new Set(jobOpenings.map((j) => j.department)));
export const locations = Array.from(new Set(jobOpenings.map((j) => j.location)));
