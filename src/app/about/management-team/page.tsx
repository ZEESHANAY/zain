import type { Metadata } from "next";
import { UserRound } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { managementProfiles } from "@/content/management";

export const metadata: Metadata = {
  title: "Management Team",
  description: "The leadership functions behind Maple Fresh Foods.",
};

export default function ManagementTeamPage() {
  return (
    <>
      <PageHero
        title="Management team"
        subtitle="The functions that run a Canadian-owned food-export house — from trade and compliance to cold-chain quality."
        compact
      />

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <StaggerGroup
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3"
            stagger={0.08}
          >
            {managementProfiles.map((profile) => (
              <StaggerItem key={profile.title}>
                <div className="flex h-full flex-col rounded-card border border-line bg-paper p-8 shadow-sm">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-fresh-green to-fresh-green-deep text-paper">
                    <UserRound className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                    {profile.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {profile.bio}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
