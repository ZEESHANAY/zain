import { Reveal } from "@/components/motion/reveal";
import { AnimatedTestimonials } from "@/components/motion/animated-testimonials";
import { testimonials } from "@/content/testimonials";

/**
 * §8.11 Testimonials. Renders nothing until real client quotes exist
 * (§22 item 6) — see AnimatedTestimonials and PLACEHOLDERS.md.
 */
export function TestimonialsSection() {
  if (testimonials.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <Reveal>
        <AnimatedTestimonials testimonials={testimonials} />
      </Reveal>
    </section>
  );
}
