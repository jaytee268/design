import { Zap } from "lucide-react";
import { Link } from "react-router-dom";

const footerLinks = {
  Leistungen: ["Website Redesign", "Managed Hosting", "SEO & Performance", "Domain & DNS"],
  Unternehmen: ["Über uns", "Portfolio", "Testimonials", "Blog (bald)"],
  Rechtliches: [
    { label: "Impressum", to: "/impressum" },
    { label: "Datenschutz", to: "/datenschutz" },
    { label: "AGB", to: "/agb" },
  ],
};

export default function Footer() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[hsl(222,35%,6%)] text-white/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg btn-accent flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-black text-lg text-white" style={{ fontFamily: "Syne, sans-serif" }}>
                Getasol Design
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/50">
              Wir upgraden Ihren Webauftritt. Von Design bis Hosting – alles aus einer Hand.
            </p>
            <div className="mt-5 text-xs text-white/30">
              © {new Date().getFullYear()} Getasol Design. Alle Rechte vorbehalten.
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "Syne, sans-serif" }}>
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => {
                  if (typeof link === "string") {
                    return (
                      <li key={link}>
                        <button
                          onClick={() => {
                            const map: Record<string, string> = {
                              "Website Redesign": "#services",
                              "Managed Hosting": "#pricing",
                              "SEO & Performance": "#services",
                              "Domain & DNS": "#services",
                              Portfolio: "#portfolio",
                              Testimonials: "#testimonials",
                            };
                            if (map[link]) scrollTo(map[link]);
                          }}
                          className="text-sm text-white/50 hover:text-white transition-colors text-left"
                        >
                          {link}
                        </button>
                      </li>
                    );
                  }
                  return (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-white/50 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <span>We don't change your business model — we upgrade it.</span>
          <span>Made with ❤️ in Germany</span>
        </div>
      </div>
    </footer>
  );
}
