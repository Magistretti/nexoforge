"use client";

import { FAQ_ITEMS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-navy-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            title="Preguntas frecuentes"
            subtitle="Todo lo que necesitas saber antes de empezar."
          />
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <Accordion items={FAQ_ITEMS} />
        </AnimatedSection>
      </div>
    </section>
  );
}
