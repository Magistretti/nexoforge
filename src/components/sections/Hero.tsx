import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-navy-950 overflow-hidden flex items-center">
      {/* Background effects */}
      <div className="absolute inset-0 hero-grid" />
      <div className="hero-glow" />
      <div className="hero-glow-2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-3xl">
          <div className="animate-fade-up">
            <Badge>Tecnologia que impulsa resultados</Badge>
          </div>

          <h1 className="mt-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1] animate-fade-up [animation-delay:150ms]">
            Transformamos la operacion de tu empresa con{" "}
            <span className="text-accent">tecnologia a medida</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-navy-300 leading-relaxed max-w-2xl animate-fade-up [animation-delay:300ms]">
            Automatizamos procesos, desarrollamos software y creamos soluciones
            con IA para que tu empresa crezca, ahorre tiempo, reduzca costos
            y tome mejores decisiones.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-up [animation-delay:450ms]">
            <Button href="#contacto" size="lg">
              Agenda una consulta gratuita
            </Button>
            <Button href="#servicios" variant="outline" size="lg">
              Conoce nuestros servicios
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
