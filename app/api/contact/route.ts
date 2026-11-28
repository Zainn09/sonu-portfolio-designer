import { PROJECT_TYPES } from "@/lib/site";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json(
      { ok: false, error: "Please send a valid project note." },
      { status: 400 },
    );
  }

  // Honeypot: reject automated submissions without sending or storing them.
  if (clean(body.website, 300)) {
    return Response.json(
      { ok: false, error: "This submission could not be accepted." },
      { status: 400 },
    );
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 254);
  const projectType = clean(body.projectType, 120);
  const budget = clean(body.budget, 120);
  const message = clean(body.message, 5000);

  if (!name || !email || !projectType || !message) {
    return Response.json(
      {
        ok: false,
        error: "Please complete your name, email, project type, and message.",
      },
      { status: 400 },
    );
  }
  if (!emailPattern.test(email)) {
    return Response.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  if (!(PROJECT_TYPES as readonly string[]).includes(projectType)) {
    return Response.json(
      { ok: false, error: "Please choose one of the listed project types." },
      { status: 400 },
    );
  }
  if (message.length < 10) {
    return Response.json(
      { ok: false, error: "Please add a little more detail to your message." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return Response.json(
      {
        ok: false,
        error:
          "The contact inbox is not connected yet, so this message was not sent. Please use a direct email once one is added to the portfolio.",
      },
      { status: 503 },
    );
  }

  const text = [
    `New project note for Abdullah / SONU`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    `Project type: ${projectType}`,
    `Budget: ${budget || "Not provided"}`,
    ``,
    `Message:`,
    message,
  ].join("\n");

  try {
    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio inquiry — ${name}`,
        text,
      }),
      cache: "no-store",
    });

    if (!providerResponse.ok) {
      return Response.json(
        {
          ok: false,
          error:
            "The email service could not confirm delivery. Your message was not marked as sent; please try again later.",
        },
        { status: 502 },
      );
    }

    return Response.json({
      ok: true,
      message: "Your note has been sent. Thanks for reaching out.",
    });
  } catch {
    return Response.json(
      {
        ok: false,
        error:
          "A connection issue stopped the submission. Your message was not marked as sent; please try again later.",
      },
      { status: 502 },
    );
  }
}
