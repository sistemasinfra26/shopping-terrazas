"use client";

import { useEffect, useState } from "react";

const announcements = [
  "Estamos preparando todo para recibirte.",
  "Muy pronto compartiremos novedades.",
  "Gracias por acompañarnos.",
];

export function ComingSoon() {
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setAnnouncementIndex((current) => (current + 1) % announcements.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section
      aria-labelledby="coming-soon-title"
      className="section-earth relative flex flex-1 flex-col items-center justify-center border-y border-brand-camel/25 px-6 py-16 text-center"
    >
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-caramel/35 bg-brand-surface px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-caramel shadow-sm">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-caramel opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-caramel" />
        </span>
        Estamos trabajando
      </div>
      <h2
        id="coming-soon-title"
        className="text-4xl font-extrabold tracking-tight text-brand-ink sm:text-6xl"
      >
        Próximamente
      </h2>
      <p
        aria-live="polite"
        aria-atomic="true"
        className="mt-4 min-h-7 text-base font-medium text-brand-ink-muted sm:text-lg"
      >
        {announcements[announcementIndex]}
      </p>
    </section>
  );
}
