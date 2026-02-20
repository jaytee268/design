import { Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "@/contexts/LanguageContext";
import getasolLogo from "@/assets/getasol-logo.png";

export default function Footer() {
  const { t } = useLang();

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const footerLinks = {
    [t("Leistungen", "Services")]: [
      { label: t("Website Redesign", "Website Redesign"), id: "#services" },
      { label: t("Managed Hosting", "Managed Hosting"), id: "#pricing" },
      { label: "SEO & Performance", id: "#services" },
      { label: "Domain & DNS", id: "#services" },
    ],
    [t("Unternehmen", "Company")]: [
      { label: t("Über uns", "About us"), id: "#" },
      { label: "Portfolio", id: "#portfolio" },
      { label: t("Testimonials", "Testimonials"), id: "#testimonials" },
      { label: t("Blog (bald)", "Blog (soon)"), id: "#" },
    ],
  };

  const legalLinks = [
    { label: "Impressum", to: "/impressum" },
    { label: t("Datenschutz", "Privacy Policy"), to: "/datenschutz" },
    { label: "AGB", to: "/agb" },
  ];

  return (
    <footer className="bg-[hsl(222,35%,6%)] text-white/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <img src={getasolLogo} alt="Getasol Design" className="h-8 w-auto" />
            </div>
            <p className="text-sm leading-relaxed text-white/50">
              {t(
                "Wir upgraden Ihren Webauftritt. Von Design bis Hosting – alles aus einer Hand.",
                "We upgrade your web presence. From design to hosting — everything from one source."
              )}
            </p>
            <div className="mt-5 text-xs text-white/30">
              © {new Date().getFullYear()} Getasol Design. {t("Alle Rechte vorbehalten.", "All rights reserved.")}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "Syne, sans-serif" }}>
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.id)}
                      className="text-sm text-white/50 hover:text-white transition-colors text-left hover:text-[hsl(4,88%,65%)]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "Syne, sans-serif" }}>
              {t("Rechtliches", "Legal")}
            </h4>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/50 hover:text-white hover:text-[hsl(4,88%,65%)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <span>{t("Wir verändern nicht Ihr Business – wir upgraden es.", "We don't change your business — we upgrade it.")}</span>
          <span>{t("Mit ❤️ gemacht in Deutschland", "Made with ❤️ in Germany")}</span>
        </div>
      </div>
    </footer>
  );
}
