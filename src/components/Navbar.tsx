import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import getasolLogo from "@/assets/getasol-logo.png";

const navLinksDE = [
  { label: "Leistungen", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Warum Website?", href: "#why" },
  { label: "Preise", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontakt", href: "#contact" },
];
const navLinksEN = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Why Website?", href: "#why" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLang();

  const navLinks = lang === "de" ? navLinksDE : navLinksEN;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[hsl(222,35%,9%)] shadow-[0_2px_32px_hsl(222,60%,5%/0.5)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center group"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        >
          <img
            src={getasolLogo}
            alt="Getasol Design"
            className="h-10 w-auto group-hover:scale-105 transition-transform drop-shadow-lg"
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-sm text-white/70 hover:text-white transition-colors font-medium tracking-wide relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[hsl(4,88%,55%)] group-hover:w-full transition-all duration-300 rounded-full" />
            </button>
          ))}
        </div>

        {/* CTA + Lang toggle */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language toggle */}
          <div className="flex items-center bg-white/10 rounded-lg overflow-hidden border border-white/10">
            <button
              onClick={() => setLang("de")}
              className={`px-3 py-1.5 text-xs font-bold transition-all ${lang === "de" ? "btn-accent" : "text-white/50 hover:text-white"}`}
            >
              DE
            </button>
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 text-xs font-bold transition-all ${lang === "en" ? "btn-accent" : "text-white/50 hover:text-white"}`}
            >
              EN
            </button>
          </div>
          <button
            onClick={() => handleNav("#contact")}
            className="btn-accent px-5 py-2.5 rounded-lg text-sm font-semibold"
          >
            {t("Jetzt starten", "Get Started")}
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-[hsl(222,35%,9%)] border-t border-[hsl(222,20%,20%)] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-left text-white/80 hover:text-white font-medium py-1"
            >
              {link.label}
            </button>
          ))}
          {/* Mobile lang toggle */}
          <div className="flex gap-2 pt-1">
            <button
              onClick={() => setLang("de")}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${lang === "de" ? "btn-accent" : "border border-white/20 text-white/50"}`}
            >
              🇩🇪 Deutsch
            </button>
            <button
              onClick={() => setLang("en")}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${lang === "en" ? "btn-accent" : "border border-white/20 text-white/50"}`}
            >
              🇬🇧 English
            </button>
          </div>
          <button
            onClick={() => handleNav("#contact")}
            className="btn-accent px-5 py-3 rounded-lg text-sm font-semibold mt-2"
          >
            {t("Jetzt starten", "Get Started")}
          </button>
        </div>
      )}
    </header>
  );
}
