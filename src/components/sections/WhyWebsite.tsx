import { TrendingUp, Users, Search, Clock, ShoppingCart, Star } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function WhyWebsite() {
  const { t } = useLang();

  const stats = [
    {
      icon: Search,
      value: "75%",
      label: t("urteilen nach Design", "judge by design"),
      detail: t(
        "75% der Nutzer beurteilen die Glaubwürdigkeit eines Unternehmens anhand seines Webdesigns (Stanford Web Credibility Study).",
        "75% of users judge a company's credibility based on its web design (Stanford Web Credibility Study)."
      ),
    },
    {
      icon: Clock,
      value: "0.05s",
      label: t("erster Eindruck", "first impression"),
      detail: t(
        "Nutzer brauchen nur 50 Millisekunden, um sich ein Urteil über Ihre Website zu bilden.",
        "Users take just 50 milliseconds to form an opinion about your website."
      ),
    },
    {
      icon: TrendingUp,
      value: "+89%",
      label: t("höhere Conversion", "higher conversion"),
      detail: t(
        "Professionell gestaltete Websites erzielen im Schnitt 89% mehr Conversions als veraltete Auftritte.",
        "Professionally designed websites achieve on average 89% more conversions than outdated ones."
      ),
    },
    {
      icon: Users,
      value: "60%",
      label: t("verlassen nach 3 Sek.", "leave after 3 sec."),
      detail: t(
        "60% der Besucher verlassen eine Seite, die länger als 3 Sekunden lädt.",
        "60% of visitors leave a page that takes longer than 3 seconds to load."
      ),
    },
    {
      icon: ShoppingCart,
      value: "2.4x",
      label: t("mehr Anfragen", "more inquiries"),
      detail: t(
        "Unternehmen mit modernem Webdesign bekommen durchschnittlich 2,4x mehr qualifizierte Anfragen.",
        "Companies with modern web design receive on average 2.4x more qualified inquiries."
      ),
    },
    {
      icon: Star,
      value: "94%",
      label: t("Design = Vertrauen", "Design = Trust"),
      detail: t(
        "94% der Gründe, einer Website zu misstrauen, sind designbezogen – nicht inhaltsbezogen.",
        "94% of reasons to distrust a website are design-related — not content-related."
      ),
    },
  ];

  return (
    <section id="why" className="scroll-mt-nav py-24 section-dark relative overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 grid-decoration opacity-40" />

      {/* Glows */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[400px] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(4 88% 50% / 0.10) 0%, transparent 70%)" }}
      />
      <div
        className="absolute top-0 left-0 w-[400px] h-[400px] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(38 95% 52% / 0.08) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 max-w-3xl mx-auto text-center">
          <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
            {t("Research & Fakten", "Research & Facts")}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            {t("Warum eine gute Website", "Why a great website is")}{" "}
            <span className="text-gradient-amber">{t("entscheidend", "crucial")}</span>{" "}
            {t("für Ihr Unternehmen ist", "for your business")}
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            {t(
              "Ihre Website ist der erste Kontaktpunkt – Ihre Visitenkarte, Ihr Verkäufer, Ihr Vertrauensbeweis – rund um die Uhr.",
              "Your website is the first contact point — your business card, your salesperson, your proof of trust — around the clock."
            )}
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="card-glass rounded-2xl p-6 hover:bg-white/[0.08] transition-all duration-300 group hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[hsl(4,88%,50%)]/20 flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-[hsl(4,88%,50%)]/30 transition-colors">
                  <s.icon size={18} className="text-[hsl(4,88%,65%)]" />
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
        <div className="mt-16 card-glass rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-[hsl(4,88%,50%)]">
          <div>
            <h3 className="text-2xl font-black text-white mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
              {t("Ihr Wettbewerb ist bereits online.", "Your competition is already online.")}{" "}
              <span className="text-gradient-teal">{t("Sind Sie es auch?", "Are you?")}</span>
            </h3>
            <p className="text-white/60">
              {t(
                "Jeder Tag mit veralteter Website kostet Sie potenzielle Kunden.",
                "Every day with an outdated website costs you potential customers."
              )}
            </p>
          </div>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-accent flex-shrink-0 px-7 py-3.5 rounded-xl font-bold text-base whitespace-nowrap"
          >
            {t("Jetzt upgraden →", "Upgrade now →")}
          </button>
        </div>
      </div>
    </section>
  );
}
