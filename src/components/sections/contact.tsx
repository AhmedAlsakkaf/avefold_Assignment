"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent, type ReactNode } from "react";
import { site, socials } from "@/lib/content";
import { Icon } from "@/components/ui/icon";
import { EASE, Reveal, SplitText } from "@/components/ui/reveal";

type Status = "idle" | "sending" | "sent" | "error";
type Fields = { name: string; email: string; company: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", email: "", company: "", message: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const AVATAR: Record<Status, { src: string; w: number; h: number; alt: string }> = {
  idle: { src: "/avatars/point.webp", w: 470, h: 680, alt: "Ahmed’s avatar pointing at you" },
  sending: { src: "/avatars/point.webp", w: 470, h: 680, alt: "Ahmed’s avatar pointing at you" },
  sent: { src: "/avatars/rock.webp", w: 567, h: 618, alt: "Ahmed’s avatar celebrating" },
  error: { src: "/avatars/sad.webp", w: 336, h: 467, alt: "Ahmed’s avatar looking sad" },
};

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = "Please add your name.";
  if (!EMAIL.test(fields.email.trim())) errors.email = "Please enter a valid email address.";
  if (fields.message.trim().length < 10) errors.message = "A little more detail, please (10+ characters).";
  return errors;
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);

  function set<K extends keyof Fields>(key: K, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
    if (status === "error") setStatus("idle");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    setNotice("");
    const honeypot = (new FormData(event.currentTarget).get("website") as string) ?? "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website: honeypot }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (data?.errors) setErrors(data.errors);
        setNotice(data?.message ?? `Couldn’t send that. Please email me at ${site.email}.`);
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setNotice(`You seem to be offline. Please try again, or email me at ${site.email}.`);
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  const avatar = AVATAR[status];

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy">
          <SplitText id="contact-title" className="h2" lines={["Let’s talk."]} />
          <Reveal delay={0.1}>
            <p className="body-lg">Have a role, a project or a question? Send a message and I’ll reply within a day.</p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="contact-links">
              <button type="button" onClick={copyEmail} aria-label={`Copy email address ${site.email}`}>
                <span>{site.email}</span>
                <span className="contact-link-meta" aria-live="polite">
                  {copied ? "Copied" : "Copy"} <Icon name={copied ? "check" : "copy"} size={16} />
                </span>
              </button>
              {socials.slice(0, 3).map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                  <span>{social.label}</span>
                  <span className="contact-link-meta">
                    <Icon name="arrowUpRight" size={16} />
                  </span>
                </a>
              ))}
            </div>
          </Reveal>

          <div className="contact-figure" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={avatar.src}
                style={{ position: "absolute", inset: 0 }}
                initial={{ opacity: 0, y: 40, rotate: -4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ type: "spring", bounce: 0.35, duration: 0.7 }}
              >
                <Image src={avatar.src} alt="" width={avatar.w} height={avatar.h} sizes="300px" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <Reveal y={60} amount={0.15}>
          <div className="form-card">
            <AnimatePresence mode="wait" initial={false}>
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  className="form-success"
                  role="status"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <Image src="/avatars/rock.webp" alt="" width={567} height={618} sizes="140px" />
                  <p className="h3">Message sent.</p>
                  <p className="body-lg muted">
                    Thanks, {fields.name.trim().split(" ")[0]}. I’ll get back to you at {fields.email.trim()} soon.
                  </p>
                  <button
                    type="button"
                    className="btn btn--outline"
                    onClick={() => {
                      setFields(EMPTY);
                      setStatus("idle");
                    }}
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                  aria-describedby="contact-status"
                >
                  <div className="form-grid">
                    <Field id="name" label="Name" error={errors.name}>
                      <input
                        id="contact-name"
                        className="input"
                        name="name"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={fields.name}
                        onChange={(e) => set("name", e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        maxLength={100}
                      />
                    </Field>
                    <Field id="email" label="Email" error={errors.email}>
                      <input
                        id="contact-email"
                        className="input"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={fields.email}
                        onChange={(e) => set("email", e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        maxLength={160}
                      />
                    </Field>
                    <Field id="company" label="Company" optional full>
                      <input
                        id="contact-company"
                        className="input"
                        name="company"
                        autoComplete="organization"
                        placeholder="AveFold"
                        value={fields.company}
                        onChange={(e) => set("company", e.target.value)}
                        maxLength={120}
                      />
                    </Field>
                    <Field id="message" label="Message" error={errors.message} full>
                      <textarea
                        id="contact-message"
                        className="input"
                        name="message"
                        rows={6}
                        placeholder="Tell me about the role or the project…"
                        value={fields.message}
                        onChange={(e) => set("message", e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                        maxLength={4000}
                      />
                    </Field>
                    <div className="hp" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
                    </div>
                  </div>

                  <div className="form-foot">
                    <p className="form-status" id="contact-status" role="status" data-tone={status === "error" ? "error" : undefined}>
                      {status === "error" ? notice : ""}
                    </p>
                    <button type="submit" className="btn btn--ink" disabled={status === "sending"} aria-busy={status === "sending"}>
                      {status === "sending" ? (
                        <>
                          Sending <span className="spinner" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Send message
                          <span className="btn-arrow" aria-hidden="true">
                            <Icon name="arrowUpRight" size={18} />
                            <Icon name="arrowUpRight" size={18} />
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  optional,
  full,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  full?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`field ${full ? "field--full" : ""}`}>
      <label className="field-label" htmlFor={`contact-${id}`}>
        {label}
        {optional ? <em>Optional</em> : null}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`contact-${id}-error`}
            className="field-error"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
