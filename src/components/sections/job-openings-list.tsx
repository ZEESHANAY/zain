"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { JobOpening } from "@/content/types";

const ALL = "all";

/** §9.6 Job Openings, filterable by department and location. */
export function JobOpeningsList({
  jobs,
  departments,
  locations,
}: {
  jobs: JobOpening[];
  departments: string[];
  locations: string[];
}) {
  const [department, setDepartment] = useState(ALL);
  const [location, setLocation] = useState(ALL);

  const filtered = useMemo(
    () =>
      jobs.filter(
        (job) =>
          (department === ALL || job.department === department) &&
          (location === ALL || job.location === location)
      ),
    [jobs, department, location]
  );

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Select value={department} onValueChange={setDepartment}>
          <SelectTrigger className="sm:w-56">
            <SelectValue placeholder="Department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All departments</SelectItem>
            {departments.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger className="sm:w-56">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All locations</SelectItem>
            {locations.map((l) => (
              <SelectItem key={l} value={l}>
                {l}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-ink-soft">No openings match those filters.</p>
      ) : (
        <StaggerGroup className="mt-8 divide-y divide-line" stagger={0.06}>
          {filtered.map((job) => (
            <StaggerItem
              key={job.slug}
              className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="font-display font-semibold text-ink">{job.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">
                  {job.department} &middot; {job.location} &middot; {job.type}
                </p>
              </div>
              <Link
                href="/careers/apply"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-fresh-green-deep transition-colors hover:text-fresh-green"
              >
                Apply now
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      )}
    </div>
  );
}
