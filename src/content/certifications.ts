import type { Certification } from "./types";

/**
 * §8.10 / §9.1 Quality Standards — CORRECTED §8.10.
 *
 * Real certification documents don't exist yet (§22 item 4). Per the corrected
 * §8.10, no certification UI should render at all until real documents exist —
 * "no section is better than a section that visibly announces it's not ready."
 * This array is intentionally EMPTY; every consumer guards on `.length` and
 * omits its certifications block entirely. When the client provides issued
 * certificates, add them here (name, issuer, real badge image) and the
 * homepage §8.10 section, About → Quality Standards row, and footer badges all
 * light up automatically. See PLACEHOLDERS.md.
 */
export const certifications: Certification[] = [];
