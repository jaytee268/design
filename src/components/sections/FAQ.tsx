import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Für wen ist Getasol Design geeignet?",
    a: "Für alle – vom Handwerksbetrieb über die lokale Gastronomie bis zum mittelständischen Unternehmen. Wir arbeiten sowohl mit kleinen als auch mit größeren Kunden und passen uns in Stil, Umfang und Budget an.",
  },
  {
    q: "Was bedeutet 'Managed Hosting'?",
    a: "Bei Managed Hosting übernehmen wir alle technischen Aufgaben: Server-Konfiguration, Software-Updates, Sicherheits-Patches, SSL-Zertifikate und tägliche Backups. Sie müssen sich um nichts kümmern – wir tun das für Sie.",
  },
  {
    q: "Verändert ihr mein Geschäftsmodell?",
    a: "Nein. Wir verändern nicht Ihr Geschäftsmodell – wir upgraden Ihren digitalen Auftritt. Ihr Business bleibt Ihr Business. Wir sorgen nur dafür, dass mehr Menschen davon erfahren und überzeugt werden.",
  },
  {
    q: "Wie läuft ein Projekt ab?",
    a: "Erst ein kostenloses Erstgespräch, dann Konzept & Design-Entwurf, dann Umsetzung und Launch. Wir arbeiten transparent mit klaren Milestones. Durchschnittliche Projektdauer: 2–4 Wochen.",
  },
  {
    q: "Kann ich meine bestehende Domain behalten?",
    a: "Ja, selbstverständlich. Wir können Ihre bestehende Domain ohne Probleme auf unser Hosting umziehen. Alternativ registrieren wir auch eine neue Domain für Sie.",
  },
  {
    q: "Was passiert, wenn ich kündigen möchte?",
    a: "Das Hosting ist monatlich kündbar. Es gibt keine Mindestlaufzeit beim Starter-Paket. Sie können jederzeit kündigen – wir helfen Ihnen auch beim Umzug zu einem anderen Anbieter.",
  },
  {
    q: "Wie unterscheidet sich Getasol von anderen Agenturen?",
    a: "Wir bieten Design, Entwicklung und Hosting aus einer Hand – zu einem transparenten Preis, der sich für kleine und mittlere Unternehmen wirklich lohnt. Keine teuren Stundensätze, keine Überraschungen.",
  },
  {
    q: "Gibt es eine kostenlose Erstberatung?",
    a: "Ja! Das Erstgespräch ist immer kostenlos und unverbindlich. Wir schauen uns Ihren aktuellen Auftritt an und erläutern, was wir verbessern können – ohne versteckte Verpflichtungen.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-nav py-24 bg-secondary">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
            Häufige Fragen
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground">
            Alles Wichtige auf{" "}
            <span className="text-gradient-teal">einen Blick</span>
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`card-light rounded-xl overflow-hidden transition-all duration-200 ${
                open === i ? "shadow-[0_4px_24px_hsl(174_72%_42%/0.12)]" : ""
              }`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-foreground pr-4" style={{ fontFamily: "Syne, sans-serif" }}>
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 text-[hsl(174,72%,42%)] transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              {open === i && (
                <div className="px-6 pb-5 text-muted-foreground text-sm leading-relaxed border-t border-border pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
