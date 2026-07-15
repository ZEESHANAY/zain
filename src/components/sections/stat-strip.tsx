import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { StatCounter } from "@/components/motion/stat-counter";
import { homepageStats } from "@/content/stats";
import type { StatFigure } from "@/content/types";

/** Reusable stat strip — reuses §8.5 figures per §9.1 "supporting stat strip". */
export function StatStrip({ stats = homepageStats }: { stats?: StatFigure[] }) {
  return (
    <section className="border-y border-line bg-cream">
      <div className="mx-auto max-w-5xl px-6 py-14">
        <StaggerGroup className="grid grid-cols-2 gap-8 md:grid-cols-4" stagger={0.08}>
          {stats.map((stat) => (
            <StaggerItem key={stat.id}>
              <StatCounter stat={stat} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
