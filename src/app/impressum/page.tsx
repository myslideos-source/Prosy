import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return (
    <>
      <Navigation />
      <main className="bg-bg pt-40 pb-28">
        <Container className="max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-ink">
            Impressum
          </h1>

          <div className="mt-10 space-y-8 text-ink-muted">
            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                Angaben gemäß § 5 TMG
              </h2>
              <p>
                {siteConfig.name}
                <br />
                {siteConfig.address.street}
                <br />
                {siteConfig.address.zip} {siteConfig.address.city}
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                Kontakt
              </h2>
              <p>
                Telefon: {siteConfig.phone}
                <br />
                E-Mail: [wird ergänzt]
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                Vertretungsberechtigt / Inhaber
              </h2>
              <p>[wird ergänzt]</p>
            </section>

            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                Umsatzsteuer-Identifikationsnummer
              </h2>
              <p>[wird ergänzt, sofern vorhanden]</p>
            </section>

            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
              </h2>
              <p>[wird ergänzt]</p>
            </section>

            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                EU-Streitschlichtung
              </h2>
              <p>
                Die Europäische Kommission stellt eine Plattform zur
                Online-Streitbeilegung (OS) bereit. Wir sind nicht
                verpflichtet und nicht bereit, an einem
                Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </section>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
