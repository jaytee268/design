import heroBg from "@/assets/hero-bg.jpg";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const stats = [
  { value: "150+", label: "Projekte abgeschlossen" },
  { value: "98%", label: "Kundenzufriedenheit" },
  { value: "3x", label: "Mehr Anfragen im Schnitt" },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden section-dark">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-decoration opacity-60" />

      {/* Radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(ellipse, hsl(174 72% 42% / 0.15) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 badge-highlight px-4 py-1.5 rounded-full mb-8 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-[hsl(222,35%,9%)] inline-block" />
            Website Redesign & Hosting aus einer Hand
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6 animate-fade-in-up animation-delay-200">
            Wir upgraden Ihr{" "}
            <span className="text-gradient-teal">Online-Auftreten.</span>
            <br />
            <span className="text-white/90">Von klein bis groß.</span>
          </h1>

          {/* Sub */}
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mb-4 leading-relaxed animate-fade-in-up animation-delay-400">
            Getasol Design modernisiert Ihren Webauftritt – mit Strategie, Design und Technik, die 
            wirklich funktioniert. <strong className="text-white/80">Wir verändern nicht Ihr Business-Modell, wir upgraden es.</strong>
          </p>

          {/* Trust bullets */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10 animate-fade-in-up animation-delay-400">
            {["Kein Risiko, faire Preise", "Hosting inklusive", "Schnelle Umsetzung"].map(item => (
              <span key={item} className="flex items-center gap-1.5 text-sm text-white/60">
                <CheckCircle2 size={14} className="text-[hsl(174,72%,42%)]" />
                {item}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 animate-fade-in-up animation-delay-600">
            <button
              onClick={() => scrollTo("#contact")}
              className="btn-accent flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold"
            >
              Kostenlos anfragen
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => scrollTo("#portfolio")}
              className="btn-outline-light flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold"
            >
              Beispiele ansehen
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-3 gap-6 max-w-2xl">
          {stats.map((s) => (
            <div key={s.label} className="card-glass rounded-2xl px-5 py-4">
              <div className="text-3xl font-black text-gradient-teal mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
                {s.value}
              </div>
              <div className="text-xs text-white/50 leading-tight">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32"
        style={{ background: "linear-gradient(to top, hsl(220,20%,97%), transparent)" }}
      />
    </section>
  );
}
