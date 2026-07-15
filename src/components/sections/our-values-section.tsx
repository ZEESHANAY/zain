import { Handshake, ShieldCheck, Sprout, TrendingUp, Users } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { companyValues } from "@/content/values";

const icons = [Sprout, TrendingUp, ShieldCheck, Users, Handshake];

/** Homepage "Our Values" — five cards on a 3D mouse-tilt hover (§14.3). */
export function OurValuesSection() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
            Our values
          </h2>
          <p className="mt-4 text-ink-soft">What we're about, at every stage of the supply chain.</p>
        </Reveal>

        <StaggerGroup
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.08}
        >
          {companyValues.map((value, i) => {
            const Icon = icons[i];
            return (
              <StaggerItem key={value.id} className={i === 3 ? "sm:col-span-2 lg:col-span-1" : ""}>
                <TiltCard className="h-full bg-paper p-8 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-tint">
                    <Icon className="h-6 w-6 text-gold" strokeWidth={2} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{value.description}</p>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
