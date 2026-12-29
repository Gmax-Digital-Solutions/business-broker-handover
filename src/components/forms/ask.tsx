"use client";

import { useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { sendRequest } from "@/app/actions";
import { form as words, type WantId } from "@/content/form";
import { isName, isNote, isPhone } from "@/lib/checks";
import { askFields, type AskField } from "@/lib/forms";
import { Fill } from "@/components/demo/company";
import { Done } from "./done";
import { Trap, trapped } from "./trap";

const clean = { name: "", phone: "", note: "", form: "" };

/**
 * The form. On a business's own page, `listing` is that business and it doesn't ask what they want.
 */
export function Ask({
  isDemo,
  button,
  listing,
  start = "sell",
  className = "",
}: {
  isDemo: boolean;
  button: string;
  listing?: string;
  /** What "I want to" says before they touch it. */
  start?: WantId;
  className?: string;
}) {
  const [want, setWant] = useState<WantId>(listing ? "buy" : start);
  const [form, setForm] = useState({ name: "", phone: "", note: "" });
  const [problems, setProblems] = useState(clean);
  const [done, setDone] = useState(false);
  const [sending, send] = useTransition();
  const note = words.note[listing ? "listing" : want];

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const says = words.problems;
    const found = {
      name: isName(form.name) ? "" : says.name,
      phone: isPhone(form.phone) ? "" : says.phone,
      note: isNote(form.note) ? "" : says.note,
      form: "",
    };
    setProblems(found);
    const first = askFields.find((f) => found[f]);
    if (first) {
      const field = e.currentTarget.elements.namedItem(first);
      return field instanceof HTMLElement ? field.focus() : undefined;
    }
    const website = trapped(e.currentTarget);
    send(async () => {
      const result = await sendRequest({ ...form, want, listing, website });
      if (result.ok) setDone(true);
      else setProblems({ ...found, [result.field ?? "form"]: result.message });
    });
  }

  const field = (id: AskField, label: string, extra: React.ComponentProps<"input"> = {}) => (
    <div className={`field ${id === "note" ? "" : "short"}`}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        type="text"
        {...extra}
        value={form[id]}
        onChange={(e) => {
          setForm({ ...form, [id]: e.target.value });
          setProblems({ ...problems, [id]: "", form: "" });
        }}
        aria-invalid={!!problems[id]}
        aria-describedby={`${id}-problem`}
      />
      <p id={`${id}-problem`} role="alert" className="problem">
        {problems[id]}
      </p>
    </div>
  );

  if (done)
    return (
      <Done className={`done ${className}`}>
        <h3>{words.done.title}</h3>
        <p>
          <Fill text={isDemo ? words.done.demo : words.done.live} />
        </p>
      </Done>
    );

  return (
    <form onSubmit={submit} noValidate className={`form ${className}`}>
      {field("name", words.name, { autoComplete: "name", maxLength: 60, required: true })}
      {field("phone", words.phone, {
        type: "tel",
        autoComplete: "tel",
        maxLength: 40,
        required: true,
      })}
      {!listing && (
        <div className="field">
          <label htmlFor="want">{words.want}</label>
          <select
            id="want"
            name="want"
            value={want}
            onChange={(e) => setWant(e.target.value as WantId)}
          >
            {words.wants.map((w) => (
              <option key={w.id} value={w.id}>
                {w.label}
              </option>
            ))}
          </select>
        </div>
      )}
      {field("note", note.label, { placeholder: note.example, maxLength: 500 })}
      <Trap />
      <button type="submit" className="btn" aria-disabled={sending}>
        {sending ? words.sending : button}
      </button>
      <p role="alert" className="problem">
        {problems.form}
      </p>
      <p className="text-[16px]">{words.small}</p>
    </form>
  );
}

/** The same form on the contact page, where a link can say what they want: /contact?want=buy */
export function AskFromLink(props: Omit<React.ComponentProps<typeof Ask>, "start" | "listing">) {
  const asked = useSearchParams().get("want");
  const want = words.wants.find((w) => w.id === asked)?.id;
  return <Ask key={want} {...props} start={want} />;
}
