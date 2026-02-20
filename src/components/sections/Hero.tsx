import heroBg from "@/assets/hero-bg.jpg";
import { ArrowRight, CheckCircle2, Star, Sparkles } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function Hero() {
  const { t } = useLang();

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const stats = [
    { value: "150+", label: t("Projekte", "Projects") },
    { value: "98%", label: t("Zufriedenheit", "Satisfaction") },
    { value: "3x", label: t("Mehr Anfragen", "More Leads") },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden section-dark">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-decoration opacity-40" />

      {/* Radial glow — red tones */}
      <div
        className="absolute top-1/4 left-1/4 w-[600px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(4 88% 50% / 0.18) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(38 95% 52% / 0.10) 0%, transparent 70%)" }}
      />

      {/* Floating decorative circles */}
      <div className="absolute top-32 right-20 w-20 h-20 rounded-full border border-[hsl(4,88%,50%)]/20 float-animation hidden lg:block" />
      <div className="absolute top-52 right-40 w-8 h-8 rounded-full bg-[hsl(4,88%,50%)]/10 float-animation hidden lg:block" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-40 left-16 w-14 h-14 rounded-full border border-[hsl(38,95%,52%)]/20 float-animation hidden lg:block" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 badge-highlight px-4 py-1.5 rounded-full mb-8 animate-fade-in-up">
              <Sparkles size={12} />
              {t("Website Redesign & Hosting aus einer Hand", "Website Redesign & Hosting — All in One")}
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6 animate-fade-in-up animation-delay-200">
              {t("Wir upgraden Ihren", "We upgrade your")}{" "}
              <span className="text-gradient-teal">
                {t("Webauftritt.", "online presence.")}
              </span>
              <br />
              <span className="text-white/80 text-4xl md:text-5xl">
                {t("Von klein bis groß.", "From small to big.")}
              </span>
            </h1>

            {/* Sub */}
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mb-4 leading-relaxed animate-fade-in-up animation-delay-400">
              {t(
                "Getasol Design modernisiert Ihren Webauftritt – mit Strategie, Design und Technik, die wirklich funktioniert.",
                "Getasol Design modernizes your web presence — with strategy, design, and technology that actually works."
              )}{" "}
              <strong className="text-white/90">
                {t(
                  "Wir verändern nicht Ihr Business-Modell – wir upgraden es.",
                  "We don't change your business model — we upgrade it."
                )}
              </strong>
            </p>

            {/* Trust bullets */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10 animate-fade-in-up animation-delay-400">
              {[
                t("Kein Risiko, faire Preise", "No risk, fair pricing"),
                t("Hosting inklusive", "Hosting included"),
                t("Schnelle Umsetzung", "Fast delivery"),
              ].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-sm text-white/65">
                  <CheckCircle2 size={14} className="text-[hsl(4,88%,55%)]" />
                  {item}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in-up animation-delay-600">
              <button
                onClick={() => scrollTo("#contact")}
                className="btn-accent flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold group"
              >
                {t("Kostenlos anfragen", "Get a free quote")}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo("#portfolio")}
                className="btn-outline-light flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold"
              >
                {t("Beispiele ansehen", "See examples")}
              </button>
            </div>

            {/* Social proof strip */}
            <div className="mt-10 flex items-center gap-4 animate-fade-in-up animation-delay-800">
              <div className="flex -space-x-2">
                {["🧑‍💼", "👩‍💻", "👨‍🔧", "👩‍🍳"].map((emoji, i) => (
                  <div key={i} className="w-9 h-9 rounded-full bg-gradient-to-br from-[hsl(4,88%,30%)] to-[hsl(222,35%,20%)] border-2 border-white/10 flex items-center justify-center text-sm">
                    {emoji}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} size={11} className="fill-[hsl(38,95%,52%)] text-[hsl(38,95%,52%)]" />)}
                </div>
                <p className="text-white/50 text-xs">
                  {t("150+ Unternehmen vertrauen uns", "150+ businesses trust us")}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Stats Cards */}
          <div className="hidden lg:flex flex-col gap-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="card-glass rounded-2xl px-7 py-6 flex items-center gap-5 hover:bg-white/[0.08] transition-all duration-300 group animate-fade-in-up"
                style={{ animationDelay: `${0.3 + i * 0.15}s` }}
              >
                <div
                  className="text-5xl font-black text-gradient-teal flex-shrink-0"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {s.value}
                </div>
                <div className="text-white/60 text-sm leading-snug">{s.label}</div>
                <div className="ml-auto w-2 h-2 rounded-full bg-[hsl(4,88%,50%)] pulse-ring opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}

            {/* Slogan card */}
            <div className="card-glass rounded-2xl px-7 py-6 border-l-4 border-[hsl(4,88%,50%)] animate-fade-in-up animation-delay-600">
              <p className="text-white font-bold text-lg leading-tight" style={{ fontFamily: "Syne, sans-serif" }}>
                {t(
                  '"Wir verändern nicht Ihr Business-Modell — wir upgraden es."',
                  '"We don\'t change your business model — we upgrade it."'
                )}
              </p>
              <p className="text-white/40 text-xs mt-2">— Getasol Design</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{ background: "linear-gradient(to top, hsl(220,20%,97%), transparent)" }}
      />
    </section>
  );
}
