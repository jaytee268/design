import portfolio1 from "@/assets/portfolio-1.jpg";
import { ExternalLink } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function Portfolio() {
  const { t } = useLang();

  const projects = [
    {
      image: portfolio1,
      category: t("Handwerk", "Crafts"),
      title: "Maler Becker GmbH",
      desc: t("Komplettes Redesign & Hosting – Anfragen um 3x gestiegen", "Complete redesign & hosting — inquiries tripled"),
      tag: "Redesign + Hosting",
      result: "+3x",
    },
    {
      image: portfolio1,
      category: t("Gastronomie", "Restaurant"),
      title: "Restaurant Bellavista",
      desc: t("Neue Website mit Online-Reservierung – Auslastung +40%", "New website with online booking — occupancy +40%"),
      tag: "Redesign + SEO",
      result: "+40%",
    },
    {
      image: portfolio1,
      category: t("Beratung", "Consulting"),
      title: "König Consulting",
      desc: t("Professioneller Webauftritt für B2B-Kunden – klares Signal", "Professional web presence for B2B clients — clear signal"),
      tag: "Redesign",
      result: "✓",
    },
    {
      image: portfolio1,
      category: "E-Commerce",
      title: "Boutique Moreno",
      desc: t("Moderner Online-Shop mit Hosting-Paket und Wartung", "Modern online shop with hosting package and maintenance"),
      tag: "Shop + Hosting",
      result: "+60%",
    },
  ];

  return (
    <section id="portfolio" className="scroll-mt-nav py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
              {t("Unsere Arbeit", "Our work")}
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-foreground">
              {t("Projekte, die", "Projects that")}{" "}
              <span className="text-gradient-teal">{t("Wirkung zeigen", "make an impact")}</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-base">
            {t(
              "Platzhalter-Beispiele — reale Projekte folgen nach dem Launch.",
              "Placeholder examples — real projects follow after launch."
            )}
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <div
              key={i}
              className="group rounded-2xl overflow-hidden card-light hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_20px_60px_hsl(4_88%_50%/0.15)]"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-56">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute top-4 left-4 bg-[hsl(4,88%,50%)] text-white text-xs font-bold px-3 py-1 rounded-full">
                  {p.tag}
                </span>
                {/* Result badge */}
                <div className="absolute top-4 right-4 bg-[hsl(38,95%,52%)] text-[hsl(222,30%,8%)] text-sm font-black px-3 py-1 rounded-full">
                  {p.result}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-xs text-muted-foreground font-semibold uppercase tracking-widest">
                  {p.category}
                </span>
                <h3 className="text-xl font-bold text-foreground mt-1 mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
                  {p.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{p.desc}</p>
                <button className="inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(4,88%,50%)] hover:gap-2.5 transition-all">
                  {t("Case Study ansehen", "View case study")} <ExternalLink size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* More CTA */}
        <div className="mt-10 text-center">
          <p className="text-muted-foreground text-sm">
            {t("Weitere Projekte — ", "More projects — ")}
            <span className="text-[hsl(4,88%,50%)] font-semibold">coming soon</span>
          </p>
        </div>
      </div>
    </section>
  );
}
