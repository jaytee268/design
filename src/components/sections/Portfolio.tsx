import portfolio1 from "@/assets/portfolio-1.jpg";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    image: portfolio1,
    category: "Handwerk",
    title: "Maler Becker GmbH",
    desc: "Komplettes Redesign & Hosting – Anfragen um 3x gestiegen",
    tag: "Redesign + Hosting",
  },
  {
    image: portfolio1,
    category: "Gastronomie",
    title: "Restaurant Bellavista",
    desc: "Neue Website mit Online-Reservierung – Auslastung +40%",
    tag: "Redesign + SEO",
  },
  {
    image: portfolio1,
    category: "Beratung",
    title: "König Consulting",
    desc: "Professioneller Webauftritt für B2B-Kunden – klares Signal",
    tag: "Redesign",
  },
  {
    image: portfolio1,
    category: "E-Commerce",
    title: "Boutique Moreno",
    desc: "Moderner Online-Shop mit Hosting-Paket und Wartung",
    tag: "Shop + Hosting",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="scroll-mt-nav py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
              Unsere Arbeit
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-foreground">
              Projekte, die{" "}
              <span className="text-gradient-teal">Wirkung zeigen</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-base">
            Platzhalter-Beispiele — reale Projekte folgen nach dem Launch.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <div
              key={i}
              className="group rounded-2xl overflow-hidden card-light hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_16px_60px_hsl(174_72%_42%/0.15)]"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                <span className="absolute top-4 left-4 bg-[hsl(174,72%,42%)] text-white text-xs font-bold px-3 py-1 rounded-full">
                  {p.tag}
                </span>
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
                <button className="inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(174,72%,42%)] hover:gap-2.5 transition-all">
                  Case Study ansehen <ExternalLink size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* More CTA */}
        <div className="mt-10 text-center">
          <p className="text-muted-foreground text-sm">
            Weitere Projekte — <span className="text-[hsl(174,72%,42%)] font-semibold">coming soon</span>
          </p>
        </div>
      </div>
    </section>
  );
}
