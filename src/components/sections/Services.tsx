import { Globe, Server, Paintbrush, BarChart3, ShieldCheck, Rocket } from "lucide-react";

const services = [
  {
    icon: Paintbrush,
    title: "Website Redesign",
    desc: "Ihr alter Auftritt bekommt ein komplettes Facelift – modernes Design, klare Struktur, starke Wirkung.",
    accent: true,
  },
  {
    icon: Server,
    title: "Managed Hosting",
    desc: "Schnelles, sicheres Hosting – vollständig verwaltet. SSL, Backups, Updates inklusive. Ab 19€/Monat.",
    accent: false,
  },
  {
    icon: Globe,
    title: "Domain & DNS",
    desc: "Wir kümmern uns um Ihre Domain, DNS-Einstellungen und technische Infrastruktur.",
    accent: false,
  },
  {
    icon: BarChart3,
    title: "SEO & Performance",
    desc: "Ihre neue Website lädt blitzschnell und wird von Google geliebt. Sichtbarkeit als Standard.",
    accent: false,
  },
  {
    icon: ShieldCheck,
    title: "Sicherheit & Wartung",
    desc: "Wir übernehmen alle technischen Updates, Sicherheitschecks und Backups für Sie.",
    accent: false,
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    desc: "Von der ersten Skizze bis zum Live-Gang begleiten wir Sie – und danach natürlich auch.",
    accent: false,
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-nav py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
            Was wir tun
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            Alles aus einer Hand —<br />
            <span className="text-gradient-teal">ohne Kompromisse</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Von der Strategie über das Design bis zum laufenden Betrieb – wir liefern 
            komplette Webauftritte, die für Ihr Unternehmen arbeiten.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className={`rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 group ${
                s.accent
                  ? "btn-accent text-white"
                  : "card-light hover:shadow-[0_8px_40px_hsl(174_72%_42%/0.1)]"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110 ${
                  s.accent
                    ? "bg-white/15"
                    : "bg-[hsl(174,72%,42%)] text-white"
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
