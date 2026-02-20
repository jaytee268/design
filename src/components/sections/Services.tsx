import { Globe, Server, Paintbrush, BarChart3, ShieldCheck, Rocket } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function Services() {
  const { t } = useLang();

  const services = [
    {
      icon: Paintbrush,
      title: t("Website Redesign", "Website Redesign"),
      desc: t(
        "Ihr alter Auftritt bekommt ein komplettes Facelift – modernes Design, klare Struktur, starke Wirkung.",
        "Your outdated site gets a complete makeover — modern design, clear structure, powerful impact."
      ),
      accent: true,
    },
    {
      icon: Server,
      title: t("Managed Hosting", "Managed Hosting"),
      desc: t(
        "Schnelles, sicheres Hosting – vollständig verwaltet. SSL, Backups, Updates inklusive. Ab 19€/Monat.",
        "Fast, secure hosting — fully managed. SSL, backups, updates included. From €19/month."
      ),
      accent: false,
    },
    {
      icon: Globe,
      title: t("Domain & DNS", "Domain & DNS"),
      desc: t(
        "Wir kümmern uns um Ihre Domain, DNS-Einstellungen und technische Infrastruktur.",
        "We handle your domain, DNS settings, and technical infrastructure."
      ),
      accent: false,
    },
    {
      icon: BarChart3,
      title: t("SEO & Performance", "SEO & Performance"),
      desc: t(
        "Ihre neue Website lädt blitzschnell und wird von Google geliebt. Sichtbarkeit als Standard.",
        "Your new site loads lightning-fast and ranks on Google. Visibility as default."
      ),
      accent: false,
    },
    {
      icon: ShieldCheck,
      title: t("Sicherheit & Wartung", "Security & Maintenance"),
      desc: t(
        "Wir übernehmen alle technischen Updates, Sicherheitschecks und Backups für Sie.",
        "We handle all technical updates, security checks, and backups for you."
      ),
      accent: false,
    },
    {
      icon: Rocket,
      title: t("Launch & Support", "Launch & Support"),
      desc: t(
        "Von der ersten Skizze bis zum Live-Gang begleiten wir Sie – und danach natürlich auch.",
        "From first sketch to go-live we guide you — and beyond of course."
      ),
      accent: false,
    },
  ];

  return (
    <section id="services" className="scroll-mt-nav py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
            {t("Was wir tun", "What we do")}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            {t("Alles aus einer Hand —", "Everything from one source —")}{" "}
            <br className="hidden md:block" />
            <span className="text-gradient-teal">{t("ohne Kompromisse", "no compromises")}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              "Von der Strategie über das Design bis zum laufenden Betrieb – wir liefern komplette Webauftritte, die für Ihr Unternehmen arbeiten.",
              "From strategy to design and ongoing operation — we deliver complete web presences that work for your business."
            )}
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2 group animate-fade-in-up ${
                s.accent
                  ? "btn-accent text-white"
                  : "card-light hover:shadow-[0_12px_40px_hsl(4_88%_50%/0.12)]"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                  s.accent
                    ? "bg-white/20"
                    : "bg-[hsl(4,88%,50%)] text-white"
                }`}
              >
                <s.icon size={22} />
              </div>
              <h3
                className={`text-lg font-bold mb-2 ${s.accent ? "text-white" : "text-foreground"}`}
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {s.title}
              </h3>
              <p className={`text-sm leading-relaxed ${s.accent ? "text-white/80" : "text-muted-foreground"}`}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
