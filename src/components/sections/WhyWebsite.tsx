import { TrendingUp, Users, Search, Clock, ShoppingCart, Star } from "lucide-react";

const stats = [
  {
    icon: Search,
    value: "75%",
    label: "urteilen nach dem Design",
    detail:
      "75% der Nutzer beurteilen die Glaubwürdigkeit eines Unternehmens anhand seines Webdesigns (Stanford Web Credibility Study).",
  },
  {
    icon: Clock,
    value: "0.05s",
    label: "erster Eindruck",
    detail:
      "Nutzer brauchen nur 50 Millisekunden, um sich ein Urteil über Ihre Website zu bilden. Erster Eindruck zählt.",
  },
  {
    icon: TrendingUp,
    value: "+89%",
    label: "höhere Conversion",
    detail:
      "Professionell gestaltete Websites erzielen im Schnitt 89% mehr Conversions als veraltete Auftritte.",
  },
  {
    icon: Users,
    value: "60%",
    label: "verlassen nach 3 Sek.",
    detail:
      "60% der Besucher verlassen eine Seite, die länger als 3 Sekunden lädt. Geschwindigkeit ist kein Luxus.",
  },
  {
    icon: ShoppingCart,
    value: "2.4x",
    label: "mehr Anfragen",
    detail:
      "Unternehmen mit modernem Webdesign bekommen durchschnittlich 2,4x mehr qualifizierte Anfragen.",
  },
  {
    icon: Star,
    value: "94%",
    label: "Design = Vertrauen",
    detail:
      "94% der Gründe, einer Website zu misstrauen, sind designbezogen – nicht inhaltsbezogen.",
  },
];

export default function WhyWebsite() {
  return (
    <section id="why" className="scroll-mt-nav py-24 section-dark relative overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 grid-decoration opacity-40" />

      {/* Glow */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[400px] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(38 95% 52% / 0.12) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
            Research & Fakten
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Warum eine gute Website{" "}
            <span className="text-gradient-amber">entscheidend</span> für Ihr Unternehmen ist
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            Ihre Website ist der erste Kontaktpunkt. In einer digitalen Welt ist sie Ihre 
            Visitenkarte, Ihr Verkäufer, Ihr Vertrauensbeweis – rund um die Uhr, sieben Tage die Woche.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stats.map((s) => (
            <div key={s.label} className="card-glass rounded-2xl p-6 hover:bg-white/[0.08] transition-colors group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[hsl(174,72%,42%)/0.2] flex items-center justify-center flex-shrink-0 mt-1">
                  <s.icon size={18} className="text-[hsl(174,72%,55%)]" />
                </div>
                <div>
                  <div
                    className="text-3xl font-black text-gradient-amber mb-0.5"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {s.value}
                  </div>
                  <div className="text-white font-semibold text-sm mb-2">{s.label}</div>
                  <p className="text-white/50 text-xs leading-relaxed">{s.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 card-glass rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-black text-white mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
              Ihr Wettbewerb ist bereits online.{" "}
              <span className="text-gradient-teal">Sind Sie es auch?</span>
            </h3>
            <p className="text-white/60">
              Jeder Tag mit veralteter Website kostet Sie potenzielle Kunden.
            </p>
          </div>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-accent flex-shrink-0 px-7 py-3.5 rounded-xl font-bold text-base whitespace-nowrap"
          >
            Jetzt upgraden →
          </button>
        </div>
      </div>
    </section>
  );
}
