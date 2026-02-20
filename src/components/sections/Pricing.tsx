import { Check, X, HelpCircle, Sparkles } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function Pricing() {
  const { t } = useLang();
  const scrollToContact = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });

  const plans = [
    {
      name: t("Starter Hosting", "Starter Hosting"),
      price: "19",
      currency: "€",
      period: t("/ Monat", "/ month"),
      usd: "$25 / month",
      badge: null,
      highlight: false,
      description: t("Perfekt für kleine Unternehmen und Selbstständige", "Perfect for small businesses and freelancers"),
      features: [
        { text: t("Managed Hosting", "Managed Hosting"), included: true },
        { text: t("SSL-Zertifikat inklusive", "SSL certificate included"), included: true },
        { text: t("Tägliche Backups", "Daily backups"), included: true },
        { text: t("Bis zu 5 E-Mail-Adressen", "Up to 5 email addresses"), included: true },
        { text: t("1 Website", "1 Website"), included: true },
        { text: t("Technischer Support (Mo–Fr)", "Technical support (Mon–Fri)"), included: true },
        { text: t("Performance-Optimierung", "Performance optimization"), included: true },
        { text: t("SEO-Monitoring", "SEO monitoring"), included: false },
        { text: t("Priority Support 24/7", "Priority Support 24/7"), included: false },
        { text: t("Mehrere Domains", "Multiple domains"), included: false },
      ],
    },
    {
      name: t("Business Hosting", "Business Hosting"),
      price: "39",
      currency: "€",
      period: t("/ Monat", "/ month"),
      usd: "$45 / month",
      badge: t("Beliebteste Wahl", "Most Popular"),
      highlight: true,
      description: t("Für wachsende Unternehmen mit höherem Anspruch", "For growing businesses with higher demands"),
      features: [
        { text: t("Managed Hosting (High Performance)", "Managed Hosting (High Performance)"), included: true },
        { text: t("SSL-Zertifikat inklusive", "SSL certificate included"), included: true },
        { text: t("Stündliche Backups", "Hourly backups"), included: true },
        { text: t("Bis zu 20 E-Mail-Adressen", "Up to 20 email addresses"), included: true },
        { text: t("Bis zu 3 Websites", "Up to 3 websites"), included: true },
        { text: t("Technischer Support (Mo–So)", "Technical support (Mon–Sun)"), included: true },
        { text: t("Performance-Optimierung", "Performance optimization"), included: true },
        { text: t("SEO-Monitoring", "SEO monitoring"), included: true },
        { text: t("Priority Support 24/7", "Priority Support 24/7"), included: true },
        { text: t("Mehrere Domains", "Multiple domains"), included: true },
      ],
    },
  ];

  const addons = [
    { name: t("Website Redesign (einmalig)", "Website Redesign (one-time)"), from: t("Ab 499 €", "From €499") },
    { name: t("Landing Page (einmalig)", "Landing Page (one-time)"), from: t("Ab 299 €", "From €299") },
    { name: t("SEO-Paket (monatlich)", "SEO Package (monthly)"), from: t("Ab 79 € / Monat", "From €79 / month") },
    { name: t("Domain-Registrierung", "Domain registration"), from: t("Ab 1 € / Jahr", "From €1 / year") },
  ];

  return (
    <section id="pricing" className="scroll-mt-nav py-24 bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] blur-3xl pointer-events-none opacity-30"
        style={{ background: "radial-gradient(ellipse, hsl(4 88% 50% / 0.12) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
            {t("Transparente Preise", "Transparent Pricing")}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            {t("Investition, die sich", "An investment that")}{" "}
            <span className="text-gradient-teal">{t("wirklich lohnt", "truly pays off")}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t(
              "Keine versteckten Kosten. Kein Frust. Nur das, was Ihr Unternehmen wirklich braucht.",
              "No hidden costs. No frustration. Just what your business truly needs."
            )}
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl overflow-hidden relative transition-all duration-300 hover:-translate-y-1 ${
                plan.highlight
                  ? "shadow-[0_0_0_2px_hsl(4,88%,50%),0_24px_60px_hsl(4_88%_50%/0.2)]"
                  : "card-light hover:shadow-[0_16px_50px_hsl(4_88%_50%/0.1)]"
              }`}
            >
              {plan.highlight && (
                <div className="btn-accent text-center py-2.5 text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2">
                  <Sparkles size={12} />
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
                  <span
                    className={`text-5xl font-black ${plan.highlight ? "text-white" : "text-foreground"}`}
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {plan.currency}{plan.price}
                  </span>
                  <span className={`text-base pb-1 ${plan.highlight ? "text-white/60" : "text-muted-foreground"}`}>
                    {plan.period}
                  </span>
                </div>
                <div className={`text-xs mb-8 ${plan.highlight ? "text-white/40" : "text-muted-foreground"}`}>
                  {t("Entspricht", "Equals")} {plan.usd}
                </div>

                {/* CTA */}
                <button
                  onClick={scrollToContact}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all ${
                    plan.highlight
                      ? "btn-accent"
                      : "border-2 border-[hsl(4,88%,50%)] text-[hsl(4,88%,50%)] hover:bg-[hsl(4,88%,50%)] hover:text-white"
                  }`}
                >
                  {t("Jetzt starten", "Get started")}
                </button>

                {/* Features */}
                <ul className="mt-8 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f.text} className="flex items-center gap-3 text-sm">
                      {f.included ? (
                        <Check size={15} className="text-[hsl(4,88%,55%)] flex-shrink-0" />
                      ) : (
                        <X size={15} className={`flex-shrink-0 ${plan.highlight ? "text-white/20" : "text-muted-foreground/30"}`} />
                      )}
                      <span
                        className={f.included
                          ? plan.highlight ? "text-white/80" : "text-foreground"
                          : plan.highlight ? "text-white/25" : "text-muted-foreground/40"
                        }
                      >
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
            <HelpCircle size={18} className="text-[hsl(4,88%,50%)]" />
            {t("Einmalige Leistungen & Add-ons", "One-time Services & Add-ons")}
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {addons.map((a) => (
              <div key={a.name} className="card-light rounded-xl px-6 py-4 flex items-center justify-between hover:shadow-md transition-shadow">
                <span className="text-foreground text-sm font-medium">{a.name}</span>
                <span className="text-[hsl(4,88%,50%)] font-bold text-sm">{a.from}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center">
            {t(
              "* Alle Preise zzgl. MwSt. · Individuelle Angebote auf Anfrage.",
              "* All prices excl. VAT · Custom quotes on request."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
