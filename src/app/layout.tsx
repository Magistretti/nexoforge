import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NexoForge | Soluciones Tecnologicas para Empresas",
  description:
    "Automatizacion, desarrollo de software, sitios web e inteligencia artificial para empresas que quieren crecer y optimizar sus procesos.",
  keywords: [
    "automatizacion de procesos",
    "desarrollo de software",
    "inteligencia artificial para empresas",
    "sitios web profesionales",
    "optimizacion operativa",
    "Argentina",
    "Mendoza",
  ],
  openGraph: {
    title: "NexoForge | Tecnologia a Medida para tu Empresa",
    description:
      "Automatizamos procesos, desarrollamos software y creamos soluciones con IA para que tu empresa crezca.",
    url: "https://nexoforge.vercel.app",
    siteName: "NexoForge",
    locale: "es_AR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
