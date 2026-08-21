import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Datenschutz",
  robots: { index: false, follow: true },
};

export default function DatenschutzPage() {
  return (
    <>
      <Navigation />
      <main className="bg-bg pt-40 pb-28">
        <Container className="max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-ink">
            Datenschutzerklärung
          </h1>

          <div className="mt-10 space-y-8 text-ink-muted">
            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                Verantwortlicher
              </h2>
              <p>
                {siteConfig.name}
                <br />
                {siteConfig.address.street}
                <br />
                {siteConfig.address.zip} {siteConfig.address.city}
                <br />
                Telefon: {siteConfig.phone}
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                Kontaktformular
              </h2>
              <p>
                Wenn Sie uns über das Kontaktformular Anfragen zukommen
                lassen, werden Ihre Angaben aus dem Anfrageformular
                inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
                Bearbeitung der Anfrage und für den Fall von
                Anschlussfragen bei uns gespeichert. Diese Daten geben wir
                nicht ohne Ihre Einwilligung weiter.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                Server-Log-Dateien
              </h2>
              <p>
                Der Provider dieser Website erhebt und speichert automatisch
                Informationen in sogenannten Server-Log-Dateien, die Ihr
                Browser automatisch übermittelt. Eine Zusammenführung
                dieser Daten mit anderen Datenquellen wird nicht
                vorgenommen.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                Externe Karten- und Trackingdienste
              </h2>
              <p>
                Diese Website bindet standardmäßig keine externen
                Kartendienste (z. B. Google Maps) oder Tracking-Tools ein,
                die personenbezogene Daten an Dritte übertragen würden.
                Sollte dies zukünftig ergänzt werden, informieren wir an
                dieser Stelle transparent darüber.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                Ihre Rechte
              </h2>
              <p>
                Sie haben jederzeit das Recht auf Auskunft, Berichtigung,
                Löschung und Einschränkung der Verarbeitung Ihrer
                gespeicherten personenbezogenen Daten. Wenden Sie sich dazu
                bitte an die oben genannten Kontaktdaten.
              </p>
            </section>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
