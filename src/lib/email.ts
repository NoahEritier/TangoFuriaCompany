import { Resend } from "resend";

/**
 * Único punto de envío de email del sitio. Sin RESEND_API_KEY configurada
 * (no hay una real todavía — pendiente de que el cliente cree la cuenta),
 * devuelve un error explícito en vez de simular un envío exitoso. El
 * formulario de origen debe mostrar ese error al usuario, no un "listo" falso.
 *
 * FROM: por defecto usa el remitente de prueba de Resend
 * (onboarding@resend.dev), que funciona sin verificar ningún dominio —
 * así arranca hoy mismo. Apenas el dominio tangofuriacompany.com esté
 * verificado en Resend, definir RESEND_FROM_EMAIL (ej.
 * "Tango Furia Company <web@tangofuriacompany.com>") y queda definitivo,
 * sin tocar código.
 */
const FROM = process.env.RESEND_FROM_EMAIL ?? "Tango Furia Company <onboarding@resend.dev>";
const BOOKING_TO = process.env.BOOKING_NOTIFY_EMAIL ?? "booking@tangofuriacompany.com";

export type SendResult = { ok: true } | { ok: false; error: string };

function getClient(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export async function sendBookingRequest(data: {
  organization: string;
  contactName: string;
  email: string;
  location?: string;
  dates?: string;
  show: string;
  details?: string;
}): Promise<SendResult> {
  const client = getClient();
  if (!client) {
    return { ok: false, error: "no_api_key" };
  }
  try {
    const { error } = await client.emails.send({
      from: FROM,
      to: BOOKING_TO,
      replyTo: data.email,
      subject: `Booking: ${data.organization} — ${data.show}`,
      text: [
        `Organización: ${data.organization}`,
        `Contacto: ${data.contactName} <${data.email}>`,
        `País y ciudad: ${data.location || "(no especificado)"}`,
        `Fechas estimadas: ${data.dates || "(no especificado)"}`,
        `Producción de interés: ${data.show}`,
        "",
        "Sala, aforo y contexto:",
        data.details || "(no especificado)",
      ].join("\n"),
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch {
    return { ok: false, error: "send_failed" };
  }
}
