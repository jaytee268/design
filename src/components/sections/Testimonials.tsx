import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    image: testimonial1,
    name: "Markus Becker",
    role: "Inhaber, Malerbetrieb Becker",
    text: "Seit dem Redesign kommen wöchentlich neue Anfragen über die Website. Ich habe vorher nie gedacht, dass das so einen Unterschied macht. Getasol hat das schnell, unkompliziert und zu einem fairen Preis umgesetzt.",
    stars: 5,
  },
  {
    image: testimonial2,
    name: "Sandra Moreno",
    role: "Gründerin, Boutique Moreno",
    text: "Professionell, kreativ und immer ansprechbar. Mein Online-Shop sieht jetzt aus wie von einer großen Agentur – dabei ist der Preis absolut fair. Das Hosting-Paket macht alles so einfach.",
    stars: 5,
  },
  {
    image: testimonial1,
    name: "Thomas König",
    role: "Berater, König Consulting",
    text: "Als B2B-Berater ist Glaubwürdigkeit alles. Getasol Design hat meinen Auftritt komplett transformiert. Kunden sprechen mich jetzt explizit auf die Website an – das ist unbezahlbar.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-nav py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="badge-highlight px-3 py-1 rounded-full text-xs mb-4 inline-block">
            Kundenstimmen
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground">
            Was unsere Kunden sagen
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="card-light rounded-2xl p-7 flex flex-col gap-5 hover:-translate-y-1 transition-all duration-300">
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} size={14} className="fill-[hsl(38,95%,52%)] text-[hsl(38,95%,52%)]" />
                ))}
              </div>

              {/* Quote icon */}
              <Quote size={24} className="text-[hsl(174,72%,42%)] opacity-50" />

              {/* Text */}
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">{t.text}</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-sm text-foreground" style={{ fontFamily: "Syne, sans-serif" }}>
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
