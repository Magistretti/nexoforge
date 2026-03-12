"use client";

import { useState } from "react";
import { Send, CheckCircle, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/xwpevkdo", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contacto" className="py-20 md:py-28 bg-navy-950 relative overflow-hidden">
      <div className="hero-glow" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            title="Hablemos de lo que tu empresa necesita"
            subtitle="Agenda una consulta gratuita y te mostramos como podemos ayudarte."
            light
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Info */}
          <AnimatedSection>
            <div className="space-y-6">
              <p className="text-navy-300 text-lg leading-relaxed">
                Contanos sobre tu empresa y los desafios que enfrentas. Te
                respondemos en menos de 24 horas con ideas concretas de como
                podemos ayudarte.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Send className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Primera consulta</p>
                    <p className="text-navy-400 text-sm">
                      30 minutos, virtual y sin compromiso
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#25D366]/10 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Escribinos por WhatsApp</p>
                    <p className="text-navy-400 text-sm">
                      Respuesta rapida y directa
                    </p>
                  </div>
                </div>
                <a
                  href="https://wa.me/542634357731?text=Hola!%20Me%20interesa%20conocer%20mas%20sobre%20los%20servicios%20de%20NexoForge."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-[#25D366]/30 mt-2"
                >
                  <svg viewBox="0 0 32 32" fill="white" className="w-5 h-5">
                    <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.129 6.744 3.047 9.379L1.054 31.49l6.328-2.03C9.94 31.076 12.862 32 16.004 32 24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.335 22.594c-.39 1.098-1.928 2.01-3.174 2.276-.852.18-1.964.324-5.71-1.228-4.796-1.986-7.882-6.852-8.12-7.17-.228-.318-1.918-2.554-1.918-4.87 0-2.318 1.214-3.456 1.644-3.928.39-.428.924-.608 1.236-.608.15 0 .284.008.406.014.43.018.644.042.928.718.354.846 1.216 2.928 1.322 3.14.108.214.216.508.068.804-.14.302-.264.436-.478.686-.214.25-.418.44-.632.71-.196.234-.418.484-.172.914.246.424 1.094 1.804 2.35 2.922 1.614 1.436 2.974 1.882 3.396 2.09.43.214.678.178.928-.108.256-.29 1.094-1.276 1.386-1.714.286-.43.578-.358.968-.214.396.142 2.496 1.176 2.924 1.39.43.214.714.322.82.5.104.178.104 1.032-.286 2.13z" />
                  </svg>
                  Chateamos por WhatsApp
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Form */}
          <AnimatedSection delay={0.2}>
            {submitted ? (
              <div className="bg-navy-900 rounded-xl p-8 text-center">
                <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  Mensaje enviado
                </h3>
                <p className="text-navy-300">
                  Gracias por contactarnos. Te responderemos dentro de las
                  proximas 24 horas.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-navy-900 rounded-xl p-6 md:p-8 space-y-5"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-navy-300 mb-2"
                  >
                    Nombre *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-navy-800 border border-navy-700 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-navy-300 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-navy-800 border border-navy-700 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-navy-300 mb-2"
                  >
                    Empresa
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-3 bg-navy-800 border border-navy-700 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                    placeholder="Nombre de tu empresa (opcional)"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-navy-300 mb-2"
                  >
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-navy-800 border border-navy-700 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition resize-none"
                    placeholder="Contanos sobre tu empresa y que te gustaria mejorar..."
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Enviando..." : "Enviar mensaje"}
                </Button>
              </form>
            )}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
