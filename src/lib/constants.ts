import {
  Code2,
  Cog,
  Globe,
  Brain,
  TrendingUp,
  Database,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const SERVICES: Service[] = [
  {
    icon: Code2,
    title: "Desarrollo de Software a Medida",
    description:
      "Creamos aplicaciones y sistemas adaptados a tu operacion. Sin soluciones genericas: cada desarrollo responde a tus necesidades reales.",
  },
  {
    icon: Cog,
    title: "Automatizacion de Procesos",
    description:
      "Automatizamos practicamente cualquier tipo de tarea: data entry, flujos de datos, reportes, conciliaciones, envios de mail y mucho mas. Reducimos costos operativos y liberamos tiempo de tu equipo para lo que realmente importa.",
  },
  {
    icon: Globe,
    title: "Sitios Web Profesionales",
    description:
      "Disenamos y desarrollamos sitios web modernos que transmiten confianza, captan clientes y posicionan tu marca.",
  },
  {
    icon: Brain,
    title: "Soluciones con Inteligencia Artificial",
    description:
      "Implementamos IA aplicada a tu negocio: chatbots, analisis predictivo, clasificacion automatica y mas.",
  },
  {
    icon: TrendingUp,
    title: "Optimizacion Operativa",
    description:
      "Analizamos tus procesos internos para reducir costos, eliminar cuellos de botella y mejorar la eficiencia.",
  },
  {
    icon: Database,
    title: "Integracion de Sistemas y Datos",
    description:
      "Conectamos tus herramientas, bases de datos y plataformas para que la informacion fluya sin fricciones.",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Diagnostico",
    description:
      "Escuchamos tu situacion, entendemos tu operacion y detectamos oportunidades de mejora concretas.",
  },
  {
    number: "02",
    title: "Propuesta",
    description:
      "Disenamos una solucion a medida con alcance, tiempos y costos claros. Sin sorpresas.",
  },
  {
    number: "03",
    title: "Ejecucion",
    description:
      "Desarrollamos e implementamos la solucion con entregas parciales para que veas avances reales.",
  },
  {
    number: "04",
    title: "Seguimiento",
    description:
      "No desaparecemos despues de entregar. Acompanamos la puesta en marcha y optimizamos en base a resultados.",
  },
];

export interface UseCase {
  title: string;
  problem: string;
  solution: string;
  result: string;
}

export const USE_CASES: UseCase[] = [
  {
    title: "Datos desorganizados",
    problem:
      "Informacion dispersa en planillas, emails y sistemas que no se hablan.",
    solution:
      "Dashboard centralizado con integracion de fuentes de datos.",
    result: "Visibilidad total del negocio en un solo lugar.",
  },
  {
    title: "Tareas repetitivas",
    problem:
      "Empleados dedicando horas a copiar datos, generar reportes y enviar emails manualmente.",
    solution:
      "Automatizacion de flujos con scripts y herramientas integradas.",
    result: "Horas liberadas para tareas de mayor valor.",
  },
  {
    title: "Sin presencia digital",
    problem:
      "Sin sitio web o con una pagina desactualizada que no genera confianza.",
    solution:
      "Sitio web profesional, rapido y optimizado para captar clientes.",
    result: "Imagen profesional y nuevos canales de captacion.",
  },
  {
    title: "Empresa que no puede escalar",
    problem:
      "Procesos que funcionan para 10 clientes pero colapsan con 50.",
    solution:
      "Sistemas a medida que se adaptan al crecimiento.",
    result: "Operacion preparada para escalar sin sumar costos proporcionales.",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "¿Cuanto cuesta un proyecto con NexoForge?",
    answer:
      "Cada proyecto es diferente. Despues de una primera consulta gratuita, armamos una propuesta con alcance y costos claros. No hay costos ocultos.",
  },
  {
    question: "¿Cuanto tiempo toma desarrollar una solucion?",
    answer:
      "Depende de la complejidad. Un sitio web puede estar listo en 2-3 semanas. Una automatizacion o sistema a medida puede llevar de 4 a 8 semanas. Siempre definimos plazos realistas desde el inicio.",
  },
  {
    question: "¿Que tecnologias usan?",
    answer:
      "Trabajamos con Python, SQL Server, Next.js, Power BI, herramientas de automatizacion y plataformas de IA. Elegimos la tecnologia que mejor se adapta a cada caso.",
  },
  {
    question: "¿Trabajan con empresas de cualquier tamano?",
    answer:
      "Si. Trabajamos con empresas de cualquier tamano: desde PyMEs y negocios en crecimiento hasta grandes organizaciones. Nos adaptamos a las necesidades y escala de cada cliente.",
  },
  {
    question: "¿Que pasa despues de que entregan el proyecto?",
    answer:
      "Ofrecemos acompanamiento post-entrega. No desaparecemos: nos aseguramos de que la solucion funcione y se ajuste a tus necesidades reales.",
  },
  {
    question: "¿Necesito saber de tecnologia para trabajar con ustedes?",
    answer:
      "Para nada. Nosotros nos encargamos de la parte tecnica. Lo que necesitamos de vos es que nos cuentes como funciona tu negocio y que te gustaria mejorar.",
  },
  {
    question: "¿Como es la primera consulta?",
    answer:
      "Es una reunion virtual gratuita de 30 minutos donde conocemos tu empresa, tus desafios y evaluamos como podemos ayudarte. Sin compromiso.",
  },
];

export const BENEFITS = [
  "Decisiones basadas en datos, no en intuicion",
  "Procesos que funcionan solos, sin intervencion manual",
  "Informacion centralizada y accesible en tiempo real",
  "Reduccion de errores humanos y costos operativos",
  "Tecnologia que escala con tu empresa",
];

export const STATS = [
  { value: 40, suffix: "%", label: "Reduccion en tiempo operativo" },
  { value: 3, suffix: "x", label: "Mas rapido en reportes" },
  { value: 0, suffix: "", label: "Tareas manuales repetitivas" },
  { value: 100, suffix: "%", label: "Visibilidad sobre tus datos" },
];
