import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Impressum() {
  return (
    <div className="min-h-screen bg-background py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-10 transition-colors"
        >
          <ArrowLeft size={16} />
          Zurück zur Startseite
        </Link>

        <h1 className="text-4xl font-black text-foreground mb-10" style={{ fontFamily: "Syne, sans-serif" }}>
          Impressum
        </h1>

        <div className="prose max-w-none text-foreground space-y-8">
          <section className="card-light rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
              Angaben gemäß § 5 TMG
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              <strong className="text-foreground">Getasol Design</strong><br />
              [Vollständiger Name des Inhabers]<br />
              [Straße und Hausnummer]<br />
              [PLZ und Ort]<br />
              Deutschland
            </p>
          </section>

          <section className="card-light rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
              Kontakt
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Telefon: +49 (0) 123 456 78<br />
              E-Mail: hello@getasol.de
            </p>
          </section>

          <section className="card-light rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
              Umsatzsteuer-ID
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:<br />
              DE [Steuer-ID Platzhalter]
            </p>
          </section>

          <section className="card-light rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
              Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              [Name des Verantwortlichen]<br />
              [Anschrift wie oben]
            </p>
          </section>

          <section className="card-light rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
              Streitschlichtung
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
              <a href="https://ec.europa.eu/consumers/odr/" className="text-[hsl(174,72%,42%)] hover:underline" target="_blank" rel="noopener">
                https://ec.europa.eu/consumers/odr/
              </a>
              <br /><br />
              Unsere E-Mail-Adresse finden Sie oben im Impressum. Wir sind nicht bereit oder 
              verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle 
              teilzunehmen.
            </p>
          </section>

          <section className="card-light rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
              Haftung für Inhalte
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen 
              Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind 
              wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte 
              fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine 
              rechtswidrige Tätigkeit hinweisen.
            </p>
          </section>

          <section className="card-light rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
              Urheberrecht
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten 
              unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, 
              Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes 
              bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
