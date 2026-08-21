import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();

  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Bitte füllen Sie alle Pflichtfelder aus." },
      { status: 400 }
    );
  }

  // TODO: An E-Mail-Versand / CRM anbinden, sobald ein Zielsystem
  // (z. B. SMTP-Anbieter oder Webhook) für Elektrotechnik Prosy feststeht.
  console.log("Neue Projektanfrage:", Object.fromEntries(formData));

  return NextResponse.json({ ok: true });
}
