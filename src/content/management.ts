import type { ManagementProfile } from "./types";

/**
 * §9.1 Management Team.
 *
 * Real leadership names/photos don't exist yet (§22). Rather than invent
 * people or show "name pending" labels (Problem A), the team is presented by
 * ROLE — every food-export house has these functions, so describing the remit
 * is honest and confident. Names/photos/bios get swapped in when the client
 * provides them; see PLACEHOLDERS.md. `name` is intentionally empty and the
 * page renders a branded monogram tile, not a stock face.
 */
export const managementProfiles: ManagementProfile[] = [
  {
    name: "",
    title: "Founder & Chief Executive Officer",
    bio: "Sets the company's Canadian-registered direction and owns the relationships that anchor Maple Fresh in the GCC market.",
    image: { src: "", alt: "", isPlaceholder: true },
    isPlaceholder: true,
  },
  {
    name: "",
    title: "Head of Export & Trade",
    bio: "Runs the Dubai/UAE trade lane end to end — documentation, compliance, and the logistics that get product to buyers on time.",
    image: { src: "", alt: "", isPlaceholder: true },
    isPlaceholder: true,
  },
  {
    name: "",
    title: "Head of Quality & Operations",
    bio: "Owns cold-chain integrity and grading standards from source farm through packing, so every shipment meets the same bar.",
    image: { src: "", alt: "", isPlaceholder: true },
    isPlaceholder: true,
  },
];
