"use server";

import { Resend } from "resend";
import { isDemo, siteUrl } from "@/config/env";
import { site } from "@/config/site";
import { form } from "@/content/form";
import { listings } from "@/content/listings";
import { askFields, askSchema, type AskInput, type Result } from "@/lib/forms";

/** `website` is a field people never see. Only bots fill it in. */
export async function sendRequest(input: AskInput & { website?: string }): Promise<Result> {
  if (input?.website) return { ok: true };
  const parsed = askSchema.safeParse(input);
  if (!parsed.success) {
    const { path, message } = parsed.error.issues[0];
    return { ok: false, field: askFields.find((f) => f === path[0]), message };
  }
  const v = parsed.data;
  const about = listings.find((l) => l.slug === v.listing);
  const want = form.wants.find((w) => w.id === v.want)!.label;
  return email(
    about ? `${about.name}, ${about.town}: ${v.name} is interested` : `${want}: ${v.name}`,
    [
      `Name: ${v.name}`,
      `Phone: ${v.phone}`,
      about ? `Asking about: ${siteUrl}/buying/${about.slug}` : `They want to: ${want}`,
      `They wrote: ${v.note || "nothing"}`,
      "",
      "They’ve been told you’ll call them back.",
    ],
  );
}

async function email(subject: string, lines: string[]): Promise<Result> {
  if (isDemo) return { ok: true };
  const callUs = `We couldn’t send that. Please call us on ${site.contact.phone}.`;
  const { RESEND_API_KEY, RESEND_FROM_EMAIL, LEADS_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !LEADS_EMAIL) {
    console.error("Email isn’t set up. See .env.example.");
    return { ok: false, message: callUs };
  }
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: RESEND_FROM_EMAIL,
      to: LEADS_EMAIL,
      subject,
      text: lines.join("\n"),
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  } catch (error) {
    console.error("Email failed:", error instanceof Error ? error.message : "unknown");
    return { ok: false, message: callUs };
  }
}
