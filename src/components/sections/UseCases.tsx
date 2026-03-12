"use client";

import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { USE_CASES } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function UseCases() {
  return (
    <section className="py-20 md:py-28 bg-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            title="Casos reales, soluciones concretas"
            subtitle="Asi es como ayudamos a empresas a resolver problemas del dia a dia."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {USE_CASES.map((useCase, index) => (
            <AnimatedSection key={useCase.title} delay={index * 0.1}>
              <div className="bg-white rounded-xl p-6 md:p-8 border border-navy-100 h-full">
                <h3 className="text-lg font-semibold text-navy-900 mb-4">
                  {useCase.title}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <p className="text-navy-600 text-sm">{useCase.problem}</p>
                  </div>
                  <div className="flex items-center justify-center py-1">
                    <ArrowRight className="w-4 h-4 text-navy-300" />
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-navy-700 text-sm font-medium">
                        {useCase.solution}
                      </p>
                      <p className="text-accent text-sm mt-1 font-medium">
                        {useCase.result}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
