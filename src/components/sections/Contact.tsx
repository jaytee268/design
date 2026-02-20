import { useState } from "react";
import { Send, MapPin, Mail, Phone, Heart } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const { t } = useLang();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="scroll-mt-nav py-24 section-dark relative overflow-hidden">
      <div className="absolute inset-0 grid-decoration opacity-20" />
      {/* Warm glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(4 88% 50% / 0.15) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-6 inline-block">
              {t("Kontakt", "Contact")}
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              {t("Bereit für den", "Ready for the")}{" "}
              <span className="text-gradient-teal">{t("nächsten Schritt?", "next step?")}</span>
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-10">
              {t(
                "Schreiben Sie uns – wir melden uns innerhalb von 24 Stunden. Das Erstgespräch ist kostenlos und unverbindlich.",
                "Write to us — we'll get back to you within 24 hours. The initial consultation is free and non-binding."
              )}
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: Mail,
                  label: "E-Mail",
                  value: "hello@getasol.de",
                  href: "mailto:hello@getasol.de",
                },
                {
                  icon: Phone,
                  label: t("Telefon", "Phone"),
                  value: "+49 (0) 123 456 78",
                  href: "tel:+4912345678",
                },
                {
                  icon: MapPin,
                  label: t("Standort", "Location"),
                  value: "Deutschland",
                  href: null,
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl btn-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                    <item.icon size={17} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-white/40 mb-0.5">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-white font-medium hover:text-[hsl(4,88%,65%)] transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-white font-medium">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Trust note */}
            <div className="mt-10 card-glass rounded-xl px-6 py-4 flex items-center gap-3">
              <Heart size={16} className="text-[hsl(4,88%,55%)]" />
              <p className="text-white/60 text-sm">
                {t(
                  "Über 150 Unternehmen vertrauen uns bereits. Wir freuen uns auf Sie!",
                  "Over 150 businesses already trust us. We look forward to hearing from you!"
                )}
              </p>
            </div>
          </div>

          {/* Right – form */}
          <div className="card-glass rounded-2xl p-8">
            {sent ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 btn-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-black text-white mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
                  {t("Nachricht gesendet! 🎉", "Message sent! 🎉")}
                </h3>
                <p className="text-white/60">
                  {t("Wir melden uns innerhalb von 24 Stunden bei Ihnen.", "We'll get back to you within 24 hours.")}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-white font-black text-xl mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
                  {t("Kostenlos & unverbindlich anfragen", "Request a free, non-binding quote")}
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/50 block mb-1.5">{t("Name", "Name")} *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-[hsl(4,88%,50%)] transition-colors"
                      placeholder={t("Max Mustermann", "John Smith")}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/50 block mb-1.5">E-Mail *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-[hsl(4,88%,50%)] transition-colors"
                      placeholder={t("max@firma.de", "john@company.com")}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-white/50 block mb-1.5">{t("Unternehmen", "Company")}</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-[hsl(4,88%,50%)] transition-colors"
                    placeholder={t("Musterfirma GmbH", "Sample Company Ltd.")}
                  />
                </div>

                <div>
                  <label className="text-xs text-white/50 block mb-1.5">{t("Ihre Nachricht", "Your message")} *</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-[hsl(4,88%,50%)] transition-colors resize-none"
                    placeholder={t("Beschreiben Sie kurz, was Sie benötigen...", "Briefly describe what you need...")}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-accent w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 group"
                >
                  <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  {t("Kostenlos anfragen", "Request for free")}
                </button>

                <p className="text-center text-xs text-white/30">
                  {t("Kostenlos & unverbindlich · Antwort innerhalb von 24h", "Free & non-binding · Response within 24h")}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
