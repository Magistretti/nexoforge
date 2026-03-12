"use client";

import { useState } from "react";

export default function WhatsAppFloat() {
  const [hover, setHover] = useState(false);
  const phone = "542634357731";
  const message = "Hola! Me interesa conocer mas sobre los servicios de NexoForge.";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
      aria-label="Contactar por WhatsApp"
    >
      <div
        className={`w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 ${
          hover ? "shadow-[#25D366]/30" : ""
        }`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="white"
          className="w-7 h-7"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.129 6.744 3.047 9.379L1.054 31.49l6.328-2.03C9.94 31.076 12.862 32 16.004 32 24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.335 22.594c-.39 1.098-1.928 2.01-3.174 2.276-.852.18-1.964.324-5.71-1.228-4.796-1.986-7.882-6.852-8.12-7.17-.228-.318-1.918-2.554-1.918-4.87 0-2.318 1.214-3.456 1.644-3.928.39-.428.924-.608 1.236-.608.15 0 .284.008.406.014.43.018.644.042.928.718.354.846 1.216 2.928 1.322 3.14.108.214.216.508.068.804-.14.302-.264.436-.478.686-.214.25-.418.44-.632.71-.196.234-.418.484-.172.914.246.424 1.094 1.804 2.35 2.922 1.614 1.436 2.974 1.882 3.396 2.09.43.214.678.178.928-.108.256-.29 1.094-1.276 1.386-1.714.286-.43.578-.358.968-.214.396.142 2.496 1.176 2.924 1.39.43.214.714.322.82.5.104.178.104 1.032-.286 2.13z" />
        </svg>
      </div>
      <span
        className={`bg-white text-gray-800 text-sm font-medium px-3 py-2 rounded-lg shadow-md transition-all duration-300 ${
          hover ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 pointer-events-none"
        }`}
      >
        Escribinos por WhatsApp
      </span>
    </a>
  );
}
