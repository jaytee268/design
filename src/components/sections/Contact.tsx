import { useState } from "react";
import { Send, MapPin, Mail, Phone } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder – no backend yet
    setSent(true);
  };

  return (
    <section id="contact" className="scroll-mt-nav py-24 section-dark relative overflow-hidden">
      <div className="absolute inset-0 grid-decoration opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-6 inline-block">
              Kontakt
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Bereit für den{" "}
              <span className="text-gradient-teal">nächsten Schritt?</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-10">
              Schreiben Sie uns – wir melden uns innerhalb von 24 Stunden. 
              Das Erstgespräch ist kostenlos und unverbindlich.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg btn-accent flex items-center justify-center">
                  <Mail size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-xs text-white/40 mb-0.5">E-Mail</div>
                  <a href="mailto:hello@getasol.de" className="text-white font-medium hover:text-[hsl(174,72%,55%)] transition-colors">
                    hello@getasol.de
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg btn-accent flex items-center justify-center">
                  <Phone size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-xs text-white/40 mb-0.5">Telefon</div>
                  <a href="tel:+4912345678" className="text-white font-medium hover:text-[hsl(174,72%,55%)] transition-colors">
                    +49 (0) 123 456 78
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg btn-accent flex items-center justify-center">
                  <MapPin size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-xs text-white/40 mb-0.5">Standort</div>
                  <span className="text-white font-medium">Deutschland</span>
                </div>
              </div>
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
                  Nachricht gesendet!
                </h3>
                <p className="text-white/60">Wir melden uns innerhalb von 24 Stunden bei Ihnen.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/50 block mb-1.5">Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-[hsl(174,72%,42%)] transition-colors"
                      placeholder="Max Mustermann"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/50 block mb-1.5">E-Mail *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-[hsl(174,72%,42%)] transition-colors"
                      placeholder="max@firma.de"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-white/50 block mb-1.5">Unternehmen</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-[hsl(174,72%,42%)] transition-colors"
                    placeholder="Musterfirma GmbH"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/50 block mb-1.5">Ihre Nachricht *</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-[hsl(174,72%,42%)] transition-colors resize-none"
                    placeholder="Beschreiben Sie kurz, was Sie benötigen..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-accent w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  Kostenlos anfragen
                </button>

                <p className="text-center text-xs text-white/30">
                  Kostenlos & unverbindlich · Antwort innerhalb von 24h
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
