import { NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <a href="#" className="text-2xl font-bold text-white tracking-tight">
              Nexo<span className="text-accent">Forge</span>
            </a>
            <p className="text-navy-400 text-sm mt-2">
              Tecnologia a medida para empresas que quieren crecer.
            </p>
          </div>
          <div className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-navy-400 hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-navy-800 text-center">
          <p className="text-sm text-navy-500">
            &copy; 2026 NexoForge. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
