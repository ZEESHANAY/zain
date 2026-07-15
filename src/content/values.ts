export type CompanyValue = {
  id: string;
  title: string;
  description: string;
};

/**
 * Homepage "Our Values" — original Maple Fresh Foods copy, in the site's own
 * voice (Canadian standards, GCC buyers, traceability). Structure only
 * (5 themes) was requested by the client; wording is written fresh rather
 * than reused from reference copy.
 */
export const companyValues: CompanyValue[] = [
  {
    id: "nutrition",
    title: "Commitment to nutrition",
    description:
      "Every category we export is chosen for what it delivers on a plate, not just a spec sheet. From Grade A eggs to fresh dairy, nutritional integrity holds to the same standard from the farm to the Gulf table.",
  },
  {
    id: "excellence",
    title: "Striving for excellence",
    description:
      "Quality and efficiency run on the same discipline in our supply chain. Cold-chain logging, batch traceability, and audited partners mean the standard doesn't slip as volume rises.",
  },
  {
    id: "quality",
    title: "Exceptional quality",
    description:
      "Grade A is a floor, not a marketing line. Every shipment is inspected before it leaves Canada, and every lot traces back to the farm or mill that produced it.",
  },
  {
    id: "society",
    title: "Healthy & enriched society",
    description:
      "We measure success by the households and businesses our supply chain reaches — Canadian farms feeding Gulf kitchens, retailers, and food-service partners who depend on consistent quality.",
  },
  {
    id: "honesty",
    title: "Honesty and humility",
    description:
      "We'd rather under-promise on a delivery date than over-promise and miss it. Long-term partnerships in this region are built on doing exactly what we said we'd do.",
  },
];
