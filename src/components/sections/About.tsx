"use client";

import { BarChart3, Code2, Users, Lightbulb } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";

const credentials = [
  { icon: BarChart3, label: "Analisis de datos y BI" },
  { icon: Code2, label: "Python, SQL, Power BI" },
  { icon: Users, label: "Liderazgo de equipos" },
  { icon: Lightbulb, label: "Vision de negocio" },
];

export default function About() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            title="Quienes somos"
            subtitle="Tecnologia con vision de negocio."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimatedSection>
            <div className="space-y-6">
              <p className="text-navy-700 leading-relaxed text-lg">
                NexoForge nace de la conviccion de que la tecnologia bien
                aplicada transforma empresas. Detras del proyecto hay
                experiencia real en analisis de datos, inteligencia de negocios
                y automatizacion de procesos.
              </p>
              <p className="text-navy-600 leading-relaxed">
                Con formacion como Contador Publico y trayectoria como Data
                Analyst, el equipo de NexoForge lidero equipos, construyo
                dashboards ejecutivos, automatizo reportes y optimizo procesos
                en empresas reales. Esa combinacion de vision de negocio y
                capacidad tecnica es lo que llevamos a cada proyecto.
              </p>
              <p className="text-navy-600 leading-relaxed">
                No somos una agencia que vende paquetes genericos. Entendemos
                la operacion de cada empresa porque venimos del mundo de los
                datos y los procesos. Sabemos donde estan los problemas porque
                los hemos resuelto desde adentro.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {credentials.map((cred) => (
                <div
                  key={cred.label}
                  className="bg-navy-50 rounded-xl p-6 text-center"
                >
                  <cred.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                  <p className="text-sm font-medium text-navy-700">
                    {cred.label}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
