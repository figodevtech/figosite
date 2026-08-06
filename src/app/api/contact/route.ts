import { Resend } from "resend";

type ContactPayload = {
  nome?: string;
  oficina?: string;
  empresa?: string;
  email?: string;
  whatsapp?: string;
  mensagem?: string;
  disponibilidade?: string;
  equipe?: string;
  origem?: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function requiredString(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    return Response.json(
      { error: "RESEND_API_KEY não configurada no ambiente." },
      { status: 500 },
    );
  }

  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL?.split(",")
    .map((email) => email.trim())
    .filter(Boolean);

  if (!from || !to?.length) {
    return Response.json(
      { error: "RESEND_FROM_EMAIL e RESEND_TO_EMAIL precisam estar configurados." },
      { status: 500 },
    );
  }

  let payload: ContactPayload;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Payload inválido." }, { status: 400 });
  }

  if (!requiredString(payload.nome) || (!requiredString(payload.email) && !requiredString(payload.whatsapp))) {
    return Response.json(
      { error: "Informe seu nome e pelo menos um canal de contato." },
      { status: 400 },
    );
  }

  const fields = {
    nome: payload.nome!.trim(),
    empresa: payload.empresa?.trim() || payload.oficina?.trim() || "Não informado",
    email: payload.email?.trim() || "Não informado",
    whatsapp: payload.whatsapp?.trim() || "Não informado",
    mensagem: payload.mensagem?.trim() || "Não informado",
    disponibilidade: payload.disponibilidade?.trim() || "Não informado",
    equipe: payload.equipe?.trim() || "Não informado",
    origem: payload.origem?.trim() || "Landing Atlas",
  };

  const whatsappDigits = onlyDigits(fields.whatsapp);
  const whatsappUrl =
    whatsappDigits.length >= 10 ? `https://wa.me/55${whatsappDigits.replace(/^55/, "")}` : "";

  const html = `
    <div style="margin:0; padding:0; background:#f5f0ff; font-family: Arial, Helvetica, sans-serif; color:#20123a;">
      <div style="display:none; max-height:0; overflow:hidden;">
        Novo contato da Figo Softwares: ${escapeHtml(fields.empresa)}
      </div>

      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f0ff; padding:32px 12px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:720px; overflow:hidden; border-radius:24px; background:#ffffff; box-shadow:0 24px 70px rgba(48,31,87,0.16);">
              <tr>
                <td style="padding:0;">
                  <div style="padding:34px 34px 32px; background:linear-gradient(135deg,#151022 0%,#3a2176 54%,#7b4dff 100%); color:#ffffff;">
                    <div style="display:inline-block; padding:7px 11px; border:1px solid rgba(255,255,255,0.24); border-radius:999px; background:rgba(255,255,255,0.12); font-size:12px; font-weight:700; letter-spacing:0.02em;">
                      ${escapeHtml(fields.origem)}
                    </div>
                    <h1 style="margin:18px 0 8px; font-size:30px; line-height:1.12; letter-spacing:-0.02em;">
                      Novo contato comercial para a Figo Softwares
                    </h1>
                    <p style="margin:0; max-width:560px; color:rgba(255,255,255,0.78); font-size:15px; line-height:1.6;">
                      Um visitante preencheu o formulário solicitando contato comercial. Os dados abaixo já estão organizados para retorno.
                    </p>
                  </div>
                </td>
              </tr>

              <tr>
                <td style="padding:28px 34px 10px;">
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                    <tr>
                      <td width="50%" style="padding:0 8px 16px 0;">
                        <div style="border:1px solid #eadfff; border-radius:18px; padding:18px; background:#fbf9ff;">
                          <div style="font-size:12px; color:#6f5b94; font-weight:700; text-transform:uppercase;">Nome</div>
                          <div style="margin-top:6px; font-size:18px; font-weight:800; color:#20123a;">${escapeHtml(fields.nome)}</div>
                        </div>
                      </td>
                      <td width="50%" style="padding:0 0 16px 8px;">
                        <div style="border:1px solid #eadfff; border-radius:18px; padding:18px; background:#fbf9ff;">
                          <div style="font-size:12px; color:#6f5b94; font-weight:700; text-transform:uppercase;">Empresa</div>
                          <div style="margin-top:6px; font-size:18px; font-weight:800; color:#20123a;">${escapeHtml(fields.empresa)}</div>
                        </div>
                      </td>
                    </tr>
                  </table>

                  <div style="border:1px solid #eadfff; border-radius:20px; overflow:hidden; background:#ffffff;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                      ${[
                        ["E-mail", fields.email],
                        ["WhatsApp", fields.whatsapp],
                        ["Disponibilidade", fields.disponibilidade],
                        ["Tamanho da equipe", fields.equipe],
                        ["Principal necessidade", fields.mensagem],
                      ]
                        .map(
                          ([label, value]) => `
                            <tr>
                              <td style="width:190px; padding:16px 18px; border-bottom:1px solid #f0e9ff; background:#fbf9ff; color:#6f5b94; font-size:12px; font-weight:800; text-transform:uppercase;">
                                ${escapeHtml(label)}
                              </td>
                              <td style="padding:16px 18px; border-bottom:1px solid #f0e9ff; color:#20123a; font-size:15px; line-height:1.5;">
                                ${escapeHtml(value)}
                              </td>
                            </tr>
                          `,
                        )
                        .join("")}
                    </table>
                  </div>

                  ${
                    whatsappUrl
                      ? `
                        <div style="padding:24px 0 6px;">
                          <a href="${whatsappUrl}" style="display:inline-block; padding:14px 20px; border-radius:14px; background:#5b2cc8; color:#ffffff; font-weight:800; text-decoration:none;">
                            Chamar no WhatsApp
                          </a>
                        </div>
                      `
                      : ""
                  }
                </td>
              </tr>

              <tr>
                <td style="padding:22px 34px 30px;">
                  <div style="border-top:1px solid #f0e9ff; padding-top:18px; color:#7a6a99; font-size:12px; line-height:1.5;">
                    Este e-mail foi enviado automaticamente por um formulário da Figo Softwares.
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </div>
  `;

  const text = [
    `Novo contato — ${fields.origem}`,
    `Nome: ${fields.nome}`,
    `Empresa: ${fields.empresa}`,
    `E-mail: ${fields.email}`,
    `WhatsApp: ${fields.whatsapp}`,
    `Mensagem: ${fields.mensagem}`,
    `Disponibilidade: ${fields.disponibilidade}`,
    `Equipe: ${fields.equipe}`,
  ].join("\n");

  const resend = new Resend(process.env.RESEND_API_KEY);

  const response = await resend.emails.send({
    from,
    to,
    replyTo: fields.email !== "Não informado" ? fields.email : to,
    subject: `Novo contato Figo: ${fields.empresa}`,
    html,
    text,
  });

  if (response.error) {
    return Response.json({ error: response.error.message }, { status: 500 });
  }

  return Response.json({ ok: true, id: response.data?.id });
}
