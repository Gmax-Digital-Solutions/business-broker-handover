import { z } from "zod";
import { form } from "@/content/form";
import { listings } from "@/content/listings";
import { isName, isNote, isPhone } from "./checks";

const { problems } = form;

/** Checked again on the server, so nobody can skip the rules on the page. */
export const askSchema = z.object({
  name: z.string().trim().max(60, "That name is too long.").refine(isName, problems.name),
  phone: z.string().trim().max(40, problems.phone).refine(isPhone, problems.phone),
  want: z.enum(form.wants.map((w) => w.id)),
  note: z.string().trim().refine(isNote, problems.note),
  /** The business they asked about, if they were on its page. */
  listing: z.enum(listings.map((l) => l.slug)).optional(),
});
export type AskInput = z.input<typeof askSchema>;

export const askFields = ["name", "phone", "note"] as const;
export type AskField = (typeof askFields)[number];
export type Result = { ok: true } | { ok: false; field?: AskField; message: string };
