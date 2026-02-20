import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import { Star, Quote } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function Testimonials() {
  const { t } = useLang();

  const testimonials = [
    {
      image: testimonial1,
      name: "Markus Becker",
      role: t("Inhaber, Malerbetrieb Becker", "Owner, Becker Painting"),
      text: t(
        "Seit dem Redesign kommen wöchentlich neue Anfragen über die Website. Ich habe vorher nie gedacht, dass das so einen Unterschied macht. Getasol hat das schnell, unkompliziert und zu einem fairen Preis umgesetzt.",
        "Since the redesign, new inquiries come in weekly through the website. I never thought it would make such a difference. Getasol implemented it quickly, smoothly, and at a fair price."
      ),
      stars: 5,
    },
    {
      image: testimonial2,
      name: "Sandra Moreno",
      role: t("Gründerin, Boutique Moreno", "Founder, Boutique Moreno"),
      text: t(
        "Professionell, kreativ und immer ansprechbar. Mein Online-Shop sieht jetzt aus wie von einer großen Agentur – dabei ist der Preis absolut fair.",
        "Professional, creative, and always reachable. My online shop now looks like it was made by a big agency — and the price is absolutely fair."
      ),
      stars: 5,
    },
    {
      image: testimonial1,
      name: "Thomas König",
      role: t("Berater, König Consulting", "Consultant, König Consulting"),
      text: t(
        "Als B2B-Berater ist Glaubwürdigkeit alles. Getasol Design hat meinen Auftritt komplett transformiert. Kunden sprechen mich jetzt explizit auf die Website an.",
        "As a B2B consultant, credibility is everything. Getasol Design completely transformed my presence. Clients now explicitly mention my website."
      ),
      stars: 5,
    },
  ];

  return (
    <section id="testimonials" className="scroll-mt-nav py-24 relative overflow-hidden" style={{ background: "hsl(220,20%,96%)" }}>
      {/* Decorative blob */}
      <div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(4 88% 50% / 0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
            {t("Kundenstimmen", "Testimonials")}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground">
            {t("Was unsere Kunden sagen", "What our clients say")}
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="card-light rounded-2xl p-7 flex flex-col gap-5 hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_16px_50px_hsl(4_88%_50%/0.12)] group animate-fade-in-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: testimonial.stars }).map((_, j) => (
                  <Star key={j} size={14} className="fill-[hsl(38,95%,52%)] text-[hsl(38,95%,52%)]" />
                ))}
              </div>

              {/* Quote icon */}
              <Quote size={24} className="text-[hsl(4,88%,50%)] opacity-40 group-hover:opacity-70 transition-opacity" />

              {/* Text */}
              <p className="text-muted-foreground text-sm leading-relaxed flex-1 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[hsl(4,88%,50%)]/30"
                />
                <div>
                  <div className="font-bold text-sm text-foreground" style={{ fontFamily: "Syne, sans-serif" }}>
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
