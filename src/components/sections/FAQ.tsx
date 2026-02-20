import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const { t } = useLang();

  const faqs = [
    {
      q: t("Für wen ist Getasol Design geeignet?", "Who is Getasol Design for?"),
      a: t(
        "Für alle – vom Handwerksbetrieb über die lokale Gastronomie bis zum mittelständischen Unternehmen. Wir passen uns in Stil, Umfang und Budget an.",
        "For everyone — from tradespeople to local restaurants to mid-sized companies. We adapt to your style, scope, and budget."
      ),
    },
    {
      q: t("Was bedeutet 'Managed Hosting'?", "What does 'Managed Hosting' mean?"),
      a: t(
        "Bei Managed Hosting übernehmen wir alle technischen Aufgaben: Server-Konfiguration, Software-Updates, Sicherheits-Patches, SSL-Zertifikate und tägliche Backups.",
        "With Managed Hosting, we handle all technical tasks: server configuration, software updates, security patches, SSL certificates, and daily backups."
      ),
    },
    {
      q: t("Verändert ihr mein Geschäftsmodell?", "Do you change my business model?"),
      a: t(
        "Nein. Wir verändern nicht Ihr Geschäftsmodell – wir upgraden Ihren digitalen Auftritt. Ihr Business bleibt Ihr Business.",
        "No. We don't change your business model — we upgrade your digital presence. Your business stays your business."
      ),
    },
    {
      q: t("Wie läuft ein Projekt ab?", "How does a project work?"),
      a: t(
        "Erst ein kostenloses Erstgespräch, dann Konzept & Design-Entwurf, dann Umsetzung und Launch. Durchschnittliche Projektdauer: 2–4 Wochen.",
        "First a free consultation, then concept & design draft, then implementation and launch. Average project duration: 2–4 weeks."
      ),
    },
    {
      q: t("Kann ich meine bestehende Domain behalten?", "Can I keep my existing domain?"),
      a: t(
        "Ja, selbstverständlich. Wir können Ihre bestehende Domain ohne Probleme auf unser Hosting umziehen. Alternativ registrieren wir auch eine neue Domain für Sie.",
        "Yes, of course. We can migrate your existing domain to our hosting without any issues. Alternatively, we can register a new domain for you."
      ),
    },
    {
      q: t("Was passiert, wenn ich kündigen möchte?", "What happens if I want to cancel?"),
      a: t(
        "Das Hosting ist monatlich kündbar. Es gibt keine Mindestlaufzeit beim Starter-Paket. Wir helfen Ihnen auch beim Umzug zu einem anderen Anbieter.",
        "Hosting is cancelable monthly. There's no minimum term for the Starter plan. We'll also help you migrate to another provider."
      ),
    },
    {
      q: t("Wie unterscheidet sich Getasol von anderen Agenturen?", "How is Getasol different from other agencies?"),
      a: t(
        "Wir bieten Design, Entwicklung und Hosting aus einer Hand – zu einem transparenten Preis. Keine teuren Stundensätze, keine Überraschungen.",
        "We offer design, development, and hosting in one place — at a transparent price. No expensive hourly rates, no surprises."
      ),
    },
    {
      q: t("Gibt es eine kostenlose Erstberatung?", "Is there a free initial consultation?"),
      a: t(
        "Ja! Das Erstgespräch ist immer kostenlos und unverbindlich. Wir schauen uns Ihren aktuellen Auftritt an – ohne versteckte Verpflichtungen.",
        "Yes! The initial consultation is always free and non-binding. We review your current presence — with no hidden obligations."
      ),
    },
  ];

  return (
    <section id="faq" className="scroll-mt-nav py-24 bg-background">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
            {t("Häufige Fragen", "Frequently Asked")}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground">
            {t("Alles Wichtige auf", "Everything important at")}{" "}
            <span className="text-gradient-teal">{t("einen Blick", "a glance")}</span>
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`card-light rounded-xl overflow-hidden transition-all duration-300 ${
                open === i ? "shadow-[0_4px_24px_hsl(4_88%_50%/0.12)]" : "hover:shadow-md"
              }`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span
                  className={`font-semibold pr-4 transition-colors ${open === i ? "text-[hsl(4,88%,50%)]" : "text-foreground group-hover:text-[hsl(4,88%,50%)]"}`}
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 text-[hsl(4,88%,50%)] transition-transform duration-300 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              {open === i && (
                <div className="px-6 pb-5 text-muted-foreground text-sm leading-relaxed border-t border-border pt-4 animate-fade-in-up">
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
