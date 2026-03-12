import { type LucideIcon } from "lucide-react";

interface CardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export default function Card({
  icon: Icon,
  title,
  description,
  className = "",
}: CardProps) {
  return (
    <div
      className={`group bg-white rounded-xl p-6 md:p-8 border border-navy-100 hover:shadow-xl hover:shadow-navy-100/50 transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
        <Icon className="w-6 h-6 text-accent" />
      </div>
      <h3 className="text-xl font-semibold text-navy-900 mb-3">{title}</h3>
      <p className="text-navy-600 leading-relaxed">{description}</p>
    </div>
  );
}
