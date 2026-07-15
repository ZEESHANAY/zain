import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { JobOpeningsList } from "@/components/sections/job-openings-list";
import { jobOpenings, departments, locations } from "@/content/careers";

export const metadata: Metadata = {
  title: "Job Openings",
  description: "Current job openings at Maple Fresh Foods.",
};

export default function JobOpeningsPage() {
  return (
    <>
      <PageHero title="Job openings" compact />
      <section className="mx-auto max-w-4xl px-6 pb-24">
        <JobOpeningsList jobs={jobOpenings} departments={departments} locations={locations} />
      </section>
    </>
  );
}
