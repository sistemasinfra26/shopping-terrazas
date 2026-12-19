import { NextRequest, NextResponse } from "next/server";
import net from "node:net";
import tls from "node:tls";
import { client } from "@/sanity/lib/client";
import { infoGeneralQuery, traeTuMarcaQuery } from "@/sanity/lib/queries";

export const runtime = "nodejs";

interface ComercialPayload {
  fullName: string;
  brandName: string;
  category: string;
  customCategory?: string;
  sqm: string;
  monthlyRevenue: string;
  phone: string;
  email: string;
  message?: string;
  targetEmail?: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  moda: "Indumentaria & Calzado",
  gastronomia: "Gastronomía & Cafetería",
  belleza: "Belleza & Cuidado Personal",
  tecnologia: "Tecnología & Telefonía",
  hogar: "Hogar, Bazar & Diseño",
  servicios: "Servicios & Entretenimiento",
  otros: "Otros",
};

const SQM_LABELS: Record<string, string> = {
  "15-45": "Isla / Stand (6,00 m²)",
  "50-120": "Local Mediano (50 a 120 m²)",
  "120-300": "Local Grande / Gastronómico (120 a 300 m²)",
  "300+": "Tienda Insignia / Flagship (300+ m²)",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function resolveCommercialEmail(fallback?: string): Promise<string> {
  try {
    const [traeTuMarca, infoGeneral] = await Promise.all([
      client.fetch(traeTuMarcaQuery, {}, { cache: "no-store" }),
      client.fetch(infoGeneralQuery, {}, { cache: "no-store" }),
    ]);

    const candidate =
      traeTuMarca?.emailComercial ||
      infoGeneral?.emailComercial ||
      process.env.COMMERCIAL_CONTACT_EMAIL ||
      fallback ||
      "comercial@shoppingterrazas.com";

    return typeof candidate === "string" && isValidEmail(candidate.trim())
      ? candidate.trim()
      : "comercial@shoppingterrazas.com";
  } catch {
    const candidate =
      process.env.COMMERCIAL_CONTACT_EMAIL ||
      fallback ||
      "comercial@shoppingterrazas.com";
    return isValidEmail(candidate.trim())
      ? candidate.trim()
      : "comercial@shoppingterrazas.com";
  }
}

async function sendViaResend(params: {
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { ok: false, error: "RESEND_API_KEY missing" };

  const from =
    process.env.RESEND_FROM?.trim() ||
    "Shopping Terrazas <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [params.to],
      reply_to: params.replyTo,
      subject: params.subject,
      html: params.html,
      text: params.text,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => res.statusText);
    return { ok: false, error: `Resend error (${res.status}): ${detail}` };
  }

  return { ok: true };
}

async function sendViaSmtp(params: {
  to: string;
  replyTo: string;
  subject: string;
  html: string;
}): Promise<{ ok: boolean; error?: string }> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) {
    return { ok: false, error: "SMTP credentials missing" };
  }

  const port = Number(process.env.SMTP_PORT || "465");
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;
  const from = process.env.SMTP_FROM?.trim() || user;

  return new Promise((resolve) => {
    let settled = false;
    const finish = (result: { ok: boolean; error?: string }) => {
      if (!settled) {
        settled = true;
        resolve(result);
      }
    };

    const socket: net.Socket | tls.TLSSocket = secure
      ? tls.connect({ host, port, servername: host })
      : net.connect({ host, port });

    socket.setTimeout(12000, () => {
      socket.destroy();
      finish({ ok: false, error: "SMTP timeout" });
    });

    socket.on("error", (err) => {
      finish({ ok: false, error: err.message });
    });

    let activeSocket: net.Socket | tls.TLSSocket = socket;
    let buffer = "";
    let step = 0;

    const sendLine = (line: string) => {
      activeSocket.write(`${line}\r\n`);
    };

    const boundary = `terrazas_${Date.now()}`;
    const rawEmail = [
      `From: Shopping Terrazas <${from}>`,
      `To: <${params.to}>`,
      `Reply-To: <${params.replyTo}>`,
      `Subject: =?UTF-8?B?${Buffer.from(params.subject, "utf8").toString("base64")}?=`,
      `MIME-Version: 1.0`,
      `Content-Type: multipart/alternative; boundary="${boundary}"`,
      ``,
      `--${boundary}`,
      `Content-Type: text/html; charset=UTF-8`,
      `Content-Transfer-Encoding: base64`,
      ``,
      Buffer.from(params.html, "utf8").toString("base64"),
      ``,
      `--${boundary}--`,
      `.`,
    ].join("\r\n");

    const attachHandler = (s: net.Socket | tls.TLSSocket) => {
      s.on("data", (chunk) => {
        buffer += chunk.toString("utf8");
        const lines = buffer.split("\r\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line || /^\d{3}-/.test(line)) continue;
          const code = Number(line.slice(0, 3));

          if (code >= 400) {
            s.end();
            finish({ ok: false, error: `SMTP ${line}` });
            return;
          }

          if (step === 0 && code === 220) {
            step = 1;
            sendLine(`EHLO shoppingterrazas.com`);
          } else if (step === 1 && code === 250) {
            if (!secure && port === 587) {
              step = 2;
              sendLine(`STARTTLS`);
            } else {
              step = 3;
              sendLine(`AUTH LOGIN`);
            }
          } else if (step === 2 && code === 220) {
            const upgraded = tls.connect({
              socket: activeSocket as net.Socket,
              servername: host,
            });
            activeSocket = upgraded;
            attachHandler(upgraded);
            step = 25;
            sendLine(`EHLO shoppingterrazas.com`);
          } else if (step === 25 && code === 250) {
            step = 3;
            sendLine(`AUTH LOGIN`);
          } else if (step === 3 && code === 334) {
            step = 4;
            sendLine(Buffer.from(user, "utf8").toString("base64"));
          } else if (step === 4 && code === 334) {
            step = 5;
            sendLine(Buffer.from(pass, "utf8").toString("base64"));
          } else if (step === 5 && code === 235) {
            step = 6;
            sendLine(`MAIL FROM:<${from}>`);
          } else if (step === 6 && code === 250) {
            step = 7;
            sendLine(`RCPT TO:<${params.to}>`);
          } else if (step === 7 && (code === 250 || code === 251)) {
            step = 8;
            sendLine(`DATA`);
          } else if (step === 8 && code === 354) {
            step = 9;
            sendLine(rawEmail);
          } else if (step === 9 && code === 250) {
            step = 10;
            sendLine(`QUIT`);
            s.end();
            finish({ ok: true });
          }
        }
      });
    };

    attachHandler(activeSocket);
  });
}

async function sendViaFormSubmit(params: {
  to: string;
  origin: string;
  subject: string;
  payload: ComercialPayload;
  categoryLabel: string;
  sqmLabel: string;
}): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(params.to)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: params.origin,
          Referer: `${params.origin}/`,
        },
        body: JSON.stringify({
          _subject: params.subject,
          _replyto: params.payload.email,
          _template: "table",
          _captcha: "false",
          "Nombre y Apellido": params.payload.fullName,
          "Marca o Franquicia": params.payload.brandName,
          "Rubro / Categoría": params.categoryLabel,
          "Superficie Requerida": params.sqmLabel,
          "Promedio Facturación Mensual": params.payload.monthlyRevenue,
          "Teléfono / WhatsApp": params.payload.phone,
          "Correo Corporativo": params.payload.email,
          "Detalles de la Propuesta": params.payload.message || "Sin comentarios adicionales",
        }),
      }
    );

    const json = await res.json().catch(() => null);
    if (res.ok && (json?.success === true || json?.success === "true")) {
      return { ok: true };
    }
    return {
      ok: false,
      error: json?.message || `FormSubmit HTTP ${res.status}`,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "FormSubmit request failed",
    };
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<ComercialPayload>;

    const fullName = body.fullName?.trim() || "";
    const brandName = body.brandName?.trim() || "";
    const category = body.category?.trim() || "moda";
    const customCategory = body.customCategory?.trim() || "";
    const sqm = body.sqm?.trim() || "50-120";
    const monthlyRevenue = body.monthlyRevenue?.trim() || "";
    const phone = body.phone?.trim() || "";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";

    if (!fullName || !brandName || !monthlyRevenue || !phone || !email) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Por favor completá todos los campos obligatorios, incluyendo el promedio de facturación mensual.",
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "El correo corporativo ingresado no es válido." },
        { status: 400 }
      );
    }

    const toEmail = await resolveCommercialEmail(body.targetEmail);
    const categoryLabel =
      category === "otros" && customCategory
        ? `Otros (${customCategory})`
        : CATEGORY_LABELS[category] || category;
    const sqmLabel = SQM_LABELS[sqm] || sqm;
    const subject = `Nueva Propuesta Comercial: ${brandName} — Shopping Terrazas`;

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; background: #f5e6d6; color: #252e1b; padding: 24px; border-radius: 16px; border: 1px solid #9e7348;">
        <div style="background: #252e1b; color: #fdebdd; padding: 20px 24px; border-radius: 12px; margin-bottom: 20px;">
          <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #faac47;">Shopping Terrazas • Gerencia Comercial</p>
          <h2 style="margin: 8px 0 0; font-size: 20px; color: #fdebdd;">Nueva Postulación de Marca / Local</h2>
        </div>

        <table style="width: 100%; border-collapse: collapse; background: #ffffff; border-radius: 12px; overflow: hidden;">
          <tr><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf; font-weight: bold; width: 42%;">Marca o Franquicia</td><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf;">${escapeHtml(brandName)}</td></tr>
          <tr><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf; font-weight: bold;">Nombre y Apellido</td><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf; font-weight: bold;">Rubro / Categoría</td><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf;">${escapeHtml(categoryLabel)}</td></tr>
          <tr><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf; font-weight: bold;">Superficie Requerida</td><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf;">${escapeHtml(sqmLabel)}</td></tr>
          <tr><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf; font-weight: bold; color: #773501;">Promedio Facturación Mensual</td><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf; font-weight: bold; color: #773501;">${escapeHtml(monthlyRevenue)}</td></tr>
          <tr><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf; font-weight: bold;">Teléfono / WhatsApp</td><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf; font-weight: bold;">Correo Corporativo</td><td style="padding: 12px 16px; border-bottom: 1px solid #e7ccaf;"><a href="mailto:${escapeHtml(email)}" style="color: #773501;">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 12px 16px; font-weight: bold; vertical-align: top;">Detalles de la Propuesta</td><td style="padding: 12px 16px; white-space: pre-line;">${escapeHtml(message || "Sin detalles adicionales")}</td></tr>
        </table>
      </div>
    `;

    const text = [
      `Nueva Postulación Comercial - Shopping Terrazas`,
      `Marca o Franquicia: ${brandName}`,
      `Nombre y Apellido: ${fullName}`,
      `Rubro / Categoría: ${categoryLabel}`,
      `Superficie Requerida: ${sqmLabel}`,
      `Promedio Facturación Mensual: ${monthlyRevenue}`,
      `Teléfono / WhatsApp: ${phone}`,
      `Correo Corporativo: ${email}`,
      `Detalles: ${message || "Sin detalles adicionales"}`,
    ].join("\n");

    if (process.env.RESEND_API_KEY?.trim()) {
      const resendResult = await sendViaResend({
        to: toEmail,
        replyTo: email,
        subject,
        html,
        text,
      });
      if (resendResult.ok) {
        return NextResponse.json({ ok: true, provider: "resend", toEmail });
      }
      console.error("Resend delivery failed:", resendResult.error);
    }

    if (
      process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
    ) {
      const smtpResult = await sendViaSmtp({
        to: toEmail,
        replyTo: email,
        subject,
        html,
      });
      if (smtpResult.ok) {
        return NextResponse.json({ ok: true, provider: "smtp", toEmail });
      }
      console.error("SMTP delivery failed:", smtpResult.error);
    }

    const origin =
      req.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://www.shoppingterrazas.com";

    const formSubmitResult = await sendViaFormSubmit({
      to: toEmail,
      origin,
      subject,
      payload: {
        fullName,
        brandName,
        category,
        sqm,
        monthlyRevenue,
        phone,
        email,
        message,
      },
      categoryLabel,
      sqmLabel,
    });

    if (formSubmitResult.ok) {
      return NextResponse.json({ ok: true, provider: "formsubmit", toEmail });
    }

    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_DELIVERY_UNAVAILABLE",
        toEmail,
        error:
          formSubmitResult.error ||
          "No hay un servicio de envío de correo configurado en el servidor.",
      },
      { status: 502 }
    );
  } catch (error) {
    console.error("Error procesando propuesta comercial:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Ocurrió un error al procesar tu propuesta comercial.",
      },
      { status: 500 }
    );
  }
}
