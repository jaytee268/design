import { Check, X, HelpCircle } from "lucide-react";

const plans = [
  {
    name: "Starter Hosting",
    price: "19",
    currency: "€",
    period: "/ Monat",
    usd: "$25 / month",
    badge: null,
    highlight: false,
    description: "Perfekt für kleine Unternehmen und Selbstständige",
    features: [
      { text: "Managed Hosting", included: true },
      { text: "SSL-Zertifikat inklusive", included: true },
      { text: "Tägliche Backups", included: true },
      { text: "Bis zu 5 E-Mail-Adressen", included: true },
      { text: "1 Website", included: true },
      { text: "Technischer Support (Mo–Fr)", included: true },
      { text: "Performance-Optimierung", included: true },
      { text: "SEO-Monitoring", included: false },
      { text: "Priority Support 24/7", included: false },
      { text: "Mehrere Domains", included: false },
    ],
  },
  {
    name: "Business Hosting",
    price: "39",
    currency: "€",
    period: "/ Monat",
    usd: "$45 / month",
    badge: "Beliebteste Wahl",
    highlight: true,
    description: "Für wachsende Unternehmen mit höherem Anspruch",
    features: [
      { text: "Managed Hosting (High Performance)", included: true },
      { text: "SSL-Zertifikat inklusive", included: true },
      { text: "Stündliche Backups", included: true },
      { text: "Bis zu 20 E-Mail-Adressen", included: true },
      { text: "Bis zu 3 Websites", included: true },
      { text: "Technischer Support (Mo–So)", included: true },
      { text: "Performance-Optimierung", included: true },
      { text: "SEO-Monitoring", included: true },
      { text: "Priority Support 24/7", included: true },
      { text: "Mehrere Domains", included: true },
    ],
  },
];

const addons = [
  { name: "Website Redesign (einmalig)", from: "Ab 499 €" },
  { name: "Landing Page (einmalig)", from: "Ab 299 €" },
  { name: "SEO-Paket (monatlich)", from: "Ab 79 € / Monat" },
  { name: "Domain-Registrierung", from: "Ab 1 € / Jahr" },
];

export default function Pricing() {
  const scrollToContact = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="pricing" className="scroll-mt-nav py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
            Transparente Preise
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            Investition, die sich{" "}
            <span className="text-gradient-teal">wirklich lohnt</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Keine versteckten Kosten. Kein Frust. Nur das, was Ihr Unternehmen wirklich braucht.
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl overflow-hidden relative ${
                plan.highlight
                  ? "shadow-[0_0_0_2px_hsl(174,72%,42%)] shadow-[0_24px_60px_hsl(174_72%_42%/0.2)]"
                  : "card-light"
              }`}
            >
              {plan.highlight && (
                <div className="btn-accent text-center py-2.5 text-xs font-bold tracking-widest uppercase">
                  {plan.badge}
                </div>
              )}

              <div className={`p-8 ${plan.highlight ? "bg-[hsl(222,35%,9%)]" : "bg-card"}`}>
                {/* Plan name */}
                <h3
                  className={`text-xl font-black mb-1 ${plan.highlight ? "text-white" : "text-foreground"}`}
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.highlight ? "text-white/50" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>

                {/* Price */}
                <div className="flex items-end gap-1 mb-1">
                  <span className={`text-5xl font-black ${plan.highlight ? "text-white" : "text-foreground"}`}
                    style={{ fontFamily: "Syne, sans-serif" }}>
                    {plan.currency}{plan.price}
                  </span>
                  <span className={`text-base pb-1 ${plan.highlight ? "text-white/60" : "text-muted-foreground"}`}>
                    {plan.period}
                  </span>
                </div>
                <div className={`text-xs mb-8 ${plan.highlight ? "text-white/40" : "text-muted-foreground"}`}>
                  Entspricht {plan.usd}
                </div>

                {/* CTA */}
                <button
                  onClick={scrollToContact}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all ${
                    plan.highlight
                      ? "btn-accent"
                      : "border-2 border-[hsl(174,72%,42%)] text-[hsl(174,72%,42%)] hover:bg-[hsl(174,72%,42%)] hover:text-white"
                  }`}
                >
                  Jetzt starten
                </button>

                {/* Features */}
                <ul className="mt-8 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f.text} className="flex items-center gap-3 text-sm">
                      {f.included ? (
                        <Check size={15} className="text-[hsl(174,72%,42%)] flex-shrink-0" />
                      ) : (
                        <X size={15} className={`flex-shrink-0 ${plan.highlight ? "text-white/20" : "text-muted-foreground/30"}`} />
                      )}
                      <span className={f.included
                        ? plan.highlight ? "text-white/80" : "text-foreground"
                        : plan.highlight ? "text-white/25" : "text-muted-foreground/40"
                      }>
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl font-black text-foreground mb-5 flex items-center gap-2" style={{ fontFamily: "Syne, sans-serif" }}>
            <HelpCircle size={18} className="text-[hsl(174,72%,42%)]" />
            Einmalige Leistungen & Add-ons
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {addons.map((a) => (
              <div key={a.name} className="card-light rounded-xl px-6 py-4 flex items-center justify-between">
                <span className="text-foreground text-sm font-medium">{a.name}</span>
                <span className="text-[hsl(174,72%,42%)] font-bold text-sm">{a.from}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center">
            * Alle Preise zzgl. MwSt. · Individuelle Angebote auf Anfrage.
          </p>
        </div>
      </div>
    </section>
  );
}
